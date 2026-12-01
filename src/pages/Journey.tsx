import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Award, Download, RotateCcw, Lock, Bookmark, Sparkles } from 'lucide-react'
import { Btn, DomainBadge, Meter, Tag } from '../components/ui'
import { Mascot } from '../components/Mascot'
import { DOMAINS, DOMAIN_ORDER } from '../content/meta'
import { USE_CASES, UC } from '../content/usecases'
import { DEMOS } from '../content/demos'
import { BADGES, LEVELS, exportJson, levelOf, reset, useStore } from '../lib/store'
import type { Domain } from '../content/types'

const BASE = import.meta.env.BASE_URL

/** Station hotspots on the illustrated map (percent of the image box). */
const SPOTS: Record<Domain, { x: number; y: number }> = {
  understand: { x: 24, y: 81 },
  write: { x: 76, y: 74 },
  meet: { x: 24, y: 55 },
  share: { x: 76, y: 44 },
  data: { x: 26, y: 26 },
  automate: { x: 77, y: 17 },
}

export function Journey() {
  const s = useStore((x) => x)
  const lv = levelOf(s.xp)
  const [confirm, setConfirm] = useState(false)
  const progress = (d: Domain) => {
    const cards = USE_CASES.filter((u) => u.domain === d)
    const seen = cards.filter((u) => s.seenCards.includes(u.id)).length
    const demos = DEMOS.filter((x) => UC[x.useCases[0]].domain === d)
    const demosDone = demos.filter((x) => s.demosDone.includes(x.id)).length
    const total = cards.length + demos.length * 2
    return { seen, cards: cards.length, demos: demos.length, demosDone, value: (seen + demosDone * 2) / total }
  }
  const download = () => {
    const blob = new Blob([exportJson()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = 'navigator-progress.json'
    a.click()
  }
  return (
    <div className="mx-auto max-w-[1240px] px-5 pb-10 pt-8 md:px-8 md:pt-12">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,520px)_1fr]">
        <div className="relative overflow-hidden rounded-[32px] border border-line bg-white">
          <img src={`${BASE}media/map.webp`} alt="מפת המסע: שש תחנות לאורך דרך מתפתלת" className="block w-full" />
          {DOMAIN_ORDER.map((d) => {
            const p = progress(d)
            const done = p.value >= 1
            return (
              <Link
                key={d}
                to={`/catalog?d=${d}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${SPOTS[d].x}%`, top: `${SPOTS[d].y}%` }}
                aria-label={`${DOMAINS[d].label}: ${p.seen} מתוך ${p.cards} כרטיסים, ${p.demosDone} מתוך ${p.demos} הדגמות`}
              >
                <motion.span whileHover={{ scale: 1.08 }} className="flex items-center gap-2 rounded-full border border-ink/10 bg-white/95 py-1 pl-3 pr-1 shadow-lg">
                  <span className="relative">
                    <svg width="38" height="38" viewBox="0 0 38 38" className="-rotate-90" aria-hidden="true">
                      <circle cx="19" cy="19" r="16" fill="none" stroke="#e4ddcc" strokeWidth="4" />
                      <circle cx="19" cy="19" r="16" fill="none" stroke={done ? '#0f7a56' : '#2b3cff'} strokeWidth="4" strokeDasharray={`${p.value * 100.5} 100.5`} strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 grid place-items-center">
                      <DomainBadge domain={d} size={24} />
                    </span>
                  </span>
                  <span className="whitespace-nowrap text-[13px] font-bold">{DOMAINS[d].label}</span>
                </motion.span>
              </Link>
            )
          })}
        </div>

        <div>
          <div className="flex items-start gap-4">
            <Mascot mood={s.xp > 0 ? 'cheer' : 'idle'} size={96} />
            <div className="flex-1">
              <h1 className="display text-[40px] md:text-[54px]">המסע שלי</h1>
              <p className="mt-1 text-ink-2">ההתקדמות נשמרת בדפדפן הזה בלבד. זו למידה, לא הסמכה.</p>
            </div>
          </div>
          <div className="card mt-6 p-6">
            <div className="flex items-baseline justify-between">
              <div>
                <div className="text-[13px] text-muted">רמה</div>
                <div className="display text-[32px]">{lv.name}</div>
              </div>
              <div className="text-left">
                <div className="num text-[40px] leading-none">{s.xp}</div>
                <div className="text-[13px] text-muted">נקודות</div>
              </div>
            </div>
            <div className="mt-4">
              <Meter value={lv.progress} label="התקדמות לרמה הבאה" color="#c5773f" />
            </div>
            <div className="mt-2 flex justify-between text-[13px] text-muted">
              <span>{lv.next ? `עוד ${lv.toNext} נקודות לרמת ${lv.next}` : 'הגעתם לרמה הגבוהה'}</span>
              <span className="flex gap-1">
                {LEVELS.map((l, i) => (
                  <i key={l.name} className={`h-1.5 w-5 rounded-full ${i <= lv.index ? 'bg-copper' : 'bg-paper-3'}`} />
                ))}
              </span>
            </div>
            <ul className="mt-5 grid grid-cols-3 gap-3 text-center">
              <li className="rounded-2xl bg-paper p-3">
                <div className="num text-2xl">{s.demosDone.length}/8</div>
                <div className="text-[12.5px] text-muted">הדגמות</div>
              </li>
              <li className="rounded-2xl bg-paper p-3">
                <div className="num text-2xl">{s.seenCards.length}/36</div>
                <div className="text-[12.5px] text-muted">כרטיסים</div>
              </li>
              <li className="rounded-2xl bg-paper p-3">
                <div className="num text-2xl">{s.mistakesFound}</div>
                <div className="text-[12.5px] text-muted">טעויות שנמצאו</div>
              </li>
            </ul>
            <p className="mt-4 text-[12.5px] text-muted">איך צוברים: כרטיס ‎+5, סרטון ‎+15, שאלון ‎+20, כרטיס יישום ‎+25, הדגמה ‎+30.</p>
          </div>

          <h2 className="display mt-8 text-[28px]">תגים</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {BADGES.map((b) => {
              const got = b.earned(s)
              return (
                <li key={b.id} className={`rounded-[22px] border p-4 text-center ${got ? 'border-copper/40 bg-[#fbf1e7]' : 'border-line bg-white'}`}>
                  <span className={`relative mx-auto grid h-14 w-14 place-items-center overflow-hidden rounded-full ${got ? 'bg-copper text-white' : 'bg-paper-2 text-muted'}`}>
                    {got ? <Award aria-hidden="true" /> : <Lock size={20} aria-hidden="true" />}
                    {got && <span className="shine absolute inset-0" aria-hidden="true" />}
                  </span>
                  <div className="mt-2 text-[14.5px] font-bold">{b.name}</div>
                  <div className="text-[12.5px] leading-snug text-muted">{got ? 'הושג' : b.how}</div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>

      {s.shortlist.length > 0 && (
        <section className="mt-10">
          <h2 className="display flex items-center gap-2 text-[28px]">
            <Bookmark className="text-volt" aria-hidden="true" /> הרשימה שלי
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {s.shortlist.map((id) => (
              <li key={id}>
                <Link to={`/catalog/${id}`} className="pill border border-line bg-white px-4 py-2 hover:border-ink">
                  <span className="num text-muted">{id}</span> {UC[id].title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="mt-10 flex flex-wrap items-center gap-3 rounded-[24px] bg-paper-2 p-5">
        <Sparkles size={18} className="text-copper" aria-hidden="true" />
        <span className="flex-1 text-[14.5px] text-ink-2">האפליקציה לא סופרת עובדים ולא שולחת נתונים. אפשר לייצא את ההתקדמות כקובץ, או לאפס אותה.</span>
        <Btn variant="light" size="sm" onClick={download}>
          <Download size={15} aria-hidden="true" /> ייצוא
        </Btn>
        {confirm ? (
          <>
            <Tag tone="bad">למחוק את כל ההתקדמות?</Tag>
            <Btn
              size="sm"
              onClick={() => {
                reset()
                setConfirm(false)
              }}
            >
              כן, לאפס
            </Btn>
            <Btn size="sm" variant="ghost" onClick={() => setConfirm(false)}>
              ביטול
            </Btn>
          </>
        ) : (
          <Btn variant="ghost" size="sm" onClick={() => setConfirm(true)}>
            <RotateCcw size={15} aria-hidden="true" /> איפוס
          </Btn>
        )}
      </section>
    </div>
  )
}
