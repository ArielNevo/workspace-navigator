import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Search, CircleCheck, TriangleAlert, OctagonAlert, ChevronDown, Printer, Info, RotateCcw } from 'lucide-react'
import { Btn, PageHead, Section, Tag } from '../components/ui'
import { Presenter } from '../components/Presenter'
import { HABITS, FIT_LABEL, type Fit, type Habit } from '../content/translator'
import { COMPARE_FIELDS, COMPARE_TASKS, SIM, SIM_RESULT } from '../content/compare'
import { AVATAR } from '../content/media'
import { SRC } from '../content/sources'
import { normalize } from '../lib/engine'
import { markHabit } from '../lib/store'

const FIT_ICON = { green: CircleCheck, yellow: TriangleAlert, red: OctagonAlert }
const FIT_STYLE: Record<Fit, string> = {
  green: 'bg-ok-soft text-ok',
  yellow: 'bg-warn-soft text-warn',
  red: 'bg-bad-soft text-bad',
}

export function Compare() {
  return (
    <>
      <PageHead
        title={
          <>
            בין Office ל־Workspace,
            <br />
            בלי תעמולה
          </>
        }
        lead="מקלידים הרגל מ־Microsoft ומקבלים את המקבילה, ואת הפער בכנות. למטה: השוואה של שלוש דרכים לאותה משימה, וסימולטור לבחירת מסלול ארגוני."
        art={
          <div className="w-full max-w-[460px]">
            <Presenter clip="compare" size="sm" intro={AVATAR.compare.intro} transcript={AVATAR.compare.transcript} cta="הקשיבו" />
          </div>
        }
      />
      <Translator />
      <SideBySide />
      <Simulator />
    </>
  )
}

function Translator() {
  const [q, setQ] = useState('')
  const [fit, setFit] = useState<Fit | null>(null)
  const [m365, setM365] = useState(false)
  const [open, setOpen] = useState<string | null>(null)
  const list = useMemo(() => {
    const n = normalize(q)
    return HABITS.filter((h) => (!fit || h.fit === fit) && (!n || normalize([h.from, h.to, h.app, ...h.terms].join(' ')).includes(n) || h.terms.some((t) => n.includes(normalize(t)))))
  }, [q, fit])
  const counts = { green: HABITS.filter((h) => h.fit === 'green').length, yellow: HABITS.filter((h) => h.fit === 'yellow').length, red: HABITS.filter((h) => h.fit === 'red').length }
  return (
    <Section title="איך עושים את זה כאן?" lead="ירוק: זהה או משופר. צהוב: שונה בתפיסה, אבל פתיר. אדום: פער מהותי, ולעתים ההמלצה היא להישאר עם הכלי של Office.">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative flex-1">
          <span className="visually-hidden">חיפוש הרגל מ־Microsoft</span>
          <Search size={18} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted" aria-hidden="true" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder='למשל: תיקיות ב־Outlook, VLOOKUP, מאקרו, עקוב אחר שינויים, SharePoint' className="w-full rounded-full border border-line bg-white py-3 pl-4 pr-11 text-[16px]" />
        </label>
        <div className="flex flex-wrap gap-1.5">
          {(['green', 'yellow', 'red'] as Fit[]).map((f) => {
            const I = FIT_ICON[f]
            return (
              <button key={f} type="button" aria-pressed={fit === f} onClick={() => setFit(fit === f ? null : f)} className={`pill px-3.5 py-2 text-[14px] ${fit === f ? 'bg-ink text-paper' : `${FIT_STYLE[f]}`}`}>
                <I size={15} aria-hidden="true" /> {FIT_LABEL[f].label} <span className="num opacity-70">{counts[f]}</span>
              </button>
            )
          })}
          <label className="pill cursor-pointer border border-line bg-white px-3.5 py-2 text-[14px]">
            <input type="checkbox" checked={m365} onChange={(e) => setM365(e.target.checked)} /> יש לנו Microsoft 365 פעיל
          </label>
        </div>
      </div>
      <ul className="mt-6 grid gap-3 md:grid-cols-2" aria-live="polite">
        {list.map((h) => (
          <HabitRow
            key={h.id}
            h={h}
            m365={m365}
            open={open === h.id}
            onToggle={() => {
              setOpen(open === h.id ? null : h.id)
              markHabit(h.id)
            }}
          />
        ))}
        {list.length === 0 && <li className="card p-6 text-ink-2 md:col-span-2">לא מצאנו הרגל כזה. נסו מילה אחרת, למשל "טבלת ציר" או "פגישה".</li>}
      </ul>
    </Section>
  )
}

function HabitRow({ h, m365, open, onToggle }: { h: Habit; m365: boolean; open: boolean; onToggle: () => void }) {
  const I = FIT_ICON[h.fit]
  return (
    <li className={`card overflow-hidden ${open ? 'md:col-span-2' : ''}`}>
      <button type="button" onClick={onToggle} aria-expanded={open} className="flex w-full items-center gap-4 p-4 text-right hover:bg-paper/60">
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${FIT_STYLE[h.fit]}`} aria-hidden="true">
          <I size={20} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2 text-[13px] text-muted">
            <span className="ltr">{h.app}</span>
            <span className={`rounded-full px-2 py-0.5 font-semibold ${FIT_STYLE[h.fit]}`}>{FIT_LABEL[h.fit].label}</span>
          </span>
          <span className="mt-1 block text-[16.5px] font-bold">{h.from}</span>
          <span className="block text-[15px] text-ink-2">← {h.to}</span>
        </span>
        <ChevronDown size={18} className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <div className="grid gap-3 border-t border-line p-4 md:grid-cols-3">
              <div className="rounded-2xl bg-paper p-3">
                <div className="text-[13px] font-semibold text-muted">איך עושים</div>
                <p className="mt-1 text-[15px] leading-relaxed">{h.how}</p>
              </div>
              <div className="rounded-2xl bg-warn-soft p-3">
                <div className="text-[13px] font-semibold text-warn">על מה לשים לב</div>
                <p className="mt-1 text-[15px] leading-relaxed">{h.watch}</p>
              </div>
              <div className="rounded-2xl bg-paper-2 p-3">
                <div className="text-[13px] font-semibold text-muted">{h.keepOffice ? 'להישאר ב־Office?' : m365 && h.m365 ? 'מה כבר יש לכם' : 'מקור'}</div>
                <p className="mt-1 text-[15px] leading-relaxed">{h.keepOffice ?? (m365 && h.m365 ? h.m365 : SRC[h.sources[0]]?.claim)}</p>
                {h.keepOffice && m365 && h.m365 && <p className="mt-2 text-[14px] text-ink-2">{h.m365}</p>}
              </div>
              {!m365 && h.m365 && (
                <p className="flex items-start gap-2 text-[14px] text-ink-2 md:col-span-3">
                  <Info size={16} className="mt-0.5 shrink-0 text-volt" aria-hidden="true" /> אם יש לכם Microsoft 365: {h.m365}
                </p>
              )}
              <p className="text-[12.5px] text-muted md:col-span-3">
                מקורות:{' '}
                {h.sources.map((s, i) => (
                  <span key={s}>
                    {i > 0 && ' · '}
                    <a href={SRC[s]?.url ?? '#'} target="_blank" rel="noreferrer noopener" className="underline underline-offset-2 hover:text-volt">
                      {SRC[s]?.claim}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  )
}

function SideBySide() {
  const [task, setTask] = useState(COMPARE_TASKS[0].id)
  const t = COMPARE_TASKS.find((x) => x.id === task)!
  const tone = (k: string) => (k === 'today' ? 'plain' : k === 'add' ? 'volt' : k === 'combine' ? 'teal' : 'copper')
  const kindLabel = { today: 'כמו היום', add: 'תוספת', combine: 'שילוב', replace: 'חלופה' } as const
  return (
    <Section title="אותה משימה, שלוש דרכים" lead={'"נדרש לברר מה מופעל כיום" אומר שלא ייחסנו ל־Microsoft חוסר יכולת. גם להישאר עם הכלי הקיים ולהוסיף יכולת אחת זו החלטה לגיטימית.'}>
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto" role="tablist" aria-label="משימה להשוואה">
        {COMPARE_TASKS.map((x) => (
          <button key={x.id} type="button" role="tab" aria-selected={task === x.id} onClick={() => setTask(x.id)} className={`pill shrink-0 px-4 py-2 text-[14.5px] ${task === x.id ? 'bg-ink text-paper' : 'border border-line bg-white hover:border-ink'}`}>
            {x.title}
          </button>
        ))}
      </div>
      <div className="mt-5 overflow-x-auto rounded-[26px] border border-line bg-white" role="tabpanel">
        <table className="w-full min-w-[760px] text-[14.5px]">
          <caption className="visually-hidden">השוואה: {t.title}</caption>
          <thead>
            <tr>
              <th scope="col" className="w-[150px] bg-paper-2 p-4 text-right text-[13px] font-semibold text-muted">
                שדה
              </th>
              {t.ways.map((w) => (
                <th key={w.name} scope="col" className="p-4 text-right align-top">
                  <Tag tone={tone(w.kind) as 'plain'}>{kindLabel[w.kind]}</Tag>
                  <div className="mt-2 text-[16px] font-bold">{w.name}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPARE_FIELDS.map((f) => (
              <tr key={f.key} className="border-t border-line">
                <th scope="row" className="bg-paper-2 p-4 text-right text-[13.5px] font-semibold text-ink-2">
                  {f.label}
                </th>
                {t.ways.map((w) => {
                  const v = w.cells[f.key]
                  const unknown = v.startsWith('נדרש לברר')
                  return (
                    <td key={w.name} className={`p-4 align-top leading-relaxed ${unknown ? 'italic text-muted' : ''}`}>
                      {f.key === 'effort' ? (
                        <span className="flex items-center gap-2">
                          <span className="flex gap-0.5" aria-hidden="true">
                            {[1, 2, 3].map((k) => (
                              <i key={k} className={`h-2 w-4 rounded-full ${k <= w.effort ? 'bg-copper' : 'bg-paper-3'}`} />
                            ))}
                          </span>
                          {v}
                        </span>
                      ) : (
                        v
                      )}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}

function Simulator() {
  const [ans, setAns] = useState<Record<string, number>>({})
  const complete = SIM.every((q) => ans[q.id] !== undefined)
  const score = useMemo(() => {
    const s = { ontop: 0, staged: 0, full: 0 }
    for (const q of SIM) {
      const k = ans[q.id]
      if (k === undefined) continue
      const o = q.options[k]
      s.ontop += o.ontop
      s.staged += o.staged
      s.full += o.full
    }
    return s
  }, [ans])
  const risks = SIM.map((q) => (ans[q.id] !== undefined ? q.options[ans[q.id]].risk : undefined)).filter(Boolean) as string[]
  const winner = (Object.keys(score) as (keyof typeof score)[]).sort((a, b) => score[b] - score[a])[0]
  const max = Math.max(1, ...Object.values(score).map((v) => Math.max(0, v)))
  const R = SIM_RESULT[winner]
  return (
    <Section id="simulator" title="סימולטור מסלול לארגון" lead="שבע שאלות על הארגון, לא על אדם אחד. התוצאה היא כיוון לדיון, עם הסיכונים שעלו מהתשובות. לא המלצת רכש.">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr]">
        <ol className="grid gap-4">
          {SIM.map((q, i) => (
            <li key={q.id} className="card p-5">
              <fieldset>
                <legend className="flex gap-3 text-[16.5px] font-bold">
                  <span className="num text-copper-ink">{String(i + 1).padStart(2, '0')}</span> {q.title}
                </legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {q.options.map((o, k) => (
                    <label key={o.label} className={`pill cursor-pointer border px-3.5 py-2 text-[14.5px] ${ans[q.id] === k ? 'border-ink bg-ink text-paper' : 'border-line bg-white hover:border-ink'}`}>
                      <input type="radio" name={q.id} className="visually-hidden" checked={ans[q.id] === k} onChange={() => setAns({ ...ans, [q.id]: k })} />
                      {o.label}
                    </label>
                  ))}
                </div>
              </fieldset>
            </li>
          ))}
        </ol>
        <aside className="lg:sticky lg:top-[96px] lg:self-start">
          <div className="print-sheet rounded-[28px] bg-ink p-6 text-paper md:p-7">
            <div className="text-[13px] text-paper/60">
              {complete ? 'הכיוון שעולה מהתשובות' : `ענו על כל השאלות (${Object.keys(ans).length}/${SIM.length})`}
            </div>
            <div className="display mt-2 text-[30px] leading-tight">{complete ? R.name : 'עוד רגע…'}</div>
            {complete && <p className="mt-2 text-[15.5px] leading-relaxed text-paper/85">{R.line}</p>}
            <div className="mt-5 space-y-2.5">
              {(['ontop', 'staged', 'full'] as const).map((k) => (
                <div key={k}>
                  <div className="flex justify-between text-[13px] text-paper/70">
                    <span>{SIM_RESULT[k].name.split(':')[0].split(',')[0]}</span>
                    <span className="num">{Math.max(0, score[k])}</span>
                  </div>
                  <div className="mt-1 h-2 overflow-hidden rounded-full bg-paper/15">
                    <motion.div className="h-full rounded-full" initial={{ width: 0 }} style={{ background: k === winner && complete ? '#a9e7cb' : '#a2d2f3' }} animate={{ width: `${(Math.max(0, score[k]) / max) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            {complete && (
              <>
                <div className="mt-6 text-[13px] font-semibold text-paper/60">צעדים ראשונים</div>
                <ul className="mt-2 space-y-1.5 text-[15px]">
                  {R.first.map((f) => (
                    <li key={f}>· {f}</li>
                  ))}
                </ul>
              </>
            )}
            {risks.length > 0 && (
              <>
                <div className="mt-6 text-[13px] font-semibold text-[#f5c9a6]">סיכונים לניהול</div>
                <ul className="mt-2 space-y-2 text-[14.5px] text-paper/90">
                  {risks.map((r) => (
                    <li key={r} className="flex gap-2">
                      <TriangleAlert size={15} className="mt-1 shrink-0 text-[#f5c9a6]" aria-hidden="true" /> {r}
                    </li>
                  ))}
                </ul>
              </>
            )}
            <p className="mt-6 text-[12.5px] text-paper/55">תמחור Enterprise אינו פומבי ותלוי בהסדר הרכש. עלות כוללת כוללת גם רישיונות Microsoft שנשארים, הרחבות, הטמעה, תמיכה ומיגרציה.</p>
          </div>
          <div className="no-print mt-3 flex gap-2">
            <Btn variant="light" onClick={() => window.print()} disabled={!complete}>
              <Printer size={16} aria-hidden="true" /> הדפסה או PDF
            </Btn>
            <Btn variant="ghost" onClick={() => setAns({})}>
              <RotateCcw size={16} aria-hidden="true" /> איפוס
            </Btn>
          </div>
        </aside>
      </div>
    </Section>
  )
}
