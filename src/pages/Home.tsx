import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Clock, Play, CircleCheck, CircleDashed, Lock, FileText, MessagesSquare, GraduationCap, Users2, Compass } from 'lucide-react'
import { STAGES } from '../content/path'
import { Btn, DomainBadge, Tag, TrackTag } from '../components/ui'
import { Presenter } from '../components/Presenter'
import { Mascot } from '../components/Mascot'
import { DOMAINS, DOMAIN_ORDER, AUDIENCES, TRACKS } from '../content/meta'
import { USE_CASES } from '../content/usecases'
import { DEMOS } from '../content/demos'
import { AVATAR, VIDEOS, videoPoster } from '../content/media'
import { readiness } from '../lib/engine'
import { set, useStore } from '../lib/store'
import type { Audience, Domain, Track } from '../content/types'

const BASE = import.meta.env.BASE_URL

function Welcome() {
  const welcomed = useStore((s) => s.welcomed)
  return (
    <AnimatePresence>
      {!welcomed && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4 backdrop-blur-[2px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
            className="w-full max-w-lg rounded-[28px] bg-paper p-6 text-center shadow-2xl md:p-8"
            initial={{ y: 30, scale: 0.97 }}
            animate={{ y: 0, scale: 1 }}
            exit={{ y: 20, opacity: 0 }}
          >
            <Mascot mood="cheer" size={92} className="mx-auto" />
            <h2 id="welcome-title" className="display mt-3 text-3xl">
              שלום, אני נווטי
            </h2>
            <p className="mx-auto mt-2 max-w-sm text-ink-2">
              אעזור לכם למצוא שימוש אחד שעובד, ולא ללמוד הכול. מה התפקיד שלכם? זה משנה רק את ההסברים, לא את ההרשאות.
            </p>
            <div className="mt-5 grid grid-cols-2 gap-2">
              {(Object.keys(AUDIENCES) as Audience[]).map((a) => (
                <button key={a} type="button" onClick={() => set({ role: a, welcomed: true })} className="lift rounded-2xl border border-line bg-white px-3 py-3 text-[15px] font-semibold">
                  {AUDIENCES[a].label}
                </button>
              ))}
            </div>
            <button type="button" onClick={() => set({ welcomed: true })} className="mt-4 text-sm text-muted underline underline-offset-4 hover:text-ink">
              אדלג בינתיים
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function TaskPicker() {
  const [sel, setSel] = useState<Domain | null>(null)
  const nav = useNavigate()
  const examples = sel ? USE_CASES.filter((u) => u.domain === sel).sort((a, b) => a.ease - b.ease).slice(0, 2) : []
  return (
    <section className="mx-auto max-w-[1240px] px-5 md:px-8" aria-labelledby="task-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="task-title" className="display text-3xl md:text-[40px]">
          במה תרצו להתחיל?
        </h2>
        <Link to="/catalog" className="pill px-2 text-[15px] text-ink-2 hover:text-volt">
          אני יודע מה אני מחפש: לכל הכלים <ArrowLeft size={16} aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {DOMAIN_ORDER.map((d, i) => {
          const D = DOMAINS[d]
          const active = sel === d
          return (
            <motion.button
              key={d}
              type="button"
              onClick={() => setSel(active ? null : d)}
              aria-pressed={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.04 * i }}
              className={`lift group overflow-hidden rounded-[24px] border text-right ${active ? 'border-ink ring-2 ring-ink' : 'border-line'} bg-white`}
            >
              <div className="relative aspect-[4/3] overflow-hidden" style={{ background: D.color + '55' }}>
                <img src={`${BASE}media/stations/${d}.webp`} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                <span className="absolute right-3 top-3">
                  <DomainBadge domain={d} size={34} />
                </span>
              </div>
              <div className="p-3.5">
                <div className="text-[17px] font-bold">{D.label}</div>
                <div className="mt-0.5 text-[13px] leading-snug text-muted">{D.blurb}</div>
              </div>
            </motion.button>
          )
        })}
      </div>
      <AnimatePresence mode="wait">
        {sel && (
          <motion.div key={sel} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
            <div className="mt-4 grid gap-3 rounded-[28px] bg-paper-2 p-4 md:grid-cols-[1fr_1fr_auto] md:items-stretch md:p-5">
              {examples.map((u) => {
                const r = readiness(u)
                return (
                  <Link key={u.id} to={`/catalog/${u.id}`} className="lift flex flex-col justify-between gap-3 rounded-2xl border border-line bg-white p-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <TrackTag track={u.track} />
                        {r.policy === 'approved' ? (
                          <Tag tone="ok">
                            <CircleCheck size={13} aria-hidden="true" /> במסלול המאושר בפרופיל
                          </Tag>
                        ) : (
                          <Tag>
                            <CircleDashed size={13} aria-hidden="true" /> הדגמה ללמידה בלבד
                          </Tag>
                        )}
                      </div>
                      <div className="mt-2 text-[17px] font-bold">{u.title}</div>
                      <div className="mt-1 text-[14px] text-muted">{u.toolLine}</div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[13px] text-muted">
                      <Clock size={14} aria-hidden="true" /> <span className="num">{u.minutes}</span> דקות למידה
                    </div>
                  </Link>
                )
              })}
              <div className="flex flex-col justify-center gap-2">
                <Btn onClick={() => nav(`/catalog?d=${sel}`)}>כל השימושים בתחום</Btn>
                <Btn variant="light" onClick={() => nav(`/match?task=${sel}`)}>
                  התאמה אישית
                </Btn>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export function Home() {
  const role = useStore((s) => s.role)
  const clip = role === 'manager' ? 'manager' : role === 'admin' ? 'admin' : role === 'employee' ? 'employee' : 'greet'
  return (
    <>
      <Welcome />
      {/* ───── Hero ───── */}
      <section className="mx-auto max-w-[1320px] px-3 pt-4 md:px-6 md:pt-6">
        <div className="relative overflow-hidden rounded-[32px] bg-[#f3eee3]">
          <img src={`${BASE}media/hero.webp`} srcSet={`${BASE}media/hero-sm.webp 836w, ${BASE}media/hero.webp 1672w`} sizes="(max-width: 900px) 100vw, 75vw" alt="" className="hero-art pointer-events-none relative block aspect-[16/10] w-full object-cover object-left md:absolute md:inset-y-0 md:left-0 md:aspect-auto md:h-full md:w-[76%] hero-float" fetchPriority="high" />
          <div className="relative grid items-center md:min-h-[600px] md:grid-cols-[minmax(0,560px)_1fr]">
            <div className="z-10 -mt-10 p-6 pt-0 md:mt-0 md:p-12 lg:p-16">
              <motion.h1 initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="display text-[46px] md:text-[68px]">
                מה תרצו לעשות
                <br />
                טוב יותר היום?
              </motion.h1>
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-5 max-w-[460px] text-lg leading-relaxed text-ink-2 md:text-xl">
                בחרו משימה מהעבודה. נווט מתאים לה שימוש ב־Google Workspace, מראה איך זה נראה, ומסביר מה נשאר ב־Office.
              </motion.p>
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-8 grid max-w-[480px] gap-3 sm:grid-cols-2">
                <Link to="/path" className="lift group rounded-[22px] bg-ink p-4 text-paper hover:bg-volt">
                  <GraduationCap size={22} aria-hidden="true" />
                  <span className="mt-2 block text-[17px] font-bold">אני רוצה ללמוד</span>
                  <span className="block text-[13.5px] text-paper/75">שלושה שלבים, מהבסיס ועד עוזרים אישיים</span>
                </Link>
                <Link to="/path#unit" className="lift group rounded-[22px] border border-line bg-white p-4">
                  <Users2 size={22} className="text-teal" aria-hidden="true" />
                  <span className="mt-2 block text-[17px] font-bold">אני רוצה הכשרה לצוות שלי</span>
                  <span className="block text-[13.5px] text-muted">יום אצלכם ביחידה, עם הדוגמאות שלכם</span>
                </Link>
              </motion.div>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14.5px]">
                <Link to="/match" className="inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-line underline-offset-4 hover:text-volt">
                  <Compass size={16} aria-hidden="true" /> התאמה אישית בדקה
                </Link>
                <Link to="/demo/long-doc" className="inline-flex items-center gap-1.5 font-semibold text-ink underline decoration-line underline-offset-4 hover:text-volt">
                  <Play size={15} aria-hidden="true" /> לראות הדגמה
                </Link>
              </div>
              <p className="mt-6 flex items-center gap-2 text-[13.5px] text-muted">
                <Lock size={14} aria-hidden="true" /> בלי חשבון, בלי מודל שפה, בלי העלאת קבצים
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Stats ───── */}
      <section className="mx-auto max-w-[1240px] px-5 py-10 md:px-8" aria-label="מה יש כאן">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { n: '36', t: 'כרטיסי שימוש בשישה תחומי עבודה' },
            { n: '8', t: 'הדגמות מודרכות, כל אחת עם טעות למצוא' },
            { n: '3', t: 'מסלולים: תוספת, שילוב או חלופה' },
            { n: '0', t: 'קבצים, חשבונות או מידע ארגוני נשמרים' },
          ].map((s) => (
            <li key={s.n} className="card p-5 md:p-6">
              <div className="num text-[44px] font-medium leading-none">{s.n}</div>
              <div className="mt-3 text-[14.5px] leading-snug text-ink-2">{s.t}</div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mb-14 max-w-[1240px] px-5 md:px-8" aria-labelledby="stages-title">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 id="stages-title" className="display text-3xl md:text-[40px]">
            שלושה שלבים בדרך
          </h2>
          <Link to="/path" className="pill text-[15px] text-ink-2 hover:text-volt">
            למסלול הלמידה <ArrowLeft size={16} aria-hidden="true" />
          </Link>
        </div>
        <ol className="mt-6 grid gap-3 md:grid-cols-3">
          {STAGES.map((st, i) => (
            <li key={st.id}>
              <Link to="/path#stages" className="lift flex h-full items-start gap-4 rounded-[24px] border border-line bg-white p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[20px] font-bold" style={{ background: st.color, color: st.ink }}>
                  {['א', 'ב', 'ג'][i]}
                </span>
                <span>
                  <span className="block text-[12.5px] font-semibold text-muted">
                    {st.level} | {st.tag} · <span className="ltr">{st.tool.split(' (')[0]}</span>
                  </span>
                  <span className="mt-0.5 block text-[19px] font-bold">{st.name}</span>
                  <span className="mt-1 block text-[14px] leading-snug text-ink-2">{st.concept.split(':')[0].split('. ')[0]}.</span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <TaskPicker />

      {/* ───── Avatar + three tracks ───── */}
      <section className="mx-auto mt-14 max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-8 rounded-[32px] bg-paper-2 p-5 md:grid-cols-[1.1fr_1fr] md:p-10">
          <div className="flex flex-col justify-end">
            <Presenter
              clip={clip}
              intro={AVATAR[clip].intro}
              transcript={AVATAR[clip].transcript}
              done={
                <Btn to="/match" size="sm">
                  להתאמה אישית
                </Btn>
              }
            />
          </div>
          <div>
            <h2 className="display text-3xl md:text-[40px]">שלוש דרכים, לא אחת</h2>
            <p className="mt-3 text-[17px] leading-relaxed text-ink-2">רוב העבודה לא צריכה מעבר. בחרו את המסלול שמתאים למשימה, ולא לארגון כולו.</p>
            <ol className="mt-6 space-y-3">
              {(Object.keys(TRACKS) as Track[]).map((t, i) => (
                <li key={t} className="flex gap-4 rounded-2xl bg-white p-4">
                  <span className="num grid h-10 w-10 shrink-0 place-items-center rounded-full text-lg text-white" style={{ background: TRACKS[t].color }}>
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-[17px] font-bold">{TRACKS[t].label}</div>
                    <div className="mt-0.5 text-[14.5px] text-ink-2">{TRACKS[t].line}</div>
                    <div className="mt-1 text-[13px] font-medium" style={{ color: t === 'replace' ? '#94501c' : TRACKS[t].color }}>
                      {TRACKS[t].keeps}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───── Demos ───── */}
      <section className="mx-auto mt-14 max-w-[1240px] px-5 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display text-3xl md:text-[40px]">לנסות, לא רק לקרוא</h2>
            <p className="mt-2 text-[17px] text-ink-2">בכל הדגמה יש תוצר מוכן מראש, ובתוכו טעות אחת. התפקיד שלכם למצוא אותה.</p>
          </div>
          <Link to="/learn" className="pill text-[15px] text-ink-2 hover:text-volt">
            כל ההדגמות והסרטונים <ArrowLeft size={16} aria-hidden="true" />
          </Link>
        </div>
        <div className="no-scrollbar -mx-5 mt-6 flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
          {DEMOS.slice(0, 4).map((d) => (
            <DemoTile key={d.id} id={d.id} />
          ))}
        </div>
      </section>

      {/* ───── Videos ───── */}
      <section className="mx-auto mt-14 max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr]">
          <Link to="/learn#videos" className="lift group relative overflow-hidden rounded-[28px] border border-line bg-navy">
            <img src={videoPoster(VIDEOS[0].id)} alt="" className="aspect-video w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-[1.02]" loading="lazy" onError={(e) => (e.currentTarget.style.visibility = 'hidden')} />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
            <div className="absolute bottom-0 right-0 p-6 text-paper">
              <span className="pill bg-paper px-3 py-1 text-sm text-ink">
                <Play size={14} aria-hidden="true" /> סרטון הדרכה · <span className="num">{VIDEOS[0].seconds}</span> שניות
              </span>
              <div className="display mt-3 text-2xl md:text-3xl">{VIDEOS[0].title}</div>
              <div className="mt-1 text-paper/80">{VIDEOS[0].subtitle}</div>
            </div>
          </Link>
          <div className="grid gap-4">
            <Link to="/compare" className="lift card flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-volt-soft text-volt">
                <FileText aria-hidden="true" />
              </span>
              <div>
                <div className="text-[17px] font-bold">איך עושים את זה כאן?</div>
                <div className="text-[14.5px] text-ink-2">"תיקיות ב־Outlook", "מאקרו", "עקוב אחר שינויים": המקבילה, ומה הפער.</div>
              </div>
            </Link>
            <Link to="/managers" className="lift card flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#f6e6d8] text-copper-ink">
                <MessagesSquare aria-hidden="true" />
              </span>
              <div>
                <div className="text-[17px] font-bold">למנהלים: מתהליך לניסוי</div>
                <div className="text-[14.5px] text-ink-2">כרטיס יישום להדפסה, מסלול הטמעה ומדדים שלא מטעים.</div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ───── Honesty ───── */}
      <section className="mx-auto mt-14 max-w-[1240px] px-5 md:px-8">
        <div className="grid gap-6 rounded-[32px] border border-line bg-white p-6 md:grid-cols-[auto_1fr] md:p-10">
          <Mascot mood="think" size={96} />
          <div>
            <h2 className="display text-3xl">מה לא תמצאו כאן</h2>
            <ul className="mt-4 grid gap-3 text-[15.5px] text-ink-2 md:grid-cols-2">
              <li>
                <b className="text-ink">"זמין לך".</b> האפליקציה לא יודעת מי אתם. היא מתארת מצב של אוכלוסיות, וכל השאר מסומן "לא נבדק".
              </li>
              <li>
                <b className="text-ink">"כלול ברישיון, אז מותר".</b> מוצר, רישוי, הפעלה, היתר ושפה הם חמישה דברים נפרדים.
              </li>
              <li>
                <b className="text-ink">תשובות AI חיות.</b> כל ההדגמות מוכנות מראש. שום דבר לא נשלח לשום מקום.
              </li>
              <li>
                <b className="text-ink">לחץ לעבור.</b> לפעמים התשובה הנכונה היא להישאר ב־Office ולהוסיף יכולת אחת.
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export function DemoTile({ id }: { id: string }) {
  const d = DEMOS.find((x) => x.id === id)!
  const done = useStore((s) => s.demosDone.includes(id))
  return (
    <Link to={`/demo/${d.id}`} className="lift card flex min-w-[260px] snap-start flex-col p-5 md:min-w-0">
      <div className="flex items-center justify-between gap-2">
        <TrackTag track={d.track} />
        {done ? (
          <Tag tone="ok">
            <CircleCheck size={13} aria-hidden="true" /> הושלם
          </Tag>
        ) : (
          <span className="flex items-center gap-1 text-[13px] text-muted">
            <Clock size={14} aria-hidden="true" /> <span className="num">{d.minutes}</span> דק׳
          </span>
        )}
      </div>
      <div className="mt-4 text-[18px] font-bold leading-snug">{d.title}</div>
      <div className="mt-2 flex-1 text-[14.5px] leading-relaxed text-ink-2">{d.short}</div>
      <div className="mt-4 flex items-center justify-between text-[13.5px]">
        <span className="text-muted">{d.tool}</span>
        <span className="pill font-semibold text-volt">
          להתחיל <ArrowLeft size={15} aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
