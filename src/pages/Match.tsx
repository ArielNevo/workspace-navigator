import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Check, Clock, Info, RotateCcw, ShieldAlert, Ban, Play, ClipboardList } from 'lucide-react'
import { Btn, DomainBadge, Tag, TrackTag, Meter } from '../components/ui'
import { Mascot, Bubble } from '../components/Mascot'
import { AUDIENCES, DOMAINS, DOMAIN_ORDER, ENVS, POLICY_LABEL } from '../content/meta'
import { recommend, WEIGHTS, type Answers } from '../lib/engine'
import { award, get, set, useStore } from '../lib/store'
import type { Audience, Domain, Env } from '../content/types'

type Opt<T extends string> = { v: T; label: string; hint?: string }
interface Q {
  key: keyof Answers
  title: string
  help: string
  multi?: boolean
  options: Opt<string>[]
}

const QUESTIONS: Q[] = [
  { key: 'role', title: 'באיזה תפקיד אתם פועלים כרגע?', help: 'קובע את עומק ההסבר ואת סוג התוצר. לא מעניק הרשאה.', options: (Object.keys(AUDIENCES) as Audience[]).map((a) => ({ v: a, label: AUDIENCES[a].label, hint: AUDIENCES[a].question })) },
  { key: 'tasks', title: 'מה המשימה החשובה לכם?', help: 'אפשר לבחור יותר מאחת.', multi: true, options: DOMAIN_ORDER.map((d) => ({ v: d, label: DOMAINS[d].label, hint: DOMAINS[d].blurb })) },
  { key: 'env', title: 'במה אתם עובדים היום?', help: 'Office במחשב ו־Microsoft 365 בענן הם נקודות מוצא שונות.', options: (Object.keys(ENVS) as Env[]).map((e) => ({ v: e, label: ENVS[e], hint: e === 'm365' ? 'OneDrive, SharePoint, אולי Teams ו־Copilot' : e === 'local' ? 'קבצים בתיקיות ובדואר' : undefined })) },
  {
    key: 'start',
    title: 'איך תרצו להתחיל?',
    help: 'מסלול הלמידה. אפשר לשנות בכל רגע.',
    options: [
      { v: 'add', label: 'להוסיף יכולת למה שיש', hint: 'Office נשאר, מוסיפים AI וידע' },
      { v: 'replace', label: 'לבדוק חלופה לכלי או לתהליך', hint: 'אחרי בדיקת תאימות' },
      { v: 'explore', label: 'רק להכיר את האפשרויות', hint: 'בלי התחייבות' },
    ],
  },
  {
    key: 'who',
    title: 'עם מי מתבצעת העבודה?',
    help: 'שיתוף מוסיף תלויות: הרשאות, בעלות ומקור קובע.',
    options: [
      { v: 'solo', label: 'לבד' },
      { v: 'team', label: 'עם הצוות' },
      { v: 'units', label: 'עם כמה יחידות' },
      { v: 'external', label: 'עם גורם חיצוני' },
    ],
  },
  {
    key: 'keep',
    title: 'איזה תוצר חייב להישאר?',
    help: 'פורמט שחייב להישמר מוריד חלופות שמשנות אותו.',
    multi: true,
    options: [
      { v: 'word', label: 'Word' },
      { v: 'excel', label: 'Excel' },
      { v: 'ppt', label: 'PowerPoint' },
      { v: 'pdf', label: 'PDF' },
      { v: 'none', label: 'לא חשוב' },
      { v: 'unsure', label: 'לא בטוח' },
    ],
  },
  {
    key: 'complex',
    title: 'יש רכיבים מורכבים?',
    help: '"לא בטוח" זו תשובה טובה: נסמן בדיקה נדרשת במקום לנחש.',
    multi: true,
    options: [
      { v: 'macro', label: 'מאקרו' },
      { v: 'powerquery', label: 'Power Query' },
      { v: 'legal', label: 'מסמך משפטי בעימוד מחייב' },
      { v: 'signature', label: 'חתימה' },
      { v: 'addon', label: 'תוסף ייעודי' },
      { v: 'none', label: 'אין' },
      { v: 'unsure', label: 'לא בטוח' },
    ],
  },
  {
    key: 'time',
    title: 'כמה זמן יש ללמידה?',
    help: 'קובע את סוג ההדגמה.',
    options: [
      { v: '3', label: '3 דקות' },
      { v: '10', label: '10 דקות' },
      { v: 'team', label: 'בחינת תהליך צוותי' },
    ],
  },
]

const EMPTY: Partial<Answers> = { tasks: [], keep: [], complex: [] }

export function Match() {
  const [params] = useSearchParams()
  const saved = useStore((s) => s.answers)
  const role = useStore((s) => s.role)
  const task = params.get('task') as Domain | null
  const [a, setA] = useState<Partial<Answers>>(() => {
    if (saved && !task) return saved
    return { ...EMPTY, role: role ?? undefined, tasks: task ? [task] : [] }
  })
  const [step, setStep] = useState(saved && !task ? QUESTIONS.length : role ? 1 : 0)
  const q = QUESTIONS[step]
  const done = step >= QUESTIONS.length

  const value = q ? a[q.key] : undefined
  const answered = q ? (q.multi ? ((value as string[]) ?? []).length > 0 : !!value) : true

  const pick = (v: string) => {
    if (!q) return
    if (q.multi) {
      let cur = ((a[q.key] as string[]) ?? []).slice()
      const exclusive = ['none', 'unsure']
      if (exclusive.includes(v)) cur = cur.includes(v) ? [] : [v]
      else {
        cur = cur.filter((x) => !exclusive.includes(x))
        cur = cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]
      }
      setA({ ...a, [q.key]: cur })
    } else {
      setA({ ...a, [q.key]: v })
      setTimeout(() => setStep((s) => s + 1), 180)
    }
  }

  const finish = () => {
    const full = a as Answers
    const first = !get().quizDone
    set({ answers: full, quizDone: true, role: full.role })
    if (first) award(20, 'שאלון התאמה')
    setStep(QUESTIONS.length)
  }

  return (
    <div className="mx-auto max-w-[1100px] px-5 pb-10 pt-8 md:px-8 md:pt-12">
      {!done ? (
        <div className="grid gap-8 md:grid-cols-[1fr_220px]">
          <div>
            <div className="flex items-center gap-3 text-sm text-muted">
              <span className="num">
                {step + 1}/{QUESTIONS.length}
              </span>
              <div className="flex-1">
                <Meter value={(step + 1) / QUESTIONS.length} label="התקדמות בשאלון" />
              </div>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.22 }}>
                <h1 className="display mt-6 text-[34px] md:text-[48px]">{q.title}</h1>
                <p className="mt-2 text-[16.5px] text-ink-2">{q.help}</p>
                <div className={`mt-7 grid gap-3 ${q.options.length > 4 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`} role={q.multi ? 'group' : 'radiogroup'} aria-label={q.title}>
                  {q.options.map((o) => {
                    const on = q.multi ? ((value as string[]) ?? []).includes(o.v) : value === o.v
                    return (
                      <button
                        key={o.v}
                        type="button"
                        role={q.multi ? 'checkbox' : 'radio'}
                        aria-checked={on}
                        onClick={() => pick(o.v)}
                        className={`lift flex items-start gap-3 rounded-[20px] border p-4 text-right ${on ? 'border-ink bg-ink text-paper' : 'border-line bg-white'}`}
                      >
                        {q.key === 'tasks' && <DomainBadge domain={o.v as Domain} size={40} />}
                        <span className="flex-1">
                          <span className="block text-[17px] font-bold">{o.label}</span>
                          {o.hint && <span className={`mt-0.5 block text-[14px] ${on ? 'text-paper/75' : 'text-muted'}`}>{o.hint}</span>}
                        </span>
                        <span className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border ${on ? 'border-paper bg-paper text-ink' : 'border-line'}`} aria-hidden="true">
                          {on && <Check size={15} />}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </motion.div>
            </AnimatePresence>
            <div className="mt-8 flex items-center justify-between gap-3">
              <Btn variant="ghost" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
                <ArrowRight size={18} aria-hidden="true" /> הקודם
              </Btn>
              {(q.multi || step === QUESTIONS.length - 1) &&
                (step === QUESTIONS.length - 1 ? (
                  <Btn onClick={finish} disabled={!answered} size="lg">
                    להמלצות שלי <ArrowLeft size={18} aria-hidden="true" />
                  </Btn>
                ) : (
                  <Btn onClick={() => setStep((s) => s + 1)} disabled={!answered}>
                    הבא <ArrowLeft size={18} aria-hidden="true" />
                  </Btn>
                ))}
            </div>
          </div>
          <aside className="hidden flex-col items-center gap-3 md:flex" aria-hidden="true">
            <Mascot mood={step === QUESTIONS.length - 1 ? 'point' : 'think'} size={130} />
            <Bubble>{step < 2 ? 'אין תשובה לא נכונה. זה רק כדי לחסוך לכם זמן.' : step < 6 ? 'אני מחשב בכללים פשוטים. בתוצאות תראו בדיוק למה.' : 'כמעט סיימנו.'}</Bubble>
          </aside>
        </div>
      ) : (
        <Results answers={a as Answers} onEdit={() => setStep(0)} />
      )}
    </div>
  )
}

function Results({ answers, onEdit }: { answers: Answers; onEdit: () => void }) {
  const res = useMemo(() => recommend(answers), [answers])
  const [open, setOpen] = useState<string | null>(null)
  return (
    <div>
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <h1 className="display text-[38px] md:text-[54px]">{res.recs.length ? 'מה כדאי לנסות' : 'עוד לא מצאנו התאמה'}</h1>
          <p className="mt-3 text-lg text-ink-2">
            {res.recs.length === 1 ? 'רק שימוש אחד עובר את סף ההתאמה. לא השלמנו לשלושה בכוח.' : res.recs.length ? `${res.recs.length} שימושים, מסודרים לפי התאמה. לכל אחד: למה הוא כאן, ומה הצעד הבא.` : 'אין כרגע שימוש שעובר את סף ההתאמה.'}
          </p>
        </div>
        <div className="flex gap-2">
          <Btn variant="light" onClick={onEdit}>
            <RotateCcw size={16} aria-hidden="true" /> לשנות תשובות
          </Btn>
          <Btn variant="soft" to="/catalog">
            כל הקטלוג
          </Btn>
        </div>
      </div>

      {res.notes.length > 0 && (
        <ul className="mt-6 space-y-2">
          {res.notes.map((n) => (
            <li key={n} className="flex items-start gap-2 rounded-2xl bg-volt-soft px-4 py-3 text-[15px] text-[#1b2591]">
              <Info size={18} className="mt-0.5 shrink-0" aria-hidden="true" /> {n}
            </li>
          ))}
        </ul>
      )}

      <ol className="mt-8 grid gap-5">
        {res.recs.map((r, i) => {
          const u = r.useCase
          const isOpen = open === u.id
          return (
            <motion.li key={u.id} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card overflow-hidden">
              <div className="grid gap-6 p-5 md:grid-cols-[1fr_280px] md:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="num grid h-8 w-8 place-items-center rounded-full bg-ink text-paper">{i + 1}</span>
                    <DomainBadge domain={u.domain} size={32} />
                    <TrackTag track={u.track} />
                    <Tag tone={r.policy === 'approved' ? 'ok' : r.policy === 'unknown' ? 'warn' : 'plain'}>{POLICY_LABEL[r.policy]}</Tag>
                    <Tag>המלצת למידה</Tag>
                  </div>
                  <h2 className="display mt-4 text-[28px] md:text-[34px]">{u.title}</h2>
                  <p className="mt-2 text-[16px] text-ink-2">
                    <b className="text-ink">למה זה כאן: </b>
                    {r.reason}
                  </p>
                  <dl className="mt-4 grid gap-3 text-[15px] sm:grid-cols-2">
                    <div className="rounded-2xl bg-paper-2 p-3">
                      <dt className="text-[13px] text-muted">התוצאה</dt>
                      <dd className="mt-0.5 font-semibold">{u.output}</dd>
                    </div>
                    <div className="rounded-2xl bg-paper-2 p-3">
                      <dt className="text-[13px] text-muted">מה נשאר ב־Office</dt>
                      <dd className="mt-0.5">{u.office}</dd>
                    </div>
                  </dl>
                </div>
                <div className="flex flex-col justify-between gap-4 rounded-[22px] bg-paper p-4">
                  <div>
                    <div className="flex items-baseline justify-between">
                      <span className="text-[13px] text-muted">ציון התאמה</span>
                      <span className="num text-2xl">{Math.round(r.score * 100)}</span>
                    </div>
                    <div className="mt-2">
                      <Meter value={r.score} label="ציון התאמה" />
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 text-[13.5px] text-muted">
                      <Clock size={14} aria-hidden="true" /> <span className="num">{u.minutes}</span> דקות למידה
                    </div>
                  </div>
                  <div className="grid gap-2">
                    {r.action === 'demo' ? (
                      <Btn to={`/demo/${u.demo}`}>
                        <Play size={16} aria-hidden="true" /> ראו הדגמה
                      </Btn>
                    ) : (
                      <Btn to={`/managers?uc=${u.id}#impl`}>
                        <ClipboardList size={16} aria-hidden="true" /> הכינו כרטיס לבדיקת התאמה
                      </Btn>
                    )}
                    <Btn variant="light" to={`/catalog/${u.id}`}>
                      הכרטיס המלא
                    </Btn>
                  </div>
                </div>
              </div>
              <div className="border-t border-line">
                <button type="button" onClick={() => setOpen(isOpen ? null : u.id)} aria-expanded={isOpen} className="flex w-full items-center justify-between px-5 py-3 text-[14.5px] font-semibold hover:bg-paper md:px-7">
                  איך חושב הציון, ומה עוד חסר
                  <ArrowLeft size={16} className={`transition-transform ${isOpen ? '-rotate-90' : ''}`} aria-hidden="true" />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                      <div className="grid gap-6 px-5 pb-6 md:grid-cols-2 md:px-7">
                        <table className="w-full text-[14.5px]">
                          <caption className="visually-hidden">פירוט ציון ההתאמה</caption>
                          <thead>
                            <tr className="text-right text-[12.5px] text-muted">
                              <th className="pb-2 font-medium">רכיב</th>
                              <th className="pb-2 font-medium">משקל</th>
                              <th className="pb-2 font-medium">ערך</th>
                            </tr>
                          </thead>
                          <tbody>
                            {r.factors.map((f) => (
                              <tr key={f.key} className="border-t border-line">
                                <td className="py-2">
                                  <div className="font-semibold">{f.label}</div>
                                  <div className="text-[13px] text-muted">{f.note}</div>
                                </td>
                                <td className="num py-2">{Math.round(WEIGHTS[f.key] * 100)}%</td>
                                <td className="num py-2">{f.value.toFixed(2)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                        <div>
                          <div className="text-[14px] font-semibold">לפני שימוש אמיתי</div>
                          <ul className="mt-2 space-y-1.5 text-[14.5px] text-ink-2">
                            {r.gaps.map((g) => (
                              <li key={g} className="flex gap-2">
                                <ShieldAlert size={16} className="mt-0.5 shrink-0 text-warn" aria-hidden="true" /> {g}
                              </li>
                            ))}
                          </ul>
                          <p className="mt-3 text-[13px] text-muted">היתר שימוש אינו חלק מהציון, וציון גבוה לא עוקף אותו.</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.li>
          )
        })}
      </ol>

      {res.blocked.length > 0 && (
        <section className="mt-8 rounded-[24px] border border-dashed border-line p-5" aria-labelledby="blocked-title">
          <h2 id="blocked-title" className="flex items-center gap-2 text-[17px] font-bold">
            <Ban size={18} className="text-bad" aria-hidden="true" /> הורדו מהרשימה, בכוונה
          </h2>
          <ul className="mt-3 grid gap-2 text-[14.5px] md:grid-cols-2">
            {res.blocked.map((b) => (
              <li key={b.id} className="rounded-2xl bg-paper-2 p-3">
                <Link to={`/catalog/${b.id}`} className="font-semibold underline-offset-4 hover:underline">
                  {b.title}
                </Link>
                <div className="mt-0.5 text-ink-2">{b.why}</div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10 flex flex-col items-center gap-3 text-center">
        <Mascot mood="cheer" size={80} />
        <p className="max-w-md text-ink-2">אין כאן "זמין לך". קישור לסביבה הארגונית יופיע רק כשיש יעד מאומת וכל התנאים מתקיימים.</p>
      </div>
    </div>
  )
}
