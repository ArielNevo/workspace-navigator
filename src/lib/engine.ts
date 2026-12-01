import { CAP, effectivePolicy } from '../content/capabilities'
import { AUDIENCES, DOMAINS, SYNONYMS, TRACKS } from '../content/meta'
import { USE_CASES } from '../content/usecases'
import type { Audience, Domain, Env, PolicyState, Track, UseCase } from '../content/types'

/**
 * Transparent matching without an LLM (spec §10).
 * Weights: task 40%, audience 20%, existing environment 20%, ease of start 20%.
 * Policy permission is never part of the score and a high score cannot bypass it.
 */

export type Who = 'solo' | 'team' | 'units' | 'external'
export type Format = 'word' | 'excel' | 'ppt' | 'pdf' | 'none' | 'unsure'
export type Complex = 'macro' | 'powerquery' | 'legal' | 'signature' | 'addon' | 'none' | 'unsure'
export type Start = 'add' | 'replace' | 'explore'
export type Time = '3' | '10' | 'team'

export interface Answers {
  role: Audience
  tasks: Domain[]
  env: Env
  start: Start
  who: Who
  keep: Format[]
  complex: Complex[]
  time: Time
}

export const WEIGHTS = { task: 0.4, audience: 0.2, env: 0.2, ease: 0.2 } as const
export const THRESHOLD = 0.62

export type Action = 'demo' | 'card' | 'open'

export interface Factor {
  key: keyof typeof WEIGHTS
  label: string
  value: number
  note: string
}

export interface Recommendation {
  useCase: UseCase
  score: number
  factors: Factor[]
  reason: string
  action: Action
  /** learning: can include future tools. operational: all conditions verified. Never operational in the MVP. */
  kind: 'learning' | 'operational'
  policy: PolicyState
  /** Conditions that are missing or must be checked. */
  gaps: string[]
}

export interface Result {
  recs: Recommendation[]
  /** Cards removed by a hard rule, with the reason (shown to the user). */
  blocked: { id: string; title: string; why: string }[]
  notes: string[]
}

const BLOCKING: Complex[] = ['macro', 'powerquery', 'legal', 'addon']

function taskFit(u: UseCase, a: Answers): Factor {
  const hit = a.tasks.length === 0 ? 0.5 : a.tasks.includes(u.domain) ? 1 : 0
  return {
    key: 'task',
    label: 'התאמת משימה',
    value: hit,
    note: hit === 1 ? `בחרתם "${DOMAINS[u.domain].label}"` : hit === 0.5 ? 'לא נבחרה משימה' : `השימוש שייך ל"${DOMAINS[u.domain].label}"`,
  }
}

function audienceFit(u: UseCase, a: Answers): Factor {
  const v = u.audience.includes(a.role) ? 1 : a.role === 'lead' || a.role === 'admin' ? 0.5 : 0.3
  return {
    key: 'audience',
    label: 'התאמת קהל',
    value: v,
    note: v === 1 ? `מיועד ל${AUDIENCES[a.role].short}` : `מיועד בעיקר ל${u.audience.map((x) => AUDIENCES[x].short).join(' ול')}`,
  }
}

function envFit(u: UseCase, a: Answers): Factor {
  let v = 1
  let note = TRACKS[u.track].line
  if (u.track === 'add') {
    v = a.start === 'replace' ? 0.7 : 1
    note = 'נשאר לצד Office, בכל סביבה'
  } else if (u.track === 'combine') {
    v = a.env === 'local' ? 0.45 : a.env === 'unsure' ? 0.6 : 1
    if (u.needsM365 && a.env === 'local') v = 0.15
    note = u.needsM365 ? 'דורש קבצים בענן של Microsoft' : 'עבודה בשתי הסביבות'
  } else {
    v = a.start === 'replace' ? 1 : a.start === 'explore' ? 0.6 : 0.35
    note = a.start === 'replace' ? 'ביקשתם לבדוק חלופה' : 'זו חלופה לכלי קיים'
  }
  return { key: 'env', label: 'התאמה לסביבה הקיימת', value: v, note }
}

function easeFit(u: UseCase, a: Answers): Factor {
  let v = u.ease === 1 ? 1 : u.ease === 2 ? 0.6 : 0.3
  if (a.time === '3' && u.ease > 1) v -= 0.2
  if (a.time === 'team' && u.ease > 1) v += 0.15
  v = Math.max(0, Math.min(1, v))
  return {
    key: 'ease',
    label: 'קלות התחלה',
    value: v,
    note: u.ease === 1 ? 'אפשר להתחיל היום' : u.ease === 2 ? 'דורש הכנה קצרה' : 'פרויקט, לא צעד ראשון',
  }
}

/** Status of every capability the use case needs. Unknown is never converted to positive (F03). */
export function readiness(u: UseCase) {
  const caps = u.capabilities.map((id) => CAP[id]).filter(Boolean)
  const policies = u.capabilities.map((id) => effectivePolicy(id))
  const policy: PolicyState = policies.every((p) => p === 'approved')
    ? 'approved'
    : policies.some((p) => p === 'unknown')
      ? 'unknown'
      : policies.some((p) => p === 'restricted')
        ? 'restricted'
        : 'learning'
  const license = caps.every((c) => c.license === 'yes') ? 'yes' : caps.some((c) => c.license === 'no') ? 'no' : 'unknown'
  /** No verified identity in the MVP, so organisational enablement for this user is always "not checked". */
  const orgEnabled = 'unknown' as const
  const operational = policy === 'approved' && license === 'yes' && orgEnabled !== 'unknown'
  return { policy, license, orgEnabled, operational }
}

export function recommend(a: Answers, pool: UseCase[] = USE_CASES): Result {
  const blocked: Result['blocked'] = []
  const notes: string[] = []
  const complexFlag = a.complex.some((c) => BLOCKING.includes(c))
  const unsureComplex = a.complex.includes('unsure')

  const scored: Recommendation[] = []
  for (const u of pool) {
    // F08: macro, Power Query, a legal document or an add-on blocks a simple replacement recommendation.
    if (u.track === 'replace' && u.replaceSensitive && complexFlag) {
      blocked.push({ id: u.id, title: u.title, why: 'יש רכיבים מורכבים (מאקרו, Power Query, מסמך משפטי או תוסף). לפני החלפה צריך בדיקת תאימות.' })
      continue
    }
    // F01: an output that must stay in a given format rules out a replacement that changes it.
    const formatClash = u.track === 'replace' && u.changesFormat?.some((f) => a.keep.includes(f))
    if (formatClash) {
      blocked.push({ id: u.id, title: u.title, why: 'התוצר חייב להישאר בפורמט של Office, והחלופה משנה אותו.' })
      continue
    }
    const factors = [taskFit(u, a), audienceFit(u, a), envFit(u, a), easeFit(u, a)]
    if (factors[0].value === 0) continue
    const score = factors.reduce((s, f) => s + f.value * WEIGHTS[f.key], 0)
    const r = readiness(u)
    const gaps: string[] = []
    if (r.policy !== 'approved') gaps.push('היתר שימוש בארגון: ' + (r.policy === 'unknown' ? 'נדרש אימות' : 'למידה בלבד בפרופיל'))
    if (r.license !== 'yes') gaps.push('רישוי: נדרש לברר')
    gaps.push('הפעלה עבורכם: לא נבדק (אין הזדהות באפליקציה)')
    if (u.track !== 'add' && unsureComplex) gaps.push('סימנתם "לא בטוח" ברכיבים מורכבים: בדיקת תאימות נדרשת')
    for (const id of u.capabilities) {
      const deps = CAP[id]?.dependsOn ?? []
      if (deps.length && effectivePolicy(id) !== 'approved') gaps.push(`${CAP[id].name} תלוי ב־${deps.map((d) => CAP[d]?.name ?? d).join(' וב־')}`)
    }
    scored.push({
      useCase: u,
      score: Math.round(score * 100) / 100,
      factors,
      reason: buildReason(u, a, factors),
      action: u.demo ? 'demo' : 'card',
      kind: r.operational ? 'operational' : 'learning',
      policy: r.policy,
      gaps: [...new Set(gaps)],
    })
  }

  // Stable order: score, then approved policy first, then id. Same profile → same result (F01).
  scored.sort((x, y) => y.score - x.score || Number(y.policy === 'approved') - Number(x.policy === 'approved') || x.useCase.id.localeCompare(y.useCase.id))

  // F02: up to three; never pad with weak matches. One per use-case domain where possible.
  const recs: Recommendation[] = []
  const seenDemo = new Set<string>()
  for (const s of scored) {
    if (s.score < THRESHOLD) break
    if (s.useCase.demo && seenDemo.has(s.useCase.demo)) continue
    if (s.useCase.demo) seenDemo.add(s.useCase.demo)
    recs.push(s)
    if (recs.length === 3) break
  }

  if (a.env === 'm365') notes.push('ב־Microsoft 365 כבר יש עריכה משותפת, ענן ואולי גם Copilot. ההמלצות מתמקדות במה ש־Workspace מוסיף, לא במה שחסר לכם.')
  if (a.env === 'unsure') notes.push('לא ידוע מה מופעל אצלכם ב־Microsoft. נדרש לברר לפני השוואה.')
  if (complexFlag) notes.push('סימנתם רכיבים מורכבים. המלצות להחלפה ירדו מהרשימה עד בדיקת תאימות.')
  if (recs.length === 0) notes.push('אין כרגע שימוש שעובר את סף ההתאמה. נסו לבחור משימה נוספת, או עיינו בקטלוג המלא.')
  return { recs, blocked, notes }
}

function buildReason(u: UseCase, a: Answers, f: Factor[]) {
  const parts: string[] = []
  if (f[0].value === 1) parts.push(`בחרתם ${DOMAINS[u.domain].ask.replace(/^ל/, 'ל')}`)
  if (f[1].value === 1) parts.push(`הוא מתאים ל${AUDIENCES[a.role].short}`)
  parts.push(u.track === 'add' ? 'ו־Office נשאר הכלי הקובע' : u.track === 'combine' ? 'והוא מגדיר לכל כלי תפקיד' : 'והוא חלופה נקודתית שאפשר לבדוק בקטן')
  return parts.join(', ') + '.'
}

/* ───────── Search (F12): old names find the same content ───────── */

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[֑-ׇ]/g, '')
    .replace(/[׳'"״]/g, '')
    .replace(/[־\-_/]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function expandQuery(q: string): string[] {
  const n = normalize(q)
  if (!n) return []
  const terms = new Set([n])
  // Longest synonym first, consumed from the query, so "gemini notebook" doesn't also match "gemini".
  const all = SYNONYMS.flatMap((group, gi) => group.map((t) => ({ t: normalize(t), gi }))).sort((a, b) => b.t.length - a.t.length)
  let rest = ` ${n} `
  const groups = new Set<number>()
  for (const { t, gi } of all) {
    if (rest.includes(t)) {
      groups.add(gi)
      rest = rest.replace(t, ' ')
    } else if (n.length >= 3 && t.startsWith(n)) groups.add(gi)
  }
  for (const gi of groups) SYNONYMS[gi].forEach((t) => terms.add(normalize(t)))
  return [...terms]
}

export function haystack(u: UseCase) {
  const caps = u.capabilities.map((id) => CAP[id]).filter(Boolean)
  return normalize(
    [u.title, u.toolLine, u.problem, u.when, u.output, DOMAINS[u.domain].label, ...caps.flatMap((c) => [c.name, ...c.aliases])].join(' '),
  )
}

export function searchUseCases(q: string, pool: UseCase[] = USE_CASES) {
  const terms = expandQuery(q)
  if (!terms.length) return pool
  return pool.filter((u) => {
    const h = haystack(u)
    return terms.some((t) => h.includes(t))
  })
}

export function trackOf(t: Track) {
  return TRACKS[t]
}
