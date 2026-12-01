import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { Check, X, RotateCcw, ShieldAlert } from 'lucide-react'
import { ITEMS, LIGHTS, TRAFFIC_NOTE, type Light } from '../content/traffic'
import { award, get, set } from '../lib/store'
import { Btn, Tag } from './ui'
import { Mascot } from './Mascot'

const ORDER: Light[] = ['green', 'yellow', 'red']

/** Sorting game: which light does each item get? Teaches the habit of asking before uploading. */
export function TrafficGame() {
  const [i, setI] = useState(0)
  const [picks, setPicks] = useState<Record<string, Light>>({})
  const item = ITEMS[i]
  const picked = item ? picks[item.id] : undefined
  const done = i >= ITEMS.length
  const score = ITEMS.filter((x) => picks[x.id] === x.answer).length

  const choose = (l: Light) => {
    if (picked) return
    setPicks({ ...picks, [item.id]: l })
  }
  const next = () => {
    if (i + 1 >= ITEMS.length) {
      const final = ITEMS.filter((x) => picks[x.id] === x.answer).length
      if (final > get().trafficBest) {
        if (get().trafficBest === 0) award(20, 'רמזור המידע')
        set({ trafficBest: final })
      }
      if (final >= 8 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) confetti({ particleCount: 80, spread: 70, origin: { y: 0.5 }, colors: ['#0f9d6e', '#c97a06', '#d63a5a'] })
    }
    setI(i + 1)
  }
  const reset = () => {
    setI(0)
    setPicks({})
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
      <aside className="grid content-start gap-3">
        {ORDER.map((l) => (
          <div key={l} className="flex gap-3 rounded-[20px] p-4" style={{ background: LIGHTS[l].soft }}>
            <span className="mt-0.5 h-6 w-6 shrink-0 rounded-full shadow-inner" style={{ background: LIGHTS[l].color }} aria-hidden="true" />
            <div>
              <div className="font-bold" style={{ color: LIGHTS[l].ink }}>
                {LIGHTS[l].name}
              </div>
              <div className="text-[14px] leading-snug" style={{ color: LIGHTS[l].ink }}>
                {LIGHTS[l].rule}
              </div>
            </div>
          </div>
        ))}
        <p className="flex gap-2 text-[13px] leading-relaxed text-muted">
          <ShieldAlert size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> {TRAFFIC_NOTE}
        </p>
      </aside>

      <div className="card overflow-hidden">
        {!done ? (
          <div className="p-5 md:p-8">
            <div className="flex items-center justify-between text-sm text-muted">
              <span>
                פריט <span className="num">{i + 1}</span> מתוך <span className="num">{ITEMS.length}</span>
              </span>
              <span className="flex gap-1" aria-hidden="true">
                {ITEMS.map((x, k) => (
                  <i key={x.id} className="h-2 w-5 rounded-full" style={{ background: picks[x.id] ? (picks[x.id] === x.answer ? '#0f9d6e' : '#d63a5a') : k === i ? '#14161a' : '#e4ddcc' }} />
                ))}
              </span>
            </div>
            <AnimatePresence mode="wait">
              <motion.div key={item.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} transition={{ duration: 0.2 }}>
                <p className="display mt-6 text-[28px] leading-snug md:text-[34px]">{item.text}</p>
                <p className="mt-2 text-ink-2">איזה צבע זה מקבל?</p>
                <div className="mt-6 grid grid-cols-3 gap-3" role="radiogroup" aria-label="בחירת צבע">
                  {ORDER.map((l) => {
                    const on = picked === l
                    const right = picked && l === item.answer
                    return (
                      <button
                        key={l}
                        type="button"
                        role="radio"
                        aria-checked={on}
                        onClick={() => choose(l)}
                        disabled={!!picked}
                        className={`lift flex flex-col items-center gap-2 rounded-[22px] border-2 p-4 text-[17px] font-bold ${on || right ? '' : 'border-line bg-white'}`}
                        style={on || right ? { borderColor: LIGHTS[l].color, background: LIGHTS[l].soft, color: LIGHTS[l].ink } : undefined}
                      >
                        <span className="grid h-12 w-12 place-items-center rounded-full text-white" style={{ background: LIGHTS[l].color, boxShadow: on ? `0 0 24px ${LIGHTS[l].color}` : 'none' }} aria-hidden="true">
                          {picked && right && <Check size={22} />}
                          {picked && on && !right && <X size={22} />}
                        </span>
                        {LIGHTS[l].name}
                      </button>
                    )
                  })}
                </div>
                <AnimatePresence>
                  {picked && (
                    <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4" style={{ background: LIGHTS[item.answer].soft, color: LIGHTS[item.answer].ink }} role="status">
                      <p className="flex-1 text-[15.5px] leading-relaxed">
                        <b>{picked === item.answer ? 'נכון. ' : `זה ${LIGHTS[item.answer].name}. `}</b>
                        {item.why}
                      </p>
                      <Btn onClick={next}>{i + 1 < ITEMS.length ? 'הבא' : 'לתוצאה'}</Btn>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <div className="grid items-center gap-6 p-6 md:grid-cols-[auto_1fr] md:p-8">
            <Mascot mood={score >= 8 ? 'cheer' : 'think'} size={110} className="mx-auto" />
            <div>
              <Tag tone={score >= 8 ? 'ok' : 'warn'}>
                <span className="num">{score}</span> מתוך <span className="num">{ITEMS.length}</span>
              </Tag>
              <h3 className="display mt-3 text-[30px]">{score >= 8 ? 'שומרי סף' : 'עוד סבב אחד'}</h3>
              <p className="mt-2 text-ink-2">{score >= 8 ? 'ההרגל הנכון: עוצרים לשנייה לפני שמעלים, ושואלים איזה צבע זה.' : 'רוב הטעויות קורות בצהוב. כשיש ספק, מתייחסים כאל הצבע המחמיר.'}</p>
              <ul className="mt-4 grid gap-1.5 text-[14px]">
                {ITEMS.filter((x) => picks[x.id] !== x.answer).map((x) => (
                  <li key={x.id} className="flex gap-2">
                    <span className="mt-1.5 h-3 w-3 shrink-0 rounded-full" style={{ background: LIGHTS[x.answer].color }} aria-hidden="true" />
                    {x.text}: {LIGHTS[x.answer].name}
                  </li>
                ))}
              </ul>
              <Btn variant="light" onClick={reset} className="mt-5">
                <RotateCcw size={16} aria-hidden="true" /> שוב
              </Btn>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
