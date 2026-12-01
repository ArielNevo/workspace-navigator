import { useEffect, useState, type ReactNode } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Home, Route, Compass, LayoutGrid, PlayCircle, ArrowLeftRight, Briefcase, Menu, X, Sparkles, ShieldAlert } from 'lucide-react'
import { useStore, levelOf, lastAward, set } from '../lib/store'
import { AUDIENCES } from '../content/meta'
import { CONTENT_VERSION, VERIFIED_AT } from '../content/meta'
import { POLICY_PROFILE } from '../content/capabilities'
import type { Audience } from '../content/types'

const NAV = [
  { to: '/', label: 'בית', icon: Home, end: true },
  { to: '/path', label: 'מסלול הלמידה', icon: Route },
  { to: '/match', label: 'התאמה אישית', icon: Compass },
  { to: '/catalog', label: 'קטלוג שימושים', icon: LayoutGrid },
  { to: '/learn', label: 'הדגמות וסרטונים', icon: PlayCircle },
  { to: '/compare', label: 'השוואה ל־Office', icon: ArrowLeftRight },
  { to: '/managers', label: 'למנהלים', icon: Briefcase },
]

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5" aria-label="נווט, לעמוד הבית">
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="18" fill="#14161a" />
        <circle cx="32" cy="32" r="19" fill="none" stroke="#f6f3ec" strokeWidth="3" />
        <path d="M32 13 L37 32 L32 51 L27 32Z" fill="#c5773f" />
        <path d="M32 13 L37 32 L27 32Z" fill="#a9e7cb" />
        <circle cx="32" cy="32" r="3.5" fill="#f6f3ec" />
      </svg>
      <span className="leading-none">
        <span className="display block text-[26px]">נווט</span>
        <span className="block whitespace-nowrap text-[11px] font-medium tracking-wide text-ink-2">Google Workspace בעבודה</span>
      </span>
    </Link>
  )
}

function XpPill() {
  const xp = useStore((s) => s.xp)
  const lv = levelOf(xp)
  const [pop, setPop] = useState<{ amount: number; label: string; at: number } | null>(null)
  useEffect(() => {
    const a = lastAward()
    if (a && Date.now() - a.at < 800) {
      setPop(a)
      const t = setTimeout(() => setPop(null), 1800)
      return () => clearTimeout(t)
    }
  }, [xp])
  return (
    <Link to="/journey" className="pill relative whitespace-nowrap border border-line bg-white px-3 py-1.5 text-sm hover:border-ink" aria-label={`המסע שלי: ${xp} נקודות, רמה ${lv.name}`}>
      <Sparkles size={15} className="text-copper" aria-hidden="true" />
      <span className="num font-semibold">{xp}</span>
      <span className="hidden text-muted lg:inline">· {lv.name}</span>
      <AnimatePresence>
        {pop && (
          <motion.span
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 26 }}
            exit={{ opacity: 0 }}
            className="absolute left-1/2 top-full z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-xs text-paper"
            role="status"
          >
            +{pop.amount} · {pop.label}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  )
}

function RolePicker() {
  const role = useStore((s) => s.role)
  return (
    <label className="hidden items-center gap-2 text-sm text-muted 2xl:flex">
      <span>אני</span>
      <select
        value={role ?? ''}
        onChange={(e) => set({ role: (e.target.value || null) as Audience | null })}
        className="rounded-full border border-line bg-white px-3 py-1.5 text-ink"
        aria-label="התפקיד שלי, משנה את ההסברים"
      >
        <option value="">בחרו תפקיד</option>
        {(Object.keys(AUDIENCES) as Audience[]).map((a) => (
          <option key={a} value={a}>
            {AUDIENCES[a].label}
          </option>
        ))}
      </select>
    </label>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const loc = useLocation()
  useEffect(() => {
    setOpen(false)
    window.scrollTo({ top: 0 })
  }, [loc.pathname])

  return (
    <div className="min-h-screen">
      <a href="#main" className="visually-hidden focus:not-sr-only focus:fixed focus:right-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        דילוג לתוכן
      </a>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex h-[72px] max-w-[1240px] items-center justify-between gap-4 px-5 md:px-8">
          <Logo />
          <nav aria-label="ניווט ראשי" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    end={n.end}
                    className={({ isActive }) => `pill whitespace-nowrap px-3.5 py-2 text-[15px] ${isActive ? 'bg-ink text-paper' : 'text-ink-2 hover:bg-paper-2'}`}
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <RolePicker />
            <XpPill />
            <button type="button" className="pill p-2 hover:bg-paper-2 xl:hidden" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-label="תפריט">
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.nav initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-t border-line xl:hidden" aria-label="ניווט במובייל">
              <ul className="grid gap-1 p-4">
                {[...NAV, { to: '/journey', label: 'המסע שלי', icon: Sparkles }, { to: '/sources', label: 'מקורות ומדיניות', icon: ShieldAlert }].map((n) => (
                  <li key={n.to}>
                    <NavLink to={n.to} className={({ isActive }) => `pill w-full px-4 py-3 ${isActive ? 'bg-ink text-paper' : 'hover:bg-paper-2'}`}>
                      <n.icon size={18} aria-hidden="true" /> {n.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      <main id="main">{children}</main>
      <footer className="mt-16 border-t border-line bg-paper-2/60">
        <div className="mx-auto grid max-w-[1240px] gap-8 px-5 py-10 md:grid-cols-[1.3fr_1fr_1fr] md:px-8">
          <div>
            <Logo />
            <p className="mt-4 max-w-md text-[14.5px] leading-relaxed text-ink-2">
              אפליקציית הדרכה ללימוד ולבחירה. היא לא מתחברת לחשבון, לא שולחת מידע ולא משתמשת במודל שפה. ההתקדמות נשמרת בדפדפן הזה בלבד.
            </p>
            <p className="mt-3 inline-flex items-start gap-2 rounded-2xl bg-warn-soft px-3 py-2 text-[13.5px] text-warn">
              <ShieldAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              אין להזין כאן מידע ארגוני, אישי או מסווג. כל הדוגמאות סינתטיות.
            </p>
          </div>
          <div className="text-[14px] text-ink-2">
            <h2 className="font-semibold text-ink">גרסה ותוקף</h2>
            <ul className="mt-3 space-y-1.5">
              <li>
                גרסת תוכן <span className="num">{CONTENT_VERSION}</span>, אומתה ב־<span className="num">{VERIFIED_AT}</span>
              </li>
              <li>
                פרופיל מדיניות: {POLICY_PROFILE.name}, סקירה הבאה עד <span className="num">{POLICY_PROFILE.reviewBy}</span>
              </li>
              <li>Google, Workspace, Gemini ושמות המוצרים הם סימנים של בעליהם. זו אינה אפליקציה של Google.</li>
            </ul>
          </div>
          <div className="text-[14px]">
            <h2 className="font-semibold text-ink">עוד</h2>
            <ul className="mt-3 space-y-1.5">
              <li>
                <Link className="underline decoration-line underline-offset-4 hover:text-volt" to="/journey">
                  המסע שלי
                </Link>
              </li>
              <li>
                <Link className="underline decoration-line underline-offset-4 hover:text-volt" to="/sources">
                  מקורות, מדיניות ונגישות
                </Link>
              </li>
              <li>
                <Link className="underline decoration-line underline-offset-4 hover:text-volt" to="/managers#admin">
                  מפת בקרות למנהלי מערכת
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  )
}
