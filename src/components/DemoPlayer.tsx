import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { ArrowLeft, ArrowRight, Check, RotateCcw, SkipForward, X, Target, FileText, Lightbulb, Briefcase } from 'lucide-react'
import type { Demo, DemoStep } from '../content/demos'
import { ViewRender, AppFrame } from './MockViews'
import { Btn, PreparedLabel, Tag } from './ui'
import { Mascot, Bubble } from './Mascot'
import { markDemo } from '../lib/store'

const STEP_NAME: Record<DemoStep['kind'], string> = {
  scene: 'המשימה',
  choice: 'בחירה',
  output: 'התוצר',
  spot: 'מצאו את הטעות',
  formula: 'בדיקה',
  wrap: 'סיכום',
}

export function DemoPlayer({ demo }: { demo: Demo }) {
  const [i, setI] = useState(0)
  const [solved, setSolved] = useState<Record<number, boolean>>({})
  const [mistakes, setMistakes] = useState(0)
  const step = demo.steps[i]
  const last = i === demo.steps.length - 1
  const interactive = step.kind === 'choice' || step.kind === 'spot' || step.kind === 'formula'
  const canNext = !interactive || solved[i]

  useEffect(() => {
    if (step.kind === 'wrap') {
      markDemo(demo.id, mistakes)
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) confetti({ particleCount: 90, spread: 70, origin: { y: 0.4 }, colors: ['#2b3cff', '#c5773f', '#a9e7cb', '#a2d2f3'] })
    }
  }, [i]) // eslint-disable-line react-hooks/exhaustive-deps

  const reset = () => {
    setI(0)
    setSolved({})
    setMistakes(0)
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <ol className="no-scrollbar flex gap-1.5 overflow-x-auto" aria-label="שלבי ההדגמה">
          {demo.steps.map((s, k) => (
            <li key={k}>
              <button
                type="button"
                onClick={() => k <= i && setI(k)}
                aria-current={k === i ? 'step' : undefined}
                disabled={k > i}
                className={`pill shrink-0 py-1.5 pl-3 pr-1.5 text-[13.5px] ${k === i ? 'bg-ink text-paper' : k < i ? 'bg-white text-ink border border-line' : 'bg-paper-2 text-muted'}`}
              >
                <span className={`num grid h-6 w-6 place-items-center rounded-full text-[12px] ${k < i ? 'bg-ok text-white' : k === i ? 'bg-paper text-ink' : 'bg-paper-3'}`}>{k < i ? <Check size={13} /> : k + 1}</span>
                {STEP_NAME[s.kind]}
              </button>
            </li>
          ))}
        </ol>
        <PreparedLabel />
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.22 }} className="mt-6">
          <StepView step={step} onSolved={() => setSolved((s) => ({ ...s, [i]: true }))} onMistake={() => setMistakes((m) => m + 1)} solved={!!solved[i]} />
        </motion.div>
      </AnimatePresence>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
        <div className="flex gap-2">
          <Btn variant="ghost" onClick={() => setI((k) => Math.max(0, k - 1))} disabled={i === 0}>
            <ArrowRight size={17} aria-hidden="true" /> הקודם
          </Btn>
          <Btn variant="ghost" onClick={reset}>
            <RotateCcw size={16} aria-hidden="true" /> איפוס
          </Btn>
        </div>
        {!last && (
          <div className="flex gap-2">
            {interactive && !solved[i] && (
              <Btn variant="ghost" onClick={() => setSolved((s) => ({ ...s, [i]: true }))}>
                <SkipForward size={16} aria-hidden="true" /> דילוג
              </Btn>
            )}
            <Btn onClick={() => setI((k) => k + 1)} disabled={!canNext} size="lg">
              המשך <ArrowLeft size={18} aria-hidden="true" />
            </Btn>
          </div>
        )}
      </div>
    </div>
  )
}

function StepView({ step, onSolved, onMistake, solved }: { step: DemoStep; onSolved: () => void; onMistake: () => void; solved: boolean }) {
  if (step.kind === 'scene')
    return (
      <div className="grid gap-6 md:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="display text-[30px] md:text-[38px]">{step.title}</h2>
          <p className="mt-3 text-[17px] leading-relaxed text-ink-2">{step.body}</p>
          <div className="mt-6 flex items-end gap-3">
            <Mascot mood="point" size={74} />
            <Bubble>קראו את החומר. בשלב הבא תבחרו איך לעבוד איתו.</Bubble>
          </div>
        </div>
        {step.material && (
          <div className="rounded-[22px] border border-line bg-white p-5">
            <div className="flex items-center gap-2 text-[14px] font-bold">
              <FileText size={17} aria-hidden="true" /> {step.material.title}
            </div>
            <ul className="mt-3 space-y-2">
              {step.material.lines.map((l) => (
                <li key={l} className="rounded-xl bg-paper px-3 py-2 text-[15px] leading-relaxed">
                  {l}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    )
  if (step.kind === 'choice') return <Choice step={step} onSolved={onSolved} onMistake={onMistake} />
  if (step.kind === 'spot') return <Spot step={step} onSolved={onSolved} onMistake={onMistake} solved={solved} />
  if (step.kind === 'formula') return <Formula step={step} onSolved={onSolved} />
  if (step.kind === 'output')
    return (
      <div className="grid gap-6 md:grid-cols-[320px_1fr]">
        <div>
          <h2 className="display text-[30px] md:text-[38px]">{step.title}</h2>
          <p className="mt-3 text-[16.5px] leading-relaxed text-ink-2">{step.body}</p>
          <p className="mt-4 rounded-2xl bg-warn-soft px-3 py-2 text-[14px] text-warn">לא מתבצעת כאן קריאה לבינה מלאכותית. אל תסמכו גם על תוצר אמיתי בלי בדיקה.</p>
        </div>
        <ViewRender view={step.view} />
      </div>
    )
  return (
    <div className="grid items-center gap-8 rounded-[28px] bg-paper-2 p-6 md:grid-cols-[auto_1fr] md:p-10">
      <Mascot mood="cheer" size={120} className="mx-auto" />
      <div>
        <Tag tone="ok">
          <Check size={13} aria-hidden="true" /> ההדגמה הושלמה · ‎+30
        </Tag>
        <h2 className="display mt-3 text-[32px] md:text-[42px]">{step.title}</h2>
        <p className="mt-3 flex gap-2 text-[17.5px] leading-relaxed">
          <Lightbulb size={20} className="mt-1 shrink-0 text-copper" aria-hidden="true" /> {step.lesson}
        </p>
        <p className="mt-3 flex gap-2 text-[16px] leading-relaxed text-ink-2">
          <Briefcase size={19} className="mt-1 shrink-0" aria-hidden="true" /> {step.keep}
        </p>
        <div className="mt-5">
          <div className="text-[13px] font-semibold text-muted">צעד המשך, לבחירתכם</div>
          <ul className="mt-2 grid gap-2 md:grid-cols-3">
            {step.next.map((n) => (
              <li key={n} className="rounded-2xl bg-white p-3 text-[14.5px] leading-snug">
                {n}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-4 text-[12.5px] text-muted">השלמת הדגמה היא למידה. היא לא מעידה על ביצוע בפועל או על חיסכון בזמן.</p>
      </div>
    </div>
  )
}

function Choice({ step, onSolved, onMistake }: { step: Extract<DemoStep, { kind: 'choice' }>; onSolved: () => void; onMistake: () => void }) {
  const [picked, setPicked] = useState<number | null>(null)
  const [tried, setTried] = useState<number[]>([])
  return (
    <div className="grid gap-6 md:grid-cols-[1fr_260px]">
      <div>
        <h2 className="display text-[30px] md:text-[38px]">{step.title}</h2>
        <p className="mt-2 text-[17px] text-ink-2">{step.prompt}</p>
        <div className="mt-5 grid gap-3" role="radiogroup" aria-label={step.prompt}>
          {step.options.map((o, k) => {
            const isPicked = picked === k
            const wasTried = tried.includes(k)
            const state = wasTried ? (o.ok ? 'ok' : 'bad') : null
            return (
              <div key={k}>
                <button
                  type="button"
                  role="radio"
                  aria-checked={isPicked}
                  onClick={() => {
                    setPicked(k)
                    if (!tried.includes(k)) {
                      setTried((t) => [...t, k])
                      if (o.ok) onSolved()
                      else onMistake()
                    }
                  }}
                  className={`lift flex w-full items-start gap-3 rounded-[18px] border p-4 text-right text-[16px] ${state === 'ok' ? 'border-ok bg-ok-soft' : state === 'bad' ? 'border-[#f0b3c0] bg-bad-soft' : 'border-line bg-white'}`}
                >
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border ${state === 'ok' ? 'border-ok bg-ok text-white' : state === 'bad' ? 'border-bad bg-bad text-white' : 'border-line'}`} aria-hidden="true">
                    {state === 'ok' ? <Check size={14} /> : state === 'bad' ? <X size={14} /> : null}
                  </span>
                  {o.text}
                </button>
                <AnimatePresence>
                  {wasTried && (
                    <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className={`px-4 pt-2 text-[14.5px] ${o.ok ? 'text-ok' : 'text-bad'}`} role="status">
                      {o.why}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
      <aside className="hidden items-end md:flex" aria-hidden="true">
        <div className="flex flex-col items-center gap-2">
          <Bubble tone={picked === null ? 'plain' : step.options[picked].ok ? 'ok' : 'bad'}>{picked === null ? 'אין כאן מלכודת. יש תשובה שעובדת טוב יותר.' : step.options[picked].ok ? 'בדיוק.' : 'כמעט. נסו עוד אחת.'}</Bubble>
          <Mascot mood={picked !== null && step.options[picked].ok ? 'cheer' : 'think'} size={100} />
        </div>
      </aside>
    </div>
  )
}

function Spot({ step, onSolved, onMistake, solved }: { step: Extract<DemoStep, { kind: 'spot' }>; onSolved: () => void; onMistake: () => void; solved: boolean }) {
  const [clicked, setClicked] = useState<number[]>([])
  const flawedCount = step.items.filter((x) => x.flawed).length
  const found = clicked.filter((k) => step.items[k].flawed).length
  useEffect(() => {
    if (found === flawedCount && !solved) onSolved()
  }, [found]) // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="display flex items-center gap-3 text-[30px] md:text-[38px]">
            <Target className="text-copper" size={30} aria-hidden="true" /> {step.title}
          </h2>
          <p className="mt-2 text-[17px] text-ink-2">{step.prompt}</p>
        </div>
        <Tag tone={found === flawedCount ? 'ok' : 'plain'}>
          נמצאו <span className="num">{found}</span> מתוך <span className="num">{flawedCount}</span>
        </Tag>
      </div>
      <ul className="mt-5 grid gap-3">
        {step.items.map((it, k) => {
          const on = clicked.includes(k)
          return (
            <li key={k}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => {
                  if (on) return
                  setClicked((c) => [...c, k])
                  if (!it.flawed) onMistake()
                }}
                className={`lift w-full rounded-[18px] border p-4 text-right ${on ? (it.flawed ? 'border-ok bg-ok-soft' : 'border-line bg-paper-2') : 'border-line bg-white'}`}
              >
                <span className="flex items-start gap-3 text-[16px]">
                  <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border ${on ? (it.flawed ? 'border-ok bg-ok text-white' : 'border-muted text-muted') : 'border-line'}`} aria-hidden="true">
                    {on ? it.flawed ? <Target size={13} /> : <Check size={13} /> : null}
                  </span>
                  {it.text}
                </span>
                {on && <span className={`mt-2 block pr-9 text-[14.5px] ${it.flawed ? 'text-ok' : 'text-ink-2'}`}>{it.flawed ? it.why : `זה בסדר: ${it.why}`}</span>}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function Formula({ step, onSolved }: { step: Extract<DemoStep, { kind: 'formula' }>; onSolved: () => void }) {
  const [sel, setSel] = useState<number | null>(null)
  const f = sel !== null ? step.formulas[sel] : null
  return (
    <div>
      <h2 className="display text-[30px] md:text-[38px]">{step.title}</h2>
      <p className="mt-2 text-[17px] text-ink-2">{step.prompt}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {step.formulas.map((fx, k) => (
          <button
            key={k}
            type="button"
            aria-pressed={sel === k}
            onClick={() => {
              setSel(k)
              if (fx.ok) onSolved()
            }}
            className={`pill mono border px-4 py-2 text-[15px] ${sel === k ? 'border-ink bg-ink text-paper' : 'border-line bg-white hover:border-ink'}`}
          >
            <span className="ltr">{fx.code}</span>
          </button>
        ))}
      </div>
      <div className="mt-5">
        <AppFrame app="excel" title="בקשות_דמה.xlsx">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[420px] text-[14.5px]">
              <caption className="visually-hidden">תוצאות הנוסחה על שלושה מקרים</caption>
              <thead>
                <tr className="text-right text-[13px] text-ink-2">
                  {step.columns.map((c) => (
                    <th key={c} className="border-b-2 border-ink/80 px-3 py-2 font-semibold">
                      {c}
                    </th>
                  ))}
                  <th className="border-b-2 border-ink/80 px-3 py-2 font-semibold">ימי טיפול</th>
                </tr>
              </thead>
              <tbody>
                {step.cases.map((c, k) => {
                  const res = f?.results[k]
                  const badCell = f && !f.ok && k === 1
                  return (
                    <tr key={k} className="border-b border-line">
                      <td className="px-3 py-2.5 font-semibold">{c.label}</td>
                      {c.values.map((v, j) => (
                        <td key={j} className="num px-3 py-2.5">
                          {v || <span className="text-muted">ריק</span>}
                        </td>
                      ))}
                      <td className={`num px-3 py-2.5 ${badCell ? 'bg-bad-soft font-bold text-bad' : res ? 'bg-ok-soft/60' : ''}`}>{res ?? '—'}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </AppFrame>
      </div>
      <AnimatePresence mode="wait">
        {f && (
          <motion.p key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`mt-4 rounded-2xl px-4 py-3 text-[15.5px] ${f.ok ? 'bg-ok-soft text-[#0b4d37]' : 'bg-bad-soft text-[#7a1530]'}`} role="status">
            {f.verdict}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}
