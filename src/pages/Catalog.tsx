import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, X, Clock, Play, ExternalLink, Bookmark, BookmarkCheck, ClipboardList, Film, Database, Fingerprint, Wrench, UserCog } from 'lucide-react'
import { Btn, DomainBadge, PageHead, StatusRow, Tag, TrackTag } from '../components/ui'
import { AUDIENCES, DOMAINS, DOMAIN_ORDER, TRACKS } from '../content/meta'
import { UC } from '../content/usecases'
import { SRC } from '../content/sources'
import { CAP } from '../content/capabilities'
import { VIDEOS } from '../content/media'
import { readiness, searchUseCases } from '../lib/engine'
import { markCard, set, toggleShortlist, useStore } from '../lib/store'
import type { Audience, Domain, Track, UseCase } from '../content/types'

export function Catalog() {
  const { id } = useParams()
  const [params, setParams] = useSearchParams()
  const nav = useNavigate()
  const role = useStore((s) => s.role)
  const [q, setQ] = useState(params.get('q') ?? '')
  const domain = (params.get('d') as Domain | null) ?? null
  const track = (params.get('t') as Track | null) ?? null
  const aud = (params.get('a') as Audience | null) ?? null
  const approved = params.get('ok') === '1'

  const setParam = (k: string, v: string | null) => {
    const p = new URLSearchParams(params)
    if (v) p.set(k, v)
    else p.delete(k)
    setParams(p, { replace: true })
  }

  const list = useMemo(() => {
    let l = searchUseCases(q)
    if (domain) l = l.filter((u) => u.domain === domain)
    if (track) l = l.filter((u) => u.track === track)
    if (aud) l = l.filter((u) => u.audience.includes(aud))
    if (approved) l = l.filter((u) => readiness(u).policy === 'approved')
    if (role && !aud) l = [...l].sort((a, b) => Number(b.audience.includes(role)) - Number(a.audience.includes(role)))
    return l
  }, [q, domain, track, aud, approved, role])

  const current = id ? UC[id] : null

  return (
    <>
      <PageHead title="קטלוג שימושים" lead="36 שימושים בשישה תחומי עבודה. כל כרטיס אומר מה הבעיה, איך עובדים, מה בודקים ומה נשאר ב־Office. גם שמות ישנים עובדים בחיפוש: NotebookLM, ‏Looker Studio, ‏Gems." />
      <div className="sticky top-[72px] z-30 border-y border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-3 px-5 py-3 md:px-8 lg:flex-row lg:items-center">
          <label className="relative flex-1">
            <span className="visually-hidden">חיפוש שימוש</span>
            <Search size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              value={q}
              onChange={(e) => {
                setQ(e.target.value)
                setParam('q', e.target.value || null)
              }}
              placeholder="חפשו משימה או כלי: נוהל, אקסל, NotebookLM, ישיבה…"
              className="w-full rounded-full border border-line bg-white py-2.5 pl-4 pr-11 text-[15px]"
            />
          </label>
          <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
            <Chip on={!domain} onClick={() => setParam('d', null)}>
              הכול
            </Chip>
            {DOMAIN_ORDER.map((d) => (
              <Chip key={d} on={domain === d} onClick={() => setParam('d', domain === d ? null : d)}>
                {DOMAINS[d].label}
              </Chip>
            ))}
          </div>
        </div>
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-2 px-5 pb-3 text-[14px] md:px-8">
          <select value={track ?? ''} onChange={(e) => setParam('t', e.target.value || null)} className="rounded-full border border-line bg-white px-3 py-1.5" aria-label="מסלול">
            <option value="">כל המסלולים</option>
            {(Object.keys(TRACKS) as Track[]).map((t) => (
              <option key={t} value={t}>
                {TRACKS[t].label}
              </option>
            ))}
          </select>
          <select value={aud ?? ''} onChange={(e) => setParam('a', e.target.value || null)} className="rounded-full border border-line bg-white px-3 py-1.5" aria-label="קהל">
            <option value="">כל הקהלים</option>
            {(Object.keys(AUDIENCES) as Audience[]).map((a) => (
              <option key={a} value={a}>
                {AUDIENCES[a].label}
              </option>
            ))}
          </select>
          <label className="flex cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-3 py-1.5">
            <input type="checkbox" checked={approved} onChange={(e) => setParam('ok', e.target.checked ? '1' : null)} />
            רק במסלול המאושר בפרופיל
          </label>
          <span className="mr-auto text-muted" role="status">
            <span className="num">{list.length}</span> שימושים
          </span>
        </div>
      </div>

      <section className="mx-auto max-w-[1240px] px-5 py-8 md:px-8">
        {list.length === 0 ? (
          <div className="card p-10 text-center text-ink-2">
            לא מצאנו שימוש כזה. נסו מילה אחרת, או{' '}
            <button type="button" className="font-semibold text-volt underline" onClick={() => { setQ(''); setParams({}) }}>
              נקו את הסינון
            </button>
            .
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((u, i) => (
              <motion.li key={u.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 12) * 0.025 }}>
                <UseCaseTile u={u} />
              </motion.li>
            ))}
          </ul>
        )}
      </section>

      <AnimatePresence>{current && <Drawer u={current} onClose={() => nav({ pathname: '/catalog', search: params.toString() })} />}</AnimatePresence>
    </>
  )
}

function Chip({ on, onClick, children }: { on: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on} className={`pill shrink-0 px-3.5 py-1.5 text-[14px] ${on ? 'bg-ink text-paper' : 'border border-line bg-white text-ink-2 hover:border-ink'}`}>
      {children}
    </button>
  )
}

function UseCaseTile({ u }: { u: UseCase }) {
  const seen = useStore((s) => s.seenCards.includes(u.id))
  const r = readiness(u)
  const [params] = useSearchParams()
  return (
    <Link to={{ pathname: `/catalog/${u.id}`, search: params.toString() }} className="lift card flex h-full flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <DomainBadge domain={u.domain} />
        <span className="num text-[12px] text-muted">{u.id}</span>
      </div>
      <h3 className="mt-4 text-[18.5px] font-bold leading-snug">{u.title}</h3>
      <p className="mt-1.5 flex-1 text-[14.5px] leading-relaxed text-ink-2">{u.problem}</p>
      <div className="mt-4 flex flex-wrap items-center gap-1.5">
        <TrackTag track={u.track} />
        {r.policy === 'approved' ? <Tag tone="ok">במסלול המאושר</Tag> : <Tag>למידה בלבד</Tag>}
        {u.demo && (
          <Tag tone="dark">
            <Play size={11} aria-hidden="true" /> הדגמה
          </Tag>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 text-[13px] text-muted">
        <span>{u.toolLine}</span>
        <span className="flex items-center gap-1">
          {seen && <span className="text-ok">נצפה · </span>}
          <Clock size={13} aria-hidden="true" />
          <span className="num">{u.minutes}</span>
        </span>
      </div>
    </Link>
  )
}

function Drawer({ u, onClose }: { u: UseCase; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null)
  const shortlisted = useStore((s) => s.shortlist.includes(u.id))
  const role = useStore((s) => s.role)
  useEffect(() => {
    markCard(u.id)
    ref.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [u.id, onClose])
  const video = u.video ? VIDEOS.find((v) => v.id === u.video) : null
  const advanced = role === 'lead' || role === 'admin' || role === 'manager'

  return (
    <motion.div className="fixed inset-0 z-50 flex justify-start bg-ink/35" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="uc-title"
        onClick={(e) => e.stopPropagation()}
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 260 }}
        className="h-full w-full max-w-[720px] overflow-y-auto bg-paper shadow-2xl outline-none"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-paper/95 px-5 py-3 backdrop-blur md:px-8">
          <div className="flex items-center gap-2 text-sm text-muted">
            <span className="num">{u.id}</span> · {DOMAINS[u.domain].label}
          </div>
          <div className="flex gap-1">
            <button type="button" onClick={() => toggleShortlist(u.id)} className="pill px-3 py-1.5 text-sm hover:bg-paper-2" aria-pressed={shortlisted}>
              {shortlisted ? <BookmarkCheck size={17} className="text-volt" aria-hidden="true" /> : <Bookmark size={17} aria-hidden="true" />}
              {shortlisted ? 'ברשימה שלי' : 'לשמור'}
            </button>
            <button type="button" onClick={onClose} className="pill p-2 hover:bg-paper-2" aria-label="סגירה">
              <X size={20} />
            </button>
          </div>
        </div>
        <div className="px-5 pb-12 pt-6 md:px-8">
          <div className="flex items-center gap-3">
            <DomainBadge domain={u.domain} size={52} />
            <div className="flex flex-wrap gap-1.5">
              <TrackTag track={u.track} />
              <Tag>{u.toolLine}</Tag>
              <Tag>
                <Clock size={12} aria-hidden="true" /> <span className="num">{u.minutes}</span> דקות
              </Tag>
            </div>
          </div>
          <h2 id="uc-title" className="display mt-5 text-[34px] md:text-[42px]">
            {u.title}
          </h2>
          <p className="mt-3 text-lg leading-relaxed text-ink-2">{u.problem}</p>

          <div className="mt-5">
            <StatusRow u={u} />
          </div>

          {(u.demo || video) && (
            <div className="mt-6 grid gap-2 sm:grid-cols-2">
              {u.demo && (
                <Btn to={`/demo/${u.demo}`}>
                  <Play size={16} aria-hidden="true" /> להדגמה המודרכת
                </Btn>
              )}
              {video && (
                <Btn variant="light" to={`/learn?v=${video.id}#videos`}>
                  <Film size={16} aria-hidden="true" /> סרטון: {video.title}
                </Btn>
              )}
            </div>
          )}

          <div className="mt-8 grid gap-5">
            <Field label="מתי כדאי">{u.when}</Field>
            <Field label="מה צריך בכניסה">{u.input}</Field>
            <div>
              <h3 className="text-[13px] font-semibold text-muted">דרך העבודה</h3>
              <div>
                <ol className="mt-2 space-y-2">
                  {u.steps.map((s, i) => (
                    <li key={i} className="flex gap-3 rounded-2xl bg-white p-3 text-[15.5px]">
                      <span className="num grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f6e6d8] text-copper-ink">{i + 1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Box label="התוצר" tone="ok">
                {u.output}
              </Box>
              <Box label="מה בודקים" tone="warn">
                {u.check}
              </Box>
            </div>
            <Field label="הקשר ל־Office">{u.office}</Field>
            <Field label="מגבלות">{u.limits}</Field>
            {u.sourceOfTruth && (
              <Box label="מקור קובע, העתקה וסנכרון" tone="plain" icon={<Database size={16} aria-hidden="true" />}>
                {u.sourceOfTruth}
              </Box>
            )}
            {u.recipe && advanced && (
              <div className="rounded-2xl border border-line bg-white p-4">
                <div className="text-[14px] font-bold">דרישות להטמעה</div>
                <ul className="mt-2 space-y-2 text-[14.5px] text-ink-2">
                  <li className="flex gap-2">
                    <Fingerprint size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> <b className="text-ink">זהות ביצוע:</b> {u.recipe.identity}
                  </li>
                  <li className="flex gap-2">
                    <Wrench size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> <b className="text-ink">טיפול בשגיאה:</b> {u.recipe.errors}
                  </li>
                  <li className="flex gap-2">
                    <UserCog size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> <b className="text-ink">בעלים לתחזוקה:</b> {u.recipe.owner}
                  </li>
                </ul>
              </div>
            )}
            <div>
              <h3 className="text-[13px] font-semibold text-muted">יכולות ותלויות</h3>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {u.capabilities.map((c) => (
                  <Tag key={c} className="border border-line bg-white">
                    {CAP[c].name}
                    {CAP[c].dependsOn && <span className="font-normal text-muted"> · תלוי ב־{CAP[c].dependsOn!.map((d) => CAP[d]?.name ?? d).join(', ')}</span>}
                  </Tag>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-[13px] font-semibold text-muted">מקורות (אומתו ב־1.12.2026)</h3>
              <div>
                <ul className="mt-2 space-y-1.5">
                  {u.sources.map((s) => {
                    const src = SRC[s]
                    return (
                      <li key={s} className="text-[14.5px]">
                        <a
                          href={src.url ?? '#'}
                          target="_blank"
                          rel="noreferrer noopener"
                          onClick={() => set((st) => ({ sourcesOpened: st.sourcesOpened + 1 }))}
                          className="inline-flex items-start gap-1.5 text-ink underline decoration-line underline-offset-4 hover:text-volt"
                        >
                          <span className="num text-muted">{s}</span> {src.claim}
                          <ExternalLink size={13} className="mt-1 shrink-0" aria-label="(נפתח בחלון חדש)" />
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-2 border-t border-line pt-6">
            <Btn to={`/managers?uc=${u.id}#impl`}>
              <ClipboardList size={16} aria-hidden="true" /> להכין כרטיס יישום
            </Btn>
            <Btn variant="light" to="/compare">
              להשוואה עם Office
            </Btn>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="text-[13px] font-semibold text-muted">{label}</h3>
      <div className="mt-1 text-[16px] leading-relaxed">{children}</div>
    </div>
  )
}
function Box({ label, children, tone, icon }: { label: string; children: React.ReactNode; tone: 'ok' | 'warn' | 'plain'; icon?: React.ReactNode }) {
  const c = tone === 'ok' ? 'bg-ok-soft' : tone === 'warn' ? 'bg-warn-soft' : 'bg-paper-2'
  return (
    <div className={`rounded-2xl p-4 ${c}`}>
      <div className="flex items-center gap-1.5 text-[13px] font-semibold text-ink-2">
        {icon}
        {label}
      </div>
      <div className="mt-1 text-[15.5px] leading-relaxed">{children}</div>
    </div>
  )
}
