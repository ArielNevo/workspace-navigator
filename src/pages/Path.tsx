import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Play, Film, LayoutGrid, Star, CalendarDays, Users, ExternalLink, Printer, Copy, Check, KeyRound, LineChart, Lightbulb, Clock, Bell } from 'lucide-react'
import { Btn, PageHead, Section, Tag, Meter } from '../components/ui'
import { Presenter } from '../components/Presenter'
import { TrafficGame } from '../components/TrafficGame'
import { AFTER, LICENSE_STEPS, MODES, NATIONAL, STAGES, SYLLABUS, UNIT_MODEL, WEBINAR_WEEK, type Stage } from '../content/path'
import { AVATAR, VIDEOS } from '../content/media'
import { DEMO } from '../content/demos'
import { UC } from '../content/usecases'
import { award, get, set, useStore } from '../lib/store'

export function Path() {
  const loc = useLocation()
  useEffect(() => {
    if (loc.hash) setTimeout(() => document.getElementById(loc.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 150)
  }, [loc.hash])
  return (
    <>
      <PageHead
        title="מסלול הלמידה"
        lead="שלושה שלבים שנבנים זה על זה, מהבסיס ועד עוזרים אישיים. כל שלב נקרא על שם המעבר שאתם עושים, לא על שם הכלי. לפי המבנה של הכשרות מערך הדיגיטל הלאומי, עם דוגמאות מהעבודה המשפטית."
        art={
          <div className="w-full max-w-[470px]">
            <Presenter clip="path" size="sm" intro={AVATAR.path.intro} transcript={AVATAR.path.transcript} cta="הקשיבו" />
          </div>
        }
      >
        <Btn to="/path#stages">אני רוצה ללמוד</Btn>
        <Btn to="/path#unit" variant="light">
          אני רוצה הכשרה לצוות שלי
        </Btn>
        <Btn to="/path#traffic" variant="soft">
          לפני שמעלים: רמזור מידע
        </Btn>
      </PageHead>

      <Section id="stages" title="שלושה שלבים, לפי הסדר" lead="אפשר להצטרף לכל שלב בנפרד, אבל כדאי לעבור אותם לפי הסדר. לשלב ג׳ מגיעים אחרי שני הקודמים.">
        <ol className="relative grid gap-5 lg:grid-cols-3">
          <div className="pointer-events-none absolute right-[16%] left-[16%] top-[54px] hidden h-1 rounded-full bg-gradient-to-l from-sky via-mint to-[#d9cdf5] lg:block" aria-hidden="true" />
          {STAGES.map((s, i) => (
            <StageCard key={s.id} s={s} i={i} />
          ))}
        </ol>
      </Section>

      <Section id="traffic" title="לפני שמעלים: רמזור מידע" lead="ההרגל הכי חשוב בשלב א׳ הוא לא פרומפט טוב, אלא לעצור לשנייה לפני שמעלים חומר ולשאול איזה צבע הוא. עשרה פריטים, שלוש דקות.">
        <TrafficGame />
      </Section>

      <Section id="modes" title="איך משתתפים" lead="שלוש דרכים שמשלימות זו את זו. את הבסיס לומדים מרחוק ובקצב אישי, ואת הזמן של מפגש פנים אל פנים מקדישים לבנייה.">
        <div className="grid gap-4 md:grid-cols-3">
          {MODES.map((m) => (
            <div key={m.id} className={`relative rounded-[28px] p-6 ${m.recommended ? 'bg-ink text-paper' : 'card'}`}>
              {m.recommended && (
                <span className="absolute -top-3 right-6 inline-flex items-center gap-1 rounded-full bg-copper-ink px-3 py-1 text-[13px] font-bold text-white">
                  <Star size={13} aria-hidden="true" /> המסלול המומלץ
                </span>
              )}
              <h3 className="display text-[30px]">{m.name}</h3>
              <p className={`mt-2 text-[15.5px] leading-relaxed ${m.recommended ? 'text-paper/85' : 'text-ink-2'}`}>{m.line}</p>
              <p className={`mt-4 text-[13.5px] ${m.recommended ? 'text-mint' : 'text-teal'}`}>מתאים: {m.best}</p>
            </div>
          ))}
        </div>
      </Section>

      <Syllabus />

      <Section id="webinars" title="סדרת וובינרים בשבוע אחד" lead="שלושת השלבים מועברים באותו שבוע, כדי שמי שהתחיל יסיים תוך שבוע. כל וובינר מוקלט ונשמר בעמוד משלו.">
        <div className="grid gap-5 lg:grid-cols-[1.2fr_1fr]">
          <ol className="grid gap-3 sm:grid-cols-3">
            {WEBINAR_WEEK.map((w) => {
              const s = STAGES.find((x) => x.id === w.stage)!
              return (
                <li key={w.day} className="card p-5">
                  <div className="flex items-center gap-2 text-[13px] text-muted">
                    <CalendarDays size={15} aria-hidden="true" /> יום {w.day}
                  </div>
                  <div className="mt-3 inline-flex rounded-full px-2.5 py-0.5 text-[12.5px] font-bold" style={{ background: s.color, color: s.ink }}>
                    {s.level} · {s.tag}
                  </div>
                  <div className="mt-2 text-[17px] font-bold leading-snug">{w.title}</div>
                  <div className="mt-1 text-[13px] text-muted">שעה, עם תרגול</div>
                </li>
              )
            })}
          </ol>
          <div className="card-quiet grid content-start gap-3 p-6">
            <div className="flex items-center gap-2 text-[17px] font-bold">
              <Film size={18} aria-hidden="true" /> ספריית ההקלטות
            </div>
            <p className="text-[15px] text-ink-2">פספסתם? כל מפגש מוקלט. בינתיים יש כאן {VIDEOS.length} סרטוני הדרכה קצרים, עם כתוביות ותמליל.</p>
            <Btn to="/learn#videos" variant="light" size="sm" className="w-fit">
              לסרטונים
            </Btn>
            <p className="mt-2 flex gap-2 text-[14px] text-ink-2">
              <Bell size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> ערוץ עדכונים אחד, שקט, שבו מתפרסמים מועדים חדשים. העובד יודע איפה לחפש.
            </p>
          </div>
        </div>
      </Section>

      <UnitTraining />

      <Section id="license" title="איך מקבלים רישיון" lead="ארבעה צעדים. הפרטים המדויקים, כמו מי בקבוצת היעד ואיפה הטופס, נקבעים בכל ארגון.">
        <ol className="grid gap-3 md:grid-cols-4">
          {LICENSE_STEPS.map((s, i) => (
            <li key={s.t} className="card p-5">
              <span className="num grid h-9 w-9 place-items-center rounded-full bg-[#f6e6d8] text-copper-ink">{i + 1}</span>
              <div className="mt-3 text-[16.5px] font-bold">{s.t}</div>
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 flex items-center gap-2 text-[13.5px] text-muted">
          <KeyRound size={15} aria-hidden="true" /> האפליקציה הזאת לא מקצה רישיונות ולא בודקת זכאות. היא רק מסבירה את הדרך.
        </p>
      </Section>

      <Section id="after" title="ומה קורה אחרי ההכשרה" lead="הכשרה משפיעה על העבודה, לא רק על הנוכחות, רק אם בודקים מה קרה אחריה. ארבעה מדדים, כולם ברמת צוות.">
        <ul className="grid gap-3 md:grid-cols-4">
          {AFTER.map((a) => (
            <li key={a.t} className="rounded-[24px] bg-paper-2 p-5">
              <LineChart size={20} className="text-teal" aria-hidden="true" />
              <div className="mt-3 text-[16.5px] font-bold">{a.t}</div>
              <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">{a.d}</p>
            </li>
          ))}
        </ul>
        <a href={NATIONAL.url} target="_blank" rel="noreferrer noopener" className="lift mt-6 flex items-center gap-3 rounded-[22px] border border-line bg-white p-4 text-[15px]">
          <ExternalLink size={18} className="text-volt" aria-hidden="true" />
          <span className="flex-1">
            <b>{NATIONAL.name}</b>
            <span className="block text-[13.5px] text-muted">וובינרים, הכשרות פרונטליות והרשמה, באתר הר הידע</span>
          </span>
        </a>
      </Section>
    </>
  )
}

function StageCard({ s, i }: { s: Stage; i: number }) {
  const st = useStore((x) => x)
  const items = [...s.demos.map((d) => st.demosDone.includes(d)), ...s.cards.map((c) => st.seenCards.includes(c)), ...(s.video ? [st.videosWatched.includes(s.video)] : [])]
  const progress = items.filter(Boolean).length / items.length
  const video = s.video ? VIDEOS.find((v) => v.id === s.video) : null
  return (
    <motion.li initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="card relative flex flex-col overflow-hidden">
      <div className="p-6 pb-4" style={{ background: `linear-gradient(180deg, ${s.color}88, transparent)` }}>
        <div className="flex items-center justify-between">
          <span className="grid h-14 w-14 place-items-center rounded-full border-4 border-white text-[22px] font-bold shadow-md" style={{ background: s.color, color: s.ink }}>
            {['א', 'ב', 'ג'][i]}
          </span>
          <Tag className="border border-white/60 bg-white/80" tone="plain">
            {s.level} | {s.tag}
          </Tag>
        </div>
        <div className="mt-4 text-[14px] font-semibold" style={{ color: s.ink }}>
          <span className="ltr">{s.tool}</span>
        </div>
        <h3 className="display mt-1 text-[34px]">{s.name}</h3>
      </div>
      <div className="flex flex-1 flex-col gap-4 px-6 pb-6">
        <blockquote className="border-r-4 pr-3 text-[15.5px] leading-relaxed" style={{ borderColor: s.color }}>
          <Lightbulb size={15} className="ml-1 inline text-copper" aria-hidden="true" />
          {s.concept}
        </blockquote>
        <div>
          <div className="text-[13px] font-semibold text-muted">מה מתרגלים</div>
          <ul className="mt-1.5 space-y-1 text-[14.5px]">
            {s.practice.map((p) => (
              <li key={p}>· {p}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-paper p-3">
          <div className="text-[13px] font-semibold text-muted">בעבודה משפטית, למשל</div>
          <ul className="mt-1.5 space-y-1 text-[14.5px]">
            {s.legal.map((p) => (
              <li key={p}>· {p}</li>
            ))}
          </ul>
        </div>
        {s.note && <p className="rounded-2xl bg-warn-soft p-3 text-[13.5px] text-warn">{s.note}</p>}
        <div className="mt-auto grid gap-2">
          <div className="flex flex-wrap gap-1.5">
            {s.demos.map((d) => (
              <Link key={d} to={`/demo/${d}`} className={`pill px-3 py-1.5 text-[13px] ${st.demosDone.includes(d) ? 'bg-ok-soft text-ok' : 'bg-ink text-paper hover:bg-volt'}`}>
                {st.demosDone.includes(d) ? <Check size={13} aria-hidden="true" /> : <Play size={12} aria-hidden="true" />} {DEMO[d].title}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {video && (
              <Link to={`/learn?v=${video.id}#videos`} className="pill border border-line bg-white px-3 py-1.5 text-[13px] hover:border-ink">
                <Film size={13} aria-hidden="true" /> סרטון
              </Link>
            )}
            <Link to={`/catalog?q=${encodeURIComponent(s.id === 'b' ? 'Notebook' : s.id === 'c' ? 'Gems' : 'Gemini')}`} className="pill border border-line bg-white px-3 py-1.5 text-[13px] hover:border-ink">
              <LayoutGrid size={13} aria-hidden="true" /> {s.cards.length} כרטיסים
            </Link>
          </div>
          <div className="mt-2">
            <div className="mb-1 flex justify-between text-[12.5px] text-muted">
              <span>ההתקדמות שלי בשלב</span>
              <span className="num">{Math.round(progress * 100)}%</span>
            </div>
            <Meter value={progress} label={`התקדמות ב${s.level}`} color={s.ink} />
          </div>
          <p className="text-[12.5px] text-muted">כרטיסים בשלב: {s.cards.map((c) => UC[c]?.title).slice(0, 3).join(' · ')}</p>
        </div>
      </div>
    </motion.li>
  )
}

function Syllabus() {
  const [d, setD] = useState(0)
  const day = SYLLABUS[d]
  return (
    <Section id="syllabus" title="סילבוס פומבי לכל יום" lead="מנהל שמתלבט אם להוציא את הצוות ליום שלם יודע מראש מה יקבל. בסוף כל יום יש תוצר ברור.">
      <div className="card overflow-hidden">
        <div className="flex border-b border-line" role="tablist" aria-label="ימי ההכשרה">
          {SYLLABUS.map((x, k) => (
            <button key={x.day} type="button" role="tab" aria-selected={d === k} onClick={() => setD(k)} className={`flex-1 px-5 py-4 text-right ${d === k ? 'bg-ink text-paper' : 'hover:bg-paper'}`}>
              <div className="text-[13px] opacity-80">{x.day}</div>
              <div className="text-[17px] font-bold">{x.title}</div>
            </button>
          ))}
        </div>
        <div className="grid gap-6 p-6 md:grid-cols-[1.4fr_1fr]" role="tabpanel">
          <ol className="grid gap-2">
            {day.topics.map((t, i) => (
              <li key={t} className={`flex items-center gap-3 rounded-2xl p-3 text-[15.5px] ${i === day.topics.length - 1 ? 'bg-[#f6e6d8] font-semibold' : 'bg-paper'}`}>
                <span className="num grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white">{i + 1}</span>
                {t}
              </li>
            ))}
          </ol>
          <div className="flex flex-col justify-between gap-4 rounded-[24px] bg-paper-2 p-5">
            <div>
              <div className="text-[13px] font-semibold text-muted">התוצר בסוף היום</div>
              <p className="display mt-2 text-[24px] leading-snug">{day.output}</p>
            </div>
            <div className="grid gap-1 text-[14px] text-ink-2">
              {UNIT_MODEL.schedule.map(([t, w]) => (
                <div key={t} className="flex gap-3">
                  <span className="num w-12 text-muted">{t}</span> {w}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

const GOALS = ['טיוטות תשובה לפניות', 'תקצירי פסיקה', 'השוואת נוסחי חקיקה', 'הכנה לישיבות', 'מחברת נהלים של היחידה', 'טבלאות מעקב', 'Gem למשימה חוזרת']

function UnitTraining() {
  const [mode, setMode] = useState(MODES[1].name)
  const [n, setN] = useState(32)
  const [goals, setGoals] = useState<string[]>(['מחברת נהלים של היחידה', 'Gem למשימה חוזרת'])
  const [copied, setCopied] = useState(false)
  const text = [
    'בקשה להכשרה ליחידה · נווט',
    `מסלול: ${mode}`,
    `משתתפים: ${n} (נדרשים 30 עד 40)`,
    `מטרות: ${goals.join(', ') || 'לא נבחרו'}`,
    'היחידה אחראית: כיתה, רשימת משתתפים עם רישיון פעיל, מטרות היום ושתי משימות אמיתיות לתרגול.',
    'מרכז ההדרכה אחראי: מרצים, חומרים, התאמת התרגול וליווי אחרי ההכשרה.',
    `לפני היום: שלבים א׳ וב׳ בוובינרים, ורמזור המידע.`,
  ].join('\n')
  const record = () => {
    if (get().unitRequests === 0) award(15, 'בקשת הכשרה')
    set((s) => ({ unitRequests: s.unitRequests + 1 }))
  }
  return (
    <Section id="unit" title="הכשרה לצוות שלי" lead="יום או יומיים אצלכם ביחידה, עם דוגמאות מהעבודה שלכם. חלוקת האחריות ברורה מראש.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="grid content-start gap-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {UNIT_MODEL.split.map((x) => (
              <div key={x.who} className="card p-5">
                <div className="flex items-center gap-2 text-[17px] font-bold">
                  <Users size={18} className="text-teal" aria-hidden="true" /> {x.who}
                </div>
                <ul className="mt-2 space-y-1.5 text-[14.5px]">
                  {x.what.map((w) => (
                    <li key={w} className="flex gap-2">
                      <Check size={15} className="mt-1 shrink-0 text-teal" aria-hidden="true" /> {w}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="flex items-start gap-3 rounded-[22px] bg-volt-soft p-4 text-[15px] text-[#1b2591]">
            <Clock size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              {UNIT_MODEL.participants}. 08:30 עד 15:00. {UNIT_MODEL.tip}
            </span>
          </div>
          <a href={NATIONAL.office} target="_blank" rel="noreferrer noopener" className="inline-flex w-fit items-center gap-2 text-[14.5px] font-semibold text-volt underline-offset-4 hover:underline">
            <ExternalLink size={15} aria-hidden="true" /> המסלול המשרדי של מערך הדיגיטל הלאומי
          </a>
        </div>

        <div className="print-sheet card p-6">
          <h3 className="text-[19px] font-bold">טיוטת בקשה להכשרה</h3>
          <p className="text-[13.5px] text-muted">רק בחירות. בלי שמות. מדפיסים או מעתיקים, ושולחים בערוץ הרגיל.</p>
          <fieldset className="no-print mt-4">
            <legend className="text-[14px] font-semibold text-ink-2">מסלול</legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {MODES.map((m) => (
                <label key={m.id} className={`pill cursor-pointer border px-3.5 py-1.5 text-[14px] ${mode === m.name ? 'border-ink bg-ink text-paper' : 'border-line bg-white'}`}>
                  <input type="radio" name="mode" className="visually-hidden" checked={mode === m.name} onChange={() => setMode(m.name)} />
                  {m.name}
                  {m.recommended && ' (מומלץ)'}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="no-print mt-4 grid gap-1.5">
            <span className="flex justify-between text-[14px] font-semibold text-ink-2">
              משתתפים <span className="num text-ink">{n}</span>
            </span>
            <input type="range" min={30} max={40} value={n} onChange={(e) => setN(Number(e.target.value))} className="accent-[#2b3cff]" />
          </label>
          <fieldset className="no-print mt-4">
            <legend className="text-[14px] font-semibold text-ink-2">על מה מתרגלים</legend>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {GOALS.map((g) => {
                const on = goals.includes(g)
                return (
                  <label key={g} className={`pill cursor-pointer border px-3 py-1.5 text-[13.5px] ${on ? 'border-ink bg-ink text-paper' : 'border-line bg-white'}`}>
                    <input type="checkbox" className="visually-hidden" checked={on} onChange={() => setGoals(on ? goals.filter((x) => x !== g) : [...goals, g])} />
                    {g}
                  </label>
                )
              })}
            </div>
          </fieldset>
          <pre className="mt-5 whitespace-pre-wrap rounded-2xl bg-paper p-4 font-sans text-[14px] leading-relaxed">{text}</pre>
          <div className="no-print mt-4 flex flex-wrap gap-2">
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
                record()
                setCopied(true)
                setTimeout(() => setCopied(false), 1800)
              }}
            >
              {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />} {copied ? 'הועתק' : 'העתקה'}
            </Btn>
          </div>
        </div>
      </div>
    </Section>
  )
}
