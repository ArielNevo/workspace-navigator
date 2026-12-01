import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Check, TriangleAlert, Layers, Scale } from 'lucide-react'
import { Section, Tag } from './ui'
import { AI_LAYERS, CHALLENGES, FORUMS, KPIS, PHASES, PRINCIPLES, VALUE_TYPES } from '../content/rollout'
import { MEASURE_LAYERS } from '../content/admin'

export function Rollout() {
  const [p, setP] = useState(0)
  const ph = PHASES[p]
  const rows: [string, keyof typeof ph][] = [
    ['מה מקבל העובד', 'gets'],
    ['למי', 'who'],
    ['היתרון', 'gain'],
    ['הסיכון', 'risk'],
    ['מדד הצלחה', 'metric'],
    ['העלות העיקרית', 'cost'],
  ]
  return (
    <Section id="playbook" title="שלושה שלבי פריסה, יחידה אחרי יחידה" lead="השלבים לא חייבים לעבור על כל הארגון בבת אחת. יחידה שסיימה שלב מתקדמת, בזמן שיחידה אחרת רק מתחילה. ומתחילים בפיילוט.">
      <div className="flex flex-col gap-3 md:flex-row" role="tablist" aria-label="שלבי הפריסה">
        {PHASES.map((x, i) => (
          <button key={x.n} type="button" role="tab" aria-selected={p === i} onClick={() => setP(i)} className={`lift relative flex flex-1 items-center gap-3 rounded-[22px] border p-4 text-right ${p === i ? 'border-ink bg-ink text-paper' : 'border-line bg-white'}`}>
            <span className="num grid h-11 w-11 shrink-0 place-items-center rounded-full text-lg text-white" style={{ background: x.color }}>
              {x.n}
            </span>
            <span>
              <span className="block text-[17px] font-bold">{x.name}</span>
              <span className={`ltr block text-[12.5px] ${p === i ? 'text-paper/70' : 'text-muted'}`}>{x.en}</span>
            </span>
            {i < 2 && <ArrowLeft size={18} className="absolute -left-3 top-1/2 hidden -translate-y-1/2 text-muted md:block" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <motion.div key={p} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mt-4 overflow-hidden rounded-[26px] border border-line bg-white" role="tabpanel">
        <div className="h-2" style={{ background: ph.color }} aria-hidden="true" />
        <dl className="grid md:grid-cols-2">
          {rows.map(([label, k]) => (
            <div key={k} className={`border-b border-line p-5 md:odd:border-l ${k === 'risk' ? 'bg-warn-soft/40' : ''}`}>
              <dt className="text-[13px] font-semibold text-muted">{label}</dt>
              <dd className="mt-1 text-[15.5px] leading-relaxed">{ph[k] as string}</dd>
            </div>
          ))}
        </dl>
      </motion.div>
      <ul className="mt-6 grid gap-3 md:grid-cols-4">
        {PRINCIPLES.map((x) => (
          <li key={x.t} className="rounded-[22px] bg-paper-2 p-5">
            <div className="text-[16.5px] font-bold">{x.t}</div>
            <p className="mt-1 text-[14.5px] leading-relaxed text-ink-2">{x.d}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function Challenges() {
  return (
    <Section id="challenges" title="איפה זה קשה, ומה עונים" lead="רוב האתגרים לא טכניים. הרגלים של שנים, חשש ממשרות ותשלום כפול יכולים לעצור הטמעה גם כשהכלי עובד היטב.">
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {CHALLENGES.map((c) => (
          <li key={c.who} className="card flex flex-col p-5">
            <div className="text-[18px] font-bold">{c.who}</div>
            <p className="mt-2 flex gap-2 text-[14.5px] leading-relaxed text-ink-2">
              <TriangleAlert size={16} className="mt-1 shrink-0 text-warn" aria-hidden="true" /> {c.what}
            </p>
            <p className="mt-3 flex gap-2 rounded-2xl bg-ok-soft p-3 text-[14.5px] leading-relaxed text-[#0b4d37]">
              <Check size={16} className="mt-1 shrink-0" aria-hidden="true" /> {c.answer}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

export function AiLayers() {
  return (
    <Section id="layers" title="ארבע שכבות של בינה מלאכותית" lead="הרישיון הוא נקודת הכניסה. כל שכבה נשענת על זו שמתחתיה, והערך של העוזר גדל ככל שיותר מחומר העבודה נמצא בסביבה.">
      <div className="grid gap-5 lg:grid-cols-[1fr_1fr]">
        <ol className="flex flex-col-reverse gap-2">
          {AI_LAYERS.map((l, i) => (
            <li key={l.n} className="rounded-[20px] p-4 text-paper" style={{ background: ['#2b3cff', '#1d2fc9', '#006862', '#004743'][i], marginInline: `${(3 - i) * 4}%` }}>
              <div className="flex items-baseline gap-3">
                <span className="num text-[13px] text-paper/90">שכבה {l.n}</span>
                <span className="text-[17px] font-bold">{l.t}</span>
              </div>
              <div className="mt-1 text-[14px] text-paper/85">{l.d}</div>
            </li>
          ))}
        </ol>
        <ul className="grid content-start gap-2">
          {AI_LAYERS.map((l) => (
            <li key={l.n} className="flex gap-3 rounded-2xl bg-white p-4 text-[14.5px]">
              <Layers size={18} className="mt-0.5 shrink-0 text-volt" aria-hidden="true" />
              <span>
                <b>שכבה {l.n}:</b> {l.note}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}

export function Governance() {
  return (
    <Section id="governance" title="ממשל ומדידה" lead="שלושה פורומים בשלושה קצבים. כל פורום מקבל נתונים מזה שמתחתיו, ומעביר למעלה רק מה שדורש הכרעה.">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.3fr]">
        <ol className="grid gap-3">
          {FORUMS.map((f, i) => (
            <li key={f.cadence} className="flex gap-4 rounded-[22px] bg-ink p-5 text-paper" style={{ opacity: 1 - i * 0.08 }}>
              <span className="w-16 shrink-0 text-[15px] font-bold text-mint">{f.cadence}</span>
              <span>
                <b>{f.who}</b>
                <span className="block text-[14.5px] text-paper/80">{f.what}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="overflow-x-auto rounded-[24px] border border-line bg-white">
          <table className="w-full min-w-[520px] text-[14.5px]">
            <caption className="p-4 text-right text-[16px] font-bold">מדדים שמגיעים לוועדת ההיגוי</caption>
            <thead>
              <tr className="bg-paper-2 text-right text-[13px] text-muted">
                <th className="p-3 font-semibold">מדד</th>
                <th className="p-3 font-semibold">מה נמדד</th>
                <th className="p-3 font-semibold">מקור</th>
              </tr>
            </thead>
            <tbody>
              {KPIS.map((k) => (
                <tr key={k.t} className="border-t border-line">
                  <th scope="row" className="p-3 text-right font-bold">
                    {k.t}
                  </th>
                  <td className="p-3">{k.d}</td>
                  <td className="p-3 text-muted">{k.src}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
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
      <p className="mt-3 text-[13.5px] text-muted">מדידה ברמת צוות, לא ברמת עובד. כך גם מוסכם מראש עם נציגות העובדים.</p>
    </Section>
  )
}

/** Break-even: minutes a day = annual cost per employee ÷ 550 (₪150 an hour, 220 working days). */
export function Roi() {
  const [cost, setCost] = useState(2000)
  const [hour, setHour] = useState(150)
  const [minutes, setMinutes] = useState(15)
  const [adopt, setAdopt] = useState(55)
  const breakEven = cost / ((hour * 220) / 60)
  const hours = Math.round((1000 * (adopt / 100) * minutes * 220) / 60)
  const fte = Math.round(hours / 1800)
  const S = ({ label, v, set, min, max, step, unit }: { label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; unit: string }) => (
    <label className="grid gap-1.5">
      <span className="flex items-baseline justify-between text-[14px]">
        <span className="font-semibold">{label}</span>
        <span className="num text-lg">
          {v.toLocaleString('he-IL')} <span className="text-[12.5px] text-muted">{unit}</span>
        </span>
      </span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="accent-[#2b3cff]" />
    </label>
  )
  return (
    <Section id="benefit" title="כמה זמן צריך לחסוך כדי שזה ישתלם" lead="במקום להניח מראש כמה זמן נחסך, שואלים כמה צריך לחסוך כדי שהעלות תחזיר את עצמה. העלות כוללת רישוי נוסף, הטמעה והסבה, מחולקים במספר העובדים.">
      <div className="grid gap-5 lg:grid-cols-2">
        <div className="grid gap-5 rounded-[28px] bg-paper-2 p-6">
          <div className="flex items-center gap-2 text-[17px] font-bold">
            <Scale size={18} className="text-copper" aria-hidden="true" /> נקודת האיזון
          </div>
          <S label="עלות שנתית כוללת לעובד" v={cost} set={setCost} min={500} max={6000} step={100} unit="₪" />
          <S label="ערך שעת עבודה" v={hour} set={setHour} min={80} max={300} step={10} unit="₪" />
          <div className="rounded-[22px] bg-white p-5 text-center">
            <div className="num text-[56px] leading-none" aria-live="polite">
              {breakEven.toFixed(1)}
            </div>
            <div className="mt-1 text-ink-2">דקות ביום לעובד, כדי לאזן</div>
            <div className="mt-2 text-[12.5px] text-muted">
              לפי 220 ימי עבודה בשנה. עם ‎₪150 לשעה: דקות ביום = עלות שנתית ÷ 550
            </div>
          </div>
        </div>
        <div className="grid gap-5 rounded-[28px] bg-white p-6 ring-1 ring-line">
          <div className="text-[17px] font-bold">היקף הקיבולת, לכל 1,000 בעלי רישיון</div>
          <S label="דקות שנחסכות ביום לעובד פעיל" v={minutes} set={setMinutes} min={0} max={60} step={1} unit="דקות" />
          <S label="אימוץ: שיעור בעלי רישיון פעילים" v={adopt} set={setAdopt} min={10} max={100} step={5} unit="%" />
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="rounded-[20px] bg-paper p-4">
              <div className="num text-[34px]">{hours.toLocaleString('he-IL')}</div>
              <div className="text-[13px] text-muted">שעות בשנה</div>
            </div>
            <div className="rounded-[20px] bg-paper p-4">
              <div className="num text-[34px]">{fte}</div>
              <div className="text-[13px] text-muted">שקול משרות (1,800 שעות)</div>
            </div>
          </div>
          <p className="text-[13px] text-muted">טווח ולא תחזית. זמן שמתפנה הוא קיבולת שמופנית לעבודה מהותית, לא חיסכון בשכר. השאלה המרכזית היא שיעור האימוץ ועלות ההטמעה, לא מחיר הרישיון.</p>
        </div>
      </div>
      <ul className="mt-5 grid gap-3 md:grid-cols-3">
        {VALUE_TYPES.map((v) => (
          <li key={v.t} className="card p-5">
            <Tag tone="copper">{v.t}</Tag>
            <p className="mt-3 text-[14.5px]">
              <b>מתי:</b> {v.when}
            </p>
            <p className="mt-1 text-[14.5px] text-ink-2">
              <b className="text-ink">איך נמדד:</b> {v.how}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-3 text-[13.5px] text-muted">שלושת סוגי התועלת לא מתחברים לסכום אחד. שלב 1 הוא השקעה נטו, שלב 2 מביא את עיקר הזמן, ושלב 3 את עיקר החיסכון ברישוי.</p>
    </Section>
  )
}
