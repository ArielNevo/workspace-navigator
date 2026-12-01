import { useEffect, useMemo, useState } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Printer, Copy, Check, TriangleAlert, Calculator, ShieldCheck, ToggleRight, Mail, CalendarClock, KeyRound, HardDrive } from 'lucide-react'
import { Btn, PageHead, Section, Tag } from '../components/ui'
import { Presenter } from '../components/Presenter'
import { AVATAR } from '../content/media'
import { USE_CASES, UC } from '../content/usecases'
import { CAP } from '../content/capabilities'
import { AI_TOGGLES, BOUNDARIES, CONTROL_GROUPS, IMPL, MEASURE_LAYERS, PLAYBOOK } from '../content/admin'
import { SRC } from '../content/sources'
import { readiness } from '../lib/engine'
import { award, get, set, useStore } from '../lib/store'
import { POLICY_LABEL } from '../content/meta'

export function Managers() {
  const role = useStore((s) => s.role)
  const loc = useLocation()
  useEffect(() => {
    if (loc.hash) setTimeout(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 120)
  }, [loc.hash])
  const clip = role === 'admin' ? 'admin' : 'manager'
  return (
    <>
      <PageHead
        title="למנהלים: מתהליך לניסוי"
        lead="השאלה של מנהל היא לא איזה כלי, אלא איזה תהליך. כאן בונים כרטיס יישום, מתכננים פיילוט, מעריכים תועלת בלי להגזים, ומבינים מה מנהל המערכת שולט בו."
        art={
          <div className="w-full max-w-[460px]">
            <Presenter clip={clip} size="sm" intro={AVATAR[clip].intro} transcript={AVATAR[clip].transcript} cta="הקשיבו" />
          </div>
        }
      >
        <Btn variant="soft" size="sm" to="/managers#impl">
          כרטיס יישום
        </Btn>
        <Btn variant="soft" size="sm" to="/managers#playbook">
          מסלול הטמעה
        </Btn>
        <Btn variant="soft" size="sm" to="/managers#benefit">
          אומדן תועלת
        </Btn>
        <Btn variant="soft" size="sm" to="/managers#admin">
          בקרות ומשילות
        </Btn>
        <Btn variant="soft" size="sm" to="/managers#coexist">
          דו־קיום עם Microsoft
        </Btn>
      </PageHead>
      <ImplCard />
      <Playbook />
      <Benefit />
      <AdminHub />
      <Coexistence />
    </>
  )
}

/* ───────── Implementation card ───────── */

function ImplCard() {
  const [params] = useSearchParams()
  const pre = params.get('uc')
  const [f, setF] = useState({
    process: IMPL.process[0],
    participants: IMPL.participants[1],
    source: IMPL.source[0],
    output: IMPL.output[0],
    uc: pre && UC[pre] ? pre : 'U04',
    constraints: [] as string[],
    owner: IMPL.owner[0],
    metric: IMPL.metric[0],
    experiment: IMPL.experiment[0],
  })
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    if (pre && UC[pre]) setF((x) => ({ ...x, uc: pre }))
  }, [pre])
  const u = UC[f.uc]
  const r = readiness(u)
  const gaps = useMemo(() => {
    const g: string[] = []
    if (r.policy !== 'approved') g.push(`היתר שימוש: ${POLICY_LABEL[r.policy]}. נדרשת פנייה לבעל המדיניות.`)
    if (r.license !== 'yes') g.push('רישוי: נדרש בירור מול מנהל הרישוי.')
    if (f.constraints.includes('מאקרו או Power Query') && u.track === 'replace') g.push('מאקרו או Power Query: סקר תלות ובדיקת הסבה לפני החלפה.')
    if (f.constraints.includes('מסמך בעימוד מחייב')) g.push('עימוד מחייב: בדיקת נאמנות על מסמכים אמיתיים.')
    if (f.constraints.includes('מידע רגיש')) g.push('מידע רגיש: אישור אבטחת מידע לסוג המידע.')
    if (f.constraints.includes('עברית בתוצר')) g.push('עברית: לבדוק את הפעולה המסוימת, לא רק את רשימת השפות.')
    if (f.constraints.includes('תלות בשירות מוגבל')) g.push('שירות מוגבל: יכולת תלויה לא מקבלת היתר אוטומטי.')
    if (f.constraints.includes('עבודה בלי רשת')) g.push('בלי רשת: הגדרה מוקדמת בדפדפן, או השארה ב־Office.')
    if (f.source === 'עדיין לא מוגדר') g.push('מקור קובע: להגדיר לפני הניסוי.')
    return g
  }, [f, r, u])

  const text = [
    'כרטיס יישום · נווט',
    `תהליך: ${f.process}`,
    `משתתפים: ${f.participants}`,
    `מקור המידע הקובע: ${f.source}`,
    `תוצר רצוי: ${f.output}`,
    `כלי מועמד: ${u.title} (${u.toolLine})`,
    `אחראי (תפקיד): ${f.owner}`,
    `ניסוי: ${f.experiment}`,
    `מדד לפני ואחרי: ${f.metric}`,
    `מגבלות: ${f.constraints.join(', ') || 'לא סומנו'}`,
    'פערים לבירור:',
    ...gaps.map((g) => `- ${g}`),
    '',
    'הכרטיס לא נשלח לשום מקום. משלימים פרטים בכלי הארגוני המאושר.',
  ].join('\n')

  const record = () => {
    if (get().implCards === 0) award(25, 'כרטיס יישום')
    set((s) => ({ implCards: s.implCards + 1 }))
  }

  const Sel = ({ k, label, opts }: { k: keyof typeof f; label: string; opts: string[] }) => (
    <label className="grid gap-1.5 text-[14px]">
      <span className="font-semibold text-ink-2">{label}</span>
      <select value={f[k] as string} onChange={(e) => setF({ ...f, [k]: e.target.value })} className="rounded-2xl border border-line bg-white px-3 py-2.5 text-[15px]">
        {opts.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  )

  return (
    <Section id="impl" title="כרטיס יישום" lead="בוחרים תהליך אחד ומקבלים דף עבודה. רק בחירות מובנות: בלי שמות, בלי פרטי תיקים ובלי תוכן עבודה. אפשר להדפיס ל־PDF או להעתיק. שום דבר לא נשלח.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.05fr]">
        <div className="card no-print grid gap-4 p-5 md:p-6">
          <Sel k="process" label="התהליך" opts={IMPL.process} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Sel k="participants" label="המשתתפים" opts={IMPL.participants} />
            <Sel k="source" label="מקור המידע הקובע" opts={IMPL.source} />
            <Sel k="output" label="התוצר הרצוי" opts={IMPL.output} />
            <Sel k="owner" label="אחראי (תפקיד)" opts={IMPL.owner} />
          </div>
          <label className="grid gap-1.5 text-[14px]">
            <span className="font-semibold text-ink-2">כלי מועמד</span>
            <select value={f.uc} onChange={(e) => setF({ ...f, uc: e.target.value })} className="rounded-2xl border border-line bg-white px-3 py-2.5 text-[15px]">
              {USE_CASES.map((x) => (
                <option key={x.id} value={x.id}>
                  {x.id} · {x.title}
                </option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className="text-[14px] font-semibold text-ink-2">מגבלות ידועות</legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {IMPL.constraints.map((c) => {
                const on = f.constraints.includes(c)
                return (
                  <label key={c} className={`pill cursor-pointer border px-3 py-1.5 text-[13.5px] ${on ? 'border-ink bg-ink text-paper' : 'border-line bg-white'}`}>
                    <input type="checkbox" className="visually-hidden" checked={on} onChange={() => setF({ ...f, constraints: on ? f.constraints.filter((x) => x !== c) : [...f.constraints, c] })} />
                    {c}
                  </label>
                )
              })}
            </div>
          </fieldset>
          <div className="grid gap-4 sm:grid-cols-2">
            <Sel k="experiment" label="ניסוי קטן" opts={IMPL.experiment} />
            <Sel k="metric" label="מדד לפני ואחרי" opts={IMPL.metric} />
          </div>
        </div>

        <motion.article key={f.uc + f.process} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} className="print-sheet relative overflow-hidden rounded-[28px] border border-line bg-white p-6 shadow-[0_24px_60px_-40px_rgba(20,22,26,.5)] md:p-8">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-l from-sky via-mint to-copper" aria-hidden="true" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-[13px] text-muted">כרטיס יישום</div>
              <h3 className="display mt-1 text-[30px] leading-tight">{f.process}</h3>
            </div>
            <Tag>{new Date().toLocaleDateString('he-IL')}</Tag>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-3 text-[14.5px]">
            {[
              ['משתתפים', f.participants],
              ['מקור קובע', f.source],
              ['תוצר רצוי', f.output],
              ['אחראי', f.owner],
              ['ניסוי', f.experiment],
              ['מדד', f.metric],
            ].map(([k, v]) => (
              <div key={k} className="border-b border-line pb-2">
                <dt className="text-[12.5px] text-muted">{k}</dt>
                <dd className="font-semibold">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-5 rounded-2xl bg-paper p-4">
            <div className="text-[12.5px] text-muted">כלי מועמד</div>
            <div className="mt-0.5 text-[17px] font-bold">{u.title}</div>
            <div className="text-[14px] text-ink-2">{u.toolLine}</div>
            <div className="mt-2 text-[13.5px] text-ink-2">{u.sourceOfTruth ?? u.office}</div>
            <div className="mt-2 flex flex-wrap gap-1">
              {u.capabilities.map((c) => (
                <Tag key={c} className="border border-line bg-white">
                  {CAP[c].name}
                </Tag>
              ))}
            </div>
          </div>
          <div className="mt-5">
            <div className="text-[13px] font-semibold">פערים לבירור</div>
            <ul className="mt-2 space-y-1.5 text-[14.5px]">
              {gaps.length === 0 ? (
                <li className="text-ok">לא סומנו פערים. עדיין: הפעלה עבור המשתתפים לא נבדקה.</li>
              ) : (
                gaps.map((g) => (
                  <li key={g} className="flex gap-2">
                    <TriangleAlert size={15} className="mt-1 shrink-0 text-warn" aria-hidden="true" /> {g}
                  </li>
                ))
              )}
            </ul>
          </div>
          <p className="mt-5 text-[12.5px] text-muted">המערכת לא שולחת בקשה, לא פותחת קריאה ולא מקצה רישיון. משלימים פרטים בכלי הארגוני המאושר.</p>
          <div className="no-print mt-5 flex flex-wrap gap-2">
            <Btn
              onClick={() => {
                record()
                window.print()
              }}
            >
              <Printer size={16} aria-hidden="true" /> הדפסה או PDF
            </Btn>
            <Btn
              variant="light"
              onClick={() => {
                navigator.clipboard?.writeText(text)
                setCopied(true)
                record()
                setTimeout(() => setCopied(false), 1800)
              }}
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />} {copied ? 'הועתק' : 'העתקת טקסט'}
            </Btn>
          </div>
        </motion.article>
      </div>
    </Section>
  )
}

/* ───────── Playbook & measurement ───────── */

function Playbook() {
  return (
    <Section id="playbook" title="מסלול הטמעה" lead="שלושה שלבים. כל שלב מתחיל רק כשהקודם הראה תוצאה, ומדדי הלמידה נמדדים בנפרד ממדדי התועלת.">
      <ol className="grid gap-4 md:grid-cols-3">
        {PLAYBOOK.map((p, i) => (
          <li key={p.phase} className="card relative flex flex-col p-6">
            <div className="flex items-center justify-between">
              <span className="num grid h-10 w-10 place-items-center rounded-full bg-ink text-paper">{i + 1}</span>
              <Tag tone="copper">{p.days}</Tag>
            </div>
            <h3 className="display mt-4 text-[28px]">{p.phase}</h3>
            <p className="mt-1 text-[15px] text-ink-2">{p.goal}</p>
            <ul className="mt-4 flex-1 space-y-2 text-[14.5px]">
              {p.steps.map((s) => (
                <li key={s} className="flex gap-2">
                  <Check size={15} className="mt-1 shrink-0 text-teal" aria-hidden="true" /> {s}
                </li>
              ))}
            </ul>
            <div className="mt-5 rounded-2xl bg-paper p-3">
              <div className="text-[12.5px] font-semibold text-muted">מדדים</div>
              <ul className="mt-1 space-y-1 text-[14px]">
                {p.kpis.map((k) => (
                  <li key={k}>· {k}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 overflow-x-auto rounded-[24px] border border-line bg-white">
        <table className="w-full min-w-[640px] text-[14.5px]">
          <caption className="p-4 text-right text-[16px] font-bold">ארבע שכבות מדידה, ומה אסור להסיק מהן</caption>
          <thead>
            <tr className="bg-paper-2 text-right text-[13px] text-muted">
              <th className="p-3 font-semibold">שכבה</th>
              <th className="p-3 font-semibold">מדדים</th>
              <th className="p-3 font-semibold">מה אין להסיק</th>
            </tr>
          </thead>
          <tbody>
            {MEASURE_LAYERS.map((m) => (
              <tr key={m.layer} className="border-t border-line">
                <th scope="row" className="p-3 text-right font-bold">
                  {m.layer}
                </th>
                <td className="p-3">{m.metrics}</td>
                <td className="p-3 text-bad">{m.not}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

function Benefit() {
  const [n, setN] = useState(50)
  const [freq, setFreq] = useState(4)
  const [min, setMin] = useState(15)
  const hours = Math.round((n * freq * min) / 60)
  const Slider = ({ label, value, set, min: lo, max, step, unit }: { label: string; value: number; set: (v: number) => void; min: number; max: number; step: number; unit: string }) => (
    <label className="grid gap-2">
      <span className="flex items-baseline justify-between text-[14.5px]">
        <span className="font-semibold">{label}</span>
        <span className="num text-xl">
          {value} <span className="text-[13px] text-muted">{unit}</span>
        </span>
      </span>
      <input type="range" min={lo} max={max} step={step} value={value} onChange={(e) => set(Number(e.target.value))} className="accent-[#2b3cff]" />
    </label>
  )
  return (
    <Section id="benefit" title="אומדן תועלת שאפשר לבחון" lead="עובדים × תדירות × דקות שנחסכו, חלקי 60. הזמן החדש כולל הכנת קלט, בדיקה, תיקון והעברה למערכת הקובעת. זה אומדן קיבולת, לא חיסכון בשכר.">
      <div className="grid gap-6 rounded-[28px] bg-paper-2 p-6 md:grid-cols-[1.2fr_1fr] md:p-8">
        <div className="grid gap-5">
          <Slider label="עובדים פעילים" value={n} set={setN} min={5} max={500} step={5} unit="עובדים" />
          <Slider label="משימות בחודש לעובד" value={freq} set={setFreq} min={1} max={30} step={1} unit="משימות" />
          <Slider label="דקות שנחסכות במשימה, אחרי בדיקה ותיקון" value={min} set={setMin} min={0} max={90} step={1} unit="דקות" />
        </div>
        <div className="flex flex-col justify-center rounded-[24px] bg-white p-6 text-center">
          <Calculator className="mx-auto text-copper" aria-hidden="true" />
          <div className="num mt-3 text-[64px] leading-none" aria-live="polite">
            {hours.toLocaleString('he-IL')}
          </div>
          <div className="mt-1 text-[15px] text-ink-2">שעות בחודש של קיבולת שמתפנה</div>
          <p className="mt-4 text-[13px] text-muted">נתונים להמחשה. הפיילוט צריך לבדוק אם ההנחות מתקיימות ואם איכות התוצר נשמרת.</p>
        </div>
      </div>
    </Section>
  )
}

/* ───────── Admin & governance ───────── */

function AdminHub() {
  return (
    <Section id="admin" title="בקרות ומשילות" lead="מפת השליטה של מנהל המערכת ב־Admin Console. לכל בקרה: מה היא עושה, ומה היא לא עושה. האפליקציה הזאת אינה DLP ואינה אוכפת הרשאות. האכיפה נשארת במערכות המורשות.">
      <div className="grid gap-5 lg:grid-cols-2">
        {CONTROL_GROUPS.map((g) => (
          <div key={g.id} className="card overflow-hidden">
            <div className="flex items-center gap-3 px-5 py-4" style={{ background: g.color + '66' }}>
              <ShieldCheck size={20} aria-hidden="true" />
              <h3 className="text-[18px] font-bold">{g.title}</h3>
            </div>
            <ul className="divide-y divide-line">
              {g.items.map((c) => (
                <li key={c.id} className="p-5">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="text-[16.5px] font-bold">{c.name}</span>
                    <span className="ltr text-[12.5px] text-muted">{c.en}</span>
                    {c.edition && <Tag tone="warn">{c.edition}</Tag>}
                  </div>
                  <p className="mt-1.5 text-[15px] leading-relaxed">{c.what}</p>
                  <p className="mt-1.5 flex gap-1.5 text-[14px] text-bad">
                    <TriangleAlert size={14} className="mt-1 shrink-0" aria-hidden="true" /> {c.not}
                  </p>
                  <p className="mt-2 text-[12px] text-muted">
                    {c.sources.map((s, i) => (
                      <span key={s}>
                        {i > 0 && ' · '}
                        <a href={SRC[s]?.url ?? '#'} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2 hover:text-volt">
                          {SRC[s]?.claim}
                        </a>
                      </span>
                    ))}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-[1.2fr_1fr]">
        <div className="card p-5 md:p-6">
          <h3 className="flex items-center gap-2 text-[19px] font-bold">
            <ToggleRight className="text-volt" aria-hidden="true" /> מתגי AI: מה אפשר להפעיל ולכבות
          </h3>
          <p className="mt-1 text-[14.5px] text-ink-2">שירותי AI מופעלים ומכובים לפי ארגון או יחידה ארגונית. הטור השמאלי הוא פרופיל ההדגמה, לא מצב אמיתי.</p>
          <ul className="mt-4 divide-y divide-line">
            {AI_TOGGLES.map((t) => (
              <li key={t.name} className="flex items-start justify-between gap-4 py-3">
                <div>
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-[13.5px] text-ink-2">{t.note}</div>
                </div>
                <Tag tone={t.profile === 'מאושר בפרופיל' ? 'ok' : t.profile === 'נדרש אימות' ? 'warn' : 'plain'} className="shrink-0">
                  {t.profile}
                </Tag>
              </li>
            ))}
          </ul>
          <p className="mt-4 rounded-2xl bg-paper p-3 text-[13.5px] text-ink-2">
            לפי התחייבות Google, בשירות הארגוני הנתונים והאינטראקציות עם Gemini נשארים בארגון, כפופים להגנות הקיימות, ואינם משמשים לאימון מודלים בלי רשות. אימות מול תנאי ההסכם הוא עניין משפטי ארגוני.
          </p>
        </div>
        <div className="rounded-[28px] bg-ink p-6 text-paper">
          <h3 className="display text-[26px]">חמישה גבולות לזכור</h3>
          <ol className="mt-4 space-y-4">
            {BOUNDARIES.map((b, i) => (
              <li key={b.t} className="flex gap-3">
                <span className="num text-[#f5c9a6]">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <div className="font-bold">{b.t}</div>
                  <div className="text-[14.5px] text-paper/75">{b.d}</div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}

/* ───────── Coexistence blueprint ───────── */

function Coexistence() {
  const [layer, setLayer] = useState<'mail' | 'cal' | 'id' | 'files'>('mail')
  const L = {
    mail: { icon: Mail, title: 'דואר: Split Delivery', d: 'הדומיין נשאר אחד. דואר נכנס מנותב לפי תיבה: חלק מהמשתמשים ב־Exchange וחלק ב־Gmail. Dual Delivery שולח עותק לשתי הסביבות.', warn: 'יבוא מ־Exchange הוא צילום מצב, לא סנכרון. החלפת דואר היא פרויקט תשתית.', src: ['S28', 'S55'] },
    cal: { icon: CalendarClock, title: 'יומנים: Calendar Interop', d: 'משתמש ב־Google רואה פנוי ותפוס של משתמש ב־Exchange, ולהפך. גם משאבים כמו חדרים.', warn: 'שיתוף זמינות ומידע מוגדר בלבד. לא מיזוג של שני יומנים.', src: ['S27'] },
    id: { icon: KeyRound, title: 'זהות: פדרציה מול Entra ID', d: 'ספק זהות אחד מנהל כניסה לשתי הסביבות ב־SSO. בדרך כלל שומרים את ה־IdP הקיים.', warn: 'שני ספקי זהות בלי פדרציה מכפילים ניהול משתמשים ועזיבות.', src: ['S03'] },
    files: { icon: HardDrive, title: 'קבצים: Office בתוך Drive', d: 'עורכים DOCX, ‏XLSX ו־PPTX ב־Drive בלי המרה, או עם Drive for desktop בעורך המקומי.', warn: 'המרה לפורמט Google יוצרת עותק. מגדירים איזה עותק קובע.', src: ['S12'] },
  }[layer]
  const I = L.icon
  const on = (k: string) => (layer === k ? 1 : 0.28)
  return (
    <Section id="coexist" title="דו־קיום עם Microsoft" lead="ארבע שכבות שצריך לתכנן כשחלק מהארגון ב־Microsoft וחלק ב־Google. בחרו שכבה בתרשים.">
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="card p-4 md:p-6">
          <svg viewBox="0 0 640 380" className="w-full" role="img" aria-labelledby="coex-t coex-d">
            <title id="coex-t">תרשים דו־קיום בין Microsoft ל־Google</title>
            <desc id="coex-d">ספק זהות משותף למעלה, שתי סביבות משני הצדדים, וארבעה ערוצים ביניהן: דואר, יומנים, זהות וקבצים.</desc>
            <defs>
              <marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10Z" fill="#14161a" />
              </marker>
            </defs>
            {/* environments */}
            <rect x="20" y="110" width="190" height="230" rx="22" fill="#e8eaff" stroke="#2b3cff" />
            <text x="115" y="142" textAnchor="middle" fontSize="17" fontWeight="700" fill="#14161a">Microsoft</text>
            <text x="115" y="164" textAnchor="middle" fontSize="12.5" fill="#3b4048">Exchange · Outlook · Office</text>
            <rect x="430" y="110" width="190" height="230" rx="22" fill="#dff4ea" stroke="#0f7a56" />
            <text x="525" y="142" textAnchor="middle" fontSize="17" fontWeight="700" fill="#14161a">Google Workspace</text>
            <text x="525" y="164" textAnchor="middle" fontSize="12.5" fill="#3b4048">Gmail · Calendar · Drive</text>
            {/* IdP */}
            <g opacity={on('id')} style={{ cursor: 'pointer' }} onClick={() => setLayer('id')}>
              <rect x="230" y="18" width="180" height="56" rx="16" fill="#14161a" />
              <text x="320" y="44" textAnchor="middle" fontSize="15" fontWeight="700" fill="#f6f3ec">ספק זהות (IdP)</text>
              <text x="320" y="63" textAnchor="middle" fontSize="12" fill="#c9c3b5">Entra ID · SSO</text>
              <path d="M260 74 Q160 84 130 108" stroke="#14161a" strokeWidth="2" fill="none" markerEnd="url(#ar)" />
              <path d="M380 74 Q480 84 510 108" stroke="#14161a" strokeWidth="2" fill="none" markerEnd="url(#ar)" />
            </g>
            {/* channels */}
            {[
              { k: 'mail', y: 196, label: 'דואר · Split Delivery', both: false },
              { k: 'cal', y: 248, label: 'פנוי / תפוס · Calendar Interop', both: true },
              { k: 'files', y: 300, label: 'קבצי Office · Drive', both: true },
            ].map((c) => (
              <g key={c.k} opacity={on(c.k)} style={{ cursor: 'pointer' }} onClick={() => setLayer(c.k as typeof layer)}>
                <line x1="214" y1={c.y} x2="426" y2={c.y} stroke="#14161a" strokeWidth="2.2" strokeDasharray={c.k === 'mail' ? '0' : '6 5'} markerEnd="url(#ar)" markerStart={c.both ? 'url(#ar)' : undefined} />
                <rect x="236" y={c.y - 30} width="168" height="22" rx="11" fill="#f6f3ec" />
                <text x="320" y={c.y - 14} textAnchor="middle" fontSize="12.5" fontWeight="600" fill="#14161a">
                  {c.label}
                </text>
              </g>
            ))}
            <circle cx="320" cy="196" r="0" />
          </svg>
          <div className="mt-3 flex flex-wrap gap-1.5" role="tablist" aria-label="שכבת דו־קיום">
            {(['mail', 'cal', 'id', 'files'] as const).map((k) => (
              <button key={k} type="button" role="tab" aria-selected={layer === k} onClick={() => setLayer(k)} className={`pill px-3.5 py-1.5 text-[14px] ${layer === k ? 'bg-ink text-paper' : 'border border-line bg-white'}`}>
                {{ mail: 'דואר', cal: 'יומנים', id: 'זהות', files: 'קבצים' }[k]}
              </button>
            ))}
          </div>
        </div>
        <motion.div key={layer} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="card flex flex-col p-6" role="tabpanel">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-volt-soft text-volt">
            <I aria-hidden="true" />
          </span>
          <h3 className="display mt-4 text-[28px]">{L.title}</h3>
          <p className="mt-3 text-[16px] leading-relaxed">{L.d}</p>
          <p className="mt-4 flex gap-2 rounded-2xl bg-warn-soft p-3 text-[14.5px] text-warn">
            <TriangleAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> {L.warn}
          </p>
          <p className="mt-auto pt-4 text-[12.5px] text-muted">
            {L.src.map((s, i) => (
              <span key={s}>
                {i > 0 && ' · '}
                <a href={SRC[s]?.url ?? '#'} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2 hover:text-volt">
                  {SRC[s]?.claim}
                </a>
              </span>
            ))}
          </p>
        </motion.div>
      </div>
    </Section>
  )
}
