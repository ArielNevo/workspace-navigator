import { interpolate, useCurrentFrame } from 'remotion'
import { C, SANS } from './theme'
import { Card, Ico, Pop, Rise, Serif, Tag, useIn, useLin } from './kit'

const T = { fontFamily: SANS }
const Line = ({ w, c = C.paper3, h = 12 }: { w: string; c?: string; h?: number }) => <div style={{ width: w, height: h, borderRadius: 8, background: c }} />

/* ───────────── V1: three tracks ───────────── */

export function ThreeCards() {
  const items = [
    { n: 1, t: 'תוספת', d: 'Office נשאר', c: C.volt },
    { n: 2, t: 'שילוב', d: 'שתי סביבות', c: C.teal },
    { n: 3, t: 'חלופה', d: 'תהליך אחד', c: C.copper },
  ]
  return (
    <div style={{ display: 'flex', gap: 26 }}>
      {items.map((it, i) => (
        <Pop key={it.n} delay={8 + i * 12}>
          <Card style={{ width: 190, height: 250, padding: 24, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ width: 64, height: 64, borderRadius: 999, background: it.c, color: '#fff', display: 'grid', placeItems: 'center', ...T, fontSize: 34, fontWeight: 700 }}>{it.n}</div>
            <div>
              <div style={{ ...T, fontSize: 38, fontWeight: 800, color: C.ink }}>{it.t}</div>
              <div style={{ ...T, fontSize: 22, color: C.muted, marginTop: 4 }}>{it.d}</div>
            </div>
          </Card>
        </Pop>
      ))}
    </div>
  )
}

export function AddOffice() {
  const panel = useIn(24)
  const f = useCurrentFrame()
  return (
    <div style={{ position: 'relative', width: 560, height: 400 }}>
      <Card style={{ position: 'absolute', right: 0, top: 0, width: 330, height: 400, padding: 30 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {Ico.doc(44)}
          <span style={{ ...T, fontSize: 24, fontWeight: 700, }}>נוהל · DOCX</span>
        </div>
        <div style={{ display: 'grid', gap: 14, marginTop: 28 }}>
          {['92%', '78%', '88%', '64%', '84%', '70%', '90%'].map((w, i) => (
            <Line key={i} w={w} c={i === 3 ? C.sky : C.paper3} />
          ))}
        </div>
        <Tag bg={C.voltSoft} color={C.volt} style={{ position: 'absolute', bottom: 24, right: 24, fontSize: 20 }}>
          Word נשאר הקובע
        </Tag>
      </Card>
      <div style={{ position: 'absolute', left: 0, top: 50, opacity: panel, transform: `translateX(${(1 - panel) * -60}px)` }}>
        <Card style={{ width: 260, padding: 22, background: '#fbfbff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ transform: `rotate(${f * 1.2}deg)` }}>{Ico.spark(30)}</div>
            <span style={{ ...T, fontSize: 22, fontWeight: 700 }}>עוזר AI</span>
          </div>
          {['להבין', 'לנסח', 'לבדוק'].map((t, i) => (
            <Rise key={t} delay={40 + i * 10} dist={12}>
              <div style={{ marginTop: 14, padding: '10px 14px', borderRadius: 14, background: C.voltSoft, ...T, fontSize: 24, fontWeight: 600, color: C.volt }}>{t}</div>
            </Rise>
          ))}
        </Card>
      </div>
    </div>
  )
}

export function TwoWorlds() {
  const a = useIn(6)
  const b = useIn(14)
  const crown = useIn(40, 10)
  const dash = useLin(20, 70, 0, 1)
  return (
    <div style={{ position: 'relative', width: 600, height: 420 }}>
      <div style={{ position: 'absolute', right: 0, top: 40, width: 300, height: 300, borderRadius: 999, background: C.voltSoft, border: `2px solid ${C.volt}`, opacity: a, transform: `scale(${0.7 + 0.3 * a})`, display: 'grid', placeItems: 'start center', paddingTop: 50, ...T, fontSize: 30, fontWeight: 800, color: C.volt }}>Microsoft</div>
      <div style={{ position: 'absolute', left: 0, top: 40, width: 300, height: 300, borderRadius: 999, background: C.okSoft, border: `2px solid ${C.ok}`, opacity: b, transform: `scale(${0.7 + 0.3 * b})`, display: 'grid', placeItems: 'start center', paddingTop: 50, ...T, fontSize: 30, fontWeight: 800, color: C.ok }}>Google</div>
      <svg width="600" height="420" style={{ position: 'absolute', inset: 0 }}>
        <path d="M200 300 C 260 360, 340 360, 400 300" stroke={C.ink} strokeWidth="3" fill="none" strokeDasharray="10 8" strokeDashoffset={(1 - dash) * 200} opacity={dash} />
      </svg>
      <div style={{ position: 'absolute', left: 250, top: 150, transform: `scale(${crown})` }}>
        <Card style={{ width: 100, height: 120, display: 'grid', placeItems: 'center' }}>{Ico.sheet(64)}</Card>
      </div>
      <div style={{ position: 'absolute', left: 190, top: 290, opacity: crown }}>
        <Tag bg={C.ink} color={C.paper} style={{ fontSize: 22 }}>
          מקור קובע אחד
        </Tag>
      </div>
    </div>
  )
}

export function MergeFiles() {
  const f = useCurrentFrame()
  const m = interpolate(f, [14, 60], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const tbl = useIn(58)
  const pos = [
    [-220, -140],
    [220, -150],
    [-230, 140],
    [230, 130],
  ]
  return (
    <div style={{ position: 'relative', width: 600, height: 440 }}>
      {pos.map(([x, y], i) => (
        <div key={i} style={{ position: 'absolute', left: 260 + x * (1 - m), top: 180 + y * (1 - m), opacity: 1 - m * 0.95, transform: `rotate(${(i % 2 ? 8 : -8) * (1 - m)}deg)` }}>
          <Card style={{ width: 92, height: 92, display: 'grid', placeItems: 'center', borderRadius: 18 }}>{Ico.sheet(54, C.ok)}</Card>
          <div style={{ ...T, fontSize: 16, textAlign: 'center', marginTop: 4, color: C.muted }}>יחידה {['א׳', 'ב׳', 'ג׳', 'ד׳'][i]}</div>
        </div>
      ))}
      <div style={{ position: 'absolute', left: 80, top: 80, opacity: tbl, transform: `scale(${0.8 + 0.2 * tbl})` }}>
        <Card style={{ width: 440, padding: 22 }}>
          <div style={{ ...T, fontSize: 24, fontWeight: 800, marginBottom: 12 }}>טבלת סטטוס אחת</div>
          {['יחידה א׳', 'יחידה ב׳', 'יחידה ג׳', 'יחידה ד׳'].map((u, i) => (
            <div key={u} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 4px', borderTop: `1px solid ${C.line}`, ...T, fontSize: 21 }}>
              <span>{u}</span>
              <Tag bg={i === 2 ? C.warnSoft : C.okSoft} color={i === 2 ? C.warn : C.ok} style={{ fontSize: 17, padding: '4px 12px' }}>
                {i === 2 ? 'בסיכון' : 'בביצוע'}
              </Tag>
            </div>
          ))}
        </Card>
      </div>
    </div>
  )
}

export function OneStep() {
  const f = useCurrentFrame()
  return (
    <div style={{ position: 'relative', width: 600, height: 380 }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const p = useIn(6 + i * 6)
        const glow = i === 0 ? 0.5 + 0.5 * Math.sin(f / 6) : 0
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              right: 30 + i * 110,
              top: 250 - i * 45,
              width: 96,
              height: 40,
              borderRadius: 999,
              background: i === 0 ? C.copper : C.paper3,
              opacity: p * (i === 0 ? 1 : 0.6),
              boxShadow: i === 0 ? `0 0 ${20 + glow * 30}px ${C.copper}` : 'none',
              transform: `scale(${0.6 + 0.4 * p})`,
            }}
          />
        )
      })}
      <div style={{ position: 'absolute', right: 10, top: 300 }}>
        <Rise delay={30}>
          <Tag bg={C.copperSoft} color="#94501c" style={{ fontSize: 26 }}>
            צעד ראשון
          </Tag>
        </Rise>
      </div>
      <div style={{ position: 'absolute', left: 0, top: 20 }}>
        <Rise delay={44}>
          <Tag bg={C.paper2} color={C.muted} style={{ fontSize: 22 }}>
            החלפה מלאה: פרויקט נפרד
          </Tag>
        </Rise>
      </div>
    </div>
  )
}

/* ───────────── V2: Notebook ───────────── */

export function PageStack() {
  const f = useCurrentFrame()
  const n = Math.round(interpolate(f, [6, 60], [1, 40], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }))
  const q = useIn(70)
  return (
    <div style={{ position: 'relative', width: 560, height: 420 }}>
      {[...Array(6)].map((_, i) => (
        <div key={i} style={{ position: 'absolute', right: 80 + i * 10, top: 40 + i * 12, transform: `rotate(${(i - 3) * 2.2}deg)` }}>
          <Card style={{ width: 280, height: 340, padding: 26 }}>
            <div style={{ display: 'grid', gap: 12 }}>
              {['90%', '70%', '84%', '60%', '88%', '76%'].map((w, k) => (
                <Line key={k} w={w} />
              ))}
            </div>
          </Card>
        </div>
      ))}
      <div style={{ position: 'absolute', right: 150, top: 260, ...T, fontWeight: 800, fontSize: 92, color: C.ink, fontVariantNumeric: 'tabular-nums' }}>{n}</div>
      <div style={{ position: 'absolute', right: 150, top: 360, ...T, fontSize: 24, color: C.muted }}>עמודים</div>
      <div style={{ position: 'absolute', left: 0, top: 60, opacity: q, transform: `translateY(${(1 - q) * 20}px)` }}>
        <Card style={{ padding: '16px 22px', borderRadius: '24px 24px 24px 6px', background: C.ink }}>
          <span style={{ ...T, fontSize: 28, fontWeight: 700, color: C.paper }}>מה נדרש לעשות?</span>
        </Card>
      </div>
    </div>
  )
}

function NbFrame({ children }: { children: React.ReactNode }) {
  return (
    <Card style={{ width: 640, height: 420, overflow: 'hidden', padding: 0 }}>
      <div style={{ height: 50, background: '#e6f0fb', display: 'flex', alignItems: 'center', gap: 10, padding: '0 20px', borderBottom: `1px solid ${C.line}` }}>
        {[C.bad, '#e8cf8a', '#9fd3a9'].map((c) => (
          <i key={c} style={{ width: 12, height: 12, borderRadius: 99, background: c, opacity: 0.6 }} />
        ))}
        <span style={{ ...T, fontSize: 20, fontWeight: 700, color: C.ink2, marginRight: 10 }}>Gemini Notebook</span>
      </div>
      <div style={{ display: 'flex', height: 370 }}>{children}</div>
    </Card>
  )
}

export function NotebookUpload() {
  const f = useCurrentFrame()
  const q = 'מה נדרש כשמגיעה בקשה, ובאילו תנאים?'
  const typed = q.slice(0, Math.max(0, Math.floor((f - 40) / 1.4)))
  return (
    <NbFrame>
      <div style={{ width: 220, background: C.paper, borderLeft: `1px solid ${C.line}`, padding: 18 }}>
        <div style={{ ...T, fontSize: 18, color: C.muted, marginBottom: 10 }}>מקורות</div>
        {['נוהל · DOCX', 'נספח א · PDF', 'שאלות · PPTX'].map((s, i) => (
          <Rise key={s} delay={8 + i * 9} dist={14}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 10px', borderRadius: 12, background: '#fff', marginBottom: 10, ...T, fontSize: 19 }}>
              {Ico.doc(26)} <span>{s}</span>
            </div>
          </Rise>
        ))}
        <Tag bg={C.okSoft} color={C.ok} style={{ fontSize: 15, padding: '4px 10px' }}>
          מסמכים מאושרים בלבד
        </Tag>
      </div>
      <div style={{ flex: 1, padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div style={{ border: `2px solid ${C.volt}`, borderRadius: 18, padding: '14px 16px', ...T, fontSize: 22, minHeight: 60, color: C.ink }}>
          {typed}
          <span style={{ opacity: Math.floor(f / 8) % 2 ? 1 : 0, color: C.volt }}>|</span>
        </div>
      </div>
    </NbFrame>
  )
}

export function Citations() {
  const rows = [
    { t: 'הגשה בכתב, לפני תום המועד', c: '2.1' },
    { t: 'עד 30 ימים, מעבר לזה באישור', c: '2.4' },
    { t: 'החלטה תוך 10 ימי עבודה', c: '4.3' },
  ]
  const f = useCurrentFrame()
  return (
    <NbFrame>
      <div style={{ flex: 1, padding: 26 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          {Ico.spark(28)}
          <span style={{ ...T, fontSize: 22, fontWeight: 700 }}>התשובה</span>
        </div>
        {rows.map((r, i) => {
          const pulse = Math.max(0, Math.sin((f - 30 - i * 14) / 5))
          return (
            <Rise key={r.c} delay={10 + i * 12} dist={14}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 6px', borderBottom: `1px solid ${C.line}`, ...T, fontSize: 24 }}>
                <span>{r.t}</span>
                <span style={{ background: C.voltSoft, color: C.volt, borderRadius: 999, padding: '4px 14px', fontWeight: 700, fontSize: 20, boxShadow: `0 0 0 ${pulse * 6}px rgba(43,60,255,.18)` }}>סעיף {r.c}</span>
              </div>
            </Rise>
          )
        })}
      </div>
    </NbFrame>
  )
}

export function Exception() {
  const f = useCurrentFrame()
  const magX = interpolate(f, [0, 30], [420, 40], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const strike = useLin(36, 50)
  const fix = useIn(52)
  const rows = ['הגשה בכתב, לפני תום המועד', 'בקשה מאוחרת: אין חריגים', 'החלטה תוך 10 ימי עבודה']
  return (
    <div style={{ position: 'relative', width: 620, height: 400 }}>
      <Card style={{ width: 600, padding: 26 }}>
        {rows.map((r, i) => (
          <div key={r} style={{ position: 'relative', padding: '18px 6px', borderBottom: `1px solid ${C.line}`, ...T, fontSize: 26, background: i === 1 ? `rgba(251,227,232,${strike})` : 'transparent', borderRadius: 10 }}>
            <span style={{ color: i === 1 && strike > 0.5 ? C.bad : C.ink }}>{r}</span>
            {i === 1 && <div style={{ position: 'absolute', right: 6, top: '50%', height: 3, width: `${strike * 330}px`, background: C.bad }} />}
          </div>
        ))}
        <div style={{ marginTop: 18, opacity: fix, transform: `translateY(${(1 - fix) * 14}px)` }}>
          <Tag bg={C.okSoft} color={C.ok} style={{ fontSize: 23 }}>
            {Ico.check(24)} סעיף 3.2: יש חריג לסיבה רפואית
          </Tag>
        </div>
      </Card>
      <div style={{ position: 'absolute', left: magX, top: 60 }}>{Ico.mag(110)}</div>
    </div>
  )
}

export function SourceRules() {
  const a = useIn(6)
  const b = useIn(22)
  return (
    <div style={{ position: 'relative', width: 600, height: 420 }}>
      <div style={{ position: 'absolute', right: 20, top: 10, transform: `scale(${0.85 + 0.15 * a})`, opacity: a }}>
        <Card style={{ width: 320, height: 390, padding: 28 }}>
          {Ico.doc(60)}
          <div style={{ ...T, fontSize: 26, fontWeight: 800, marginTop: 12 }}>המסמך המקורי</div>
          <div style={{ display: 'grid', gap: 12, marginTop: 20 }}>
            {['90%', '76%', '84%', '68%'].map((w, i) => (
              <Line key={i} w={w} />
            ))}
          </div>
          <Tag bg={C.ink} color={C.paper} style={{ position: 'absolute', bottom: 24, right: 24 }}>
            קובע
          </Tag>
        </Card>
      </div>
      <div style={{ position: 'absolute', left: 10, top: 150, opacity: b, transform: `translateX(${(1 - b) * -40}px)` }}>
        <Card style={{ width: 230, padding: 20, background: '#fbfbff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {Ico.spark(26)}
            <span style={{ ...T, fontSize: 21, fontWeight: 700 }}>מחברת</span>
          </div>
          <div style={{ ...T, fontSize: 22, color: C.volt, marginTop: 10, fontWeight: 600 }}>עוזרת להבין</div>
          <div style={{ ...T, fontSize: 22, color: C.muted, marginTop: 4 }}>לא מחליטה</div>
        </Card>
      </div>
    </div>
  )
}

/* ───────────── V3: Meeting ───────────── */

export function AfterMeeting() {
  const a = useIn(4)
  const arrow = useLin(18, 40)
  const b = useIn(36)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 30 }}>
      <div style={{ opacity: a, transform: `scale(${0.8 + 0.2 * a})` }}>
        <Card style={{ width: 210, padding: 22, textAlign: 'center' }}>
          <div style={{ ...T, fontSize: 20, color: C.muted }}>ישיבה</div>
          <div style={{ ...T, fontSize: 54, fontWeight: 800 }}>10:00</div>
          {Ico.people(54)}
        </Card>
      </div>
      <svg width="120" height="40">
        <path d="M110 20 H 10" stroke={C.ink} strokeWidth="4" strokeDasharray="100" strokeDashoffset={100 - arrow * 100} markerEnd="" />
        <path d="M24 8 L8 20 L24 32" stroke={C.ink} strokeWidth="4" fill="none" opacity={arrow} />
      </svg>
      <div style={{ opacity: b, transform: `translateX(${(1 - b) * -30}px)` }}>
        <Card style={{ width: 250, padding: 22 }}>
          <div style={{ ...T, fontSize: 22, fontWeight: 800, marginBottom: 10 }}>מה קורה אחרי</div>
          {['מי', 'מה', 'עד מתי'].map((t, i) => (
            <Rise key={t} delay={46 + i * 8} dist={10}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 0', ...T, fontSize: 24 }}>
                {Ico.check(24)} {t}
              </div>
            </Rise>
          ))}
        </Card>
      </div>
    </div>
  )
}

export function Agenda() {
  const items = [
    ['10:00', 'עדכון קצר'],
    ['10:10', 'תבנית מכתב חדשה'],
    ['10:25', 'דיווח חודשי בטופס?'],
  ]
  return (
    <Card style={{ width: 560, padding: 30 }}>
      <div style={{ ...T, fontSize: 28, fontWeight: 800 }}>סדר יום · 30 דקות</div>
      {items.map(([t, d], i) => (
        <Rise key={t} delay={8 + i * 10} dist={14}>
          <div style={{ display: 'flex', gap: 18, alignItems: 'center', padding: '16px 0', borderTop: `1px solid ${C.line}`, ...T, fontSize: 25 }}>
            <span style={{ color: C.muted, fontVariantNumeric: 'tabular-nums' }}>{t}</span>
            <span style={{ fontWeight: 600 }}>{d}</span>
          </div>
        </Rise>
      ))}
      <Pop delay={46} style={{ marginTop: 10 }}>
        <Tag bg={C.copperSoft} color="#94501c" style={{ fontSize: 23 }}>
          שאלה להכרעה: לעבור לטופס, כן או לא?
        </Tag>
      </Pop>
    </Card>
  )
}

export function Decisions() {
  const rows = [
    ['תבנית מכתב חדשה', 'דנה', '15.12'],
    ['בדיקת נתוני פניות', 'עומר', 'חמישי'],
    ['המלצה על טופס', 'רכזת', '22.12'],
  ]
  return (
    <Card style={{ width: 600, padding: 28 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', ...T, fontSize: 19, color: C.muted, paddingBottom: 10, borderBottom: `2px solid ${C.ink}` }}>
        <span>החלטה</span>
        <span>אחראי</span>
        <span>מועד</span>
      </div>
      {rows.map((r, i) => (
        <div key={r[0]} style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr', alignItems: 'center', padding: '16px 0', borderBottom: `1px solid ${C.line}`, ...T, fontSize: 23 }}>
          <Rise delay={8 + i * 14} dist={10}>
            <span style={{ fontWeight: 600 }}>{r[0]}</span>
          </Rise>
          <Pop delay={14 + i * 14}>
            <Tag bg={C.tealSoft} color={C.teal} style={{ fontSize: 19, padding: '4px 12px' }}>
              {r[1]}
            </Tag>
          </Pop>
          <Pop delay={18 + i * 14}>
            <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 700 }}>{r[2]}</span>
          </Pop>
        </div>
      ))}
    </Card>
  )
}

export function AutoSummary() {
  return (
    <div style={{ display: 'grid', gap: 20, justifyItems: 'center' }}>
      <Pop delay={4}>
        <Card style={{ padding: '22px 30px', display: 'flex', alignItems: 'center', gap: 14 }}>
          {Ico.spark(36)}
          <span style={{ ...T, fontSize: 34, fontWeight: 800 }}>סיכום אוטומטי</span>
        </Card>
      </Pop>
      <div style={{ display: 'flex', gap: 14 }}>
        <Rise delay={30}>
          <Tag bg={C.warnSoft} color={C.warn} style={{ fontSize: 24 }}>
            {Ico.warn(24)} עברית: לא אומת
          </Tag>
        </Rise>
        <Rise delay={44}>
          <Tag bg={C.paper2} color={C.ink2} style={{ fontSize: 24 }}>
            תלוי ב־Drive וב־Docs
          </Tag>
        </Rise>
      </div>
      <Rise delay={70}>
        <Tag bg={C.ink} color={C.paper} style={{ fontSize: 24 }}>
          קודם בודקים, אחר כך סומכים
        </Tag>
      </Rise>
    </div>
  )
}

export function Tomorrow() {
  return (
    <Card style={{ width: 480, padding: 30, background: '#fffdf6', transform: 'rotate(-2deg)' }}>
      <div style={{ ...T, fontSize: 28, fontWeight: 800 }}>מחר בבוקר</div>
      {['סדר יום עם שאלה אחת', 'סיכום ידני קצר', 'טבלת החלטות לאישור'].map((t, i) => (
        <Rise key={t} delay={10 + i * 12} dist={10}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: `1px dashed ${C.line}`, ...T, fontSize: 25 }}>
            {Ico.check(28)} {t}
          </div>
        </Rise>
      ))}
    </Card>
  )
}

/* ───────────── V4: Governance ───────────── */

export function Stamps() {
  const a = useIn(4, 10)
  const b = useIn(26, 10)
  const gap = useLin(40, 70)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <div style={{ transform: `scale(${1.6 - 0.6 * a}) rotate(-6deg)`, opacity: a }}>
        <div style={{ border: `5px solid ${C.ok}`, color: C.ok, borderRadius: 18, padding: '14px 24px', ...T, fontSize: 34, fontWeight: 900, whiteSpace: 'nowrap' }}>כלול ברישיון</div>
      </div>
      <div style={{ width: 90, height: 6, background: `repeating-linear-gradient(90deg, ${C.ink} 0 12px, transparent 12px 22px)`, opacity: gap }} />
      <div style={{ transform: `scale(${1.6 - 0.6 * b}) rotate(5deg)`, opacity: b * 0.9 }}>
        <div style={{ border: `5px dashed ${C.muted}`, color: C.muted, borderRadius: 18, padding: '14px 24px', ...T, fontSize: 34, fontWeight: 900, whiteSpace: 'nowrap' }}>מותר להפעלה?</div>
      </div>
    </div>
  )
}

export function FiveTags() {
  const tags = ['מוצר', 'רישוי', 'הפעלה בארגון', 'היתר שימוש', 'שפה']
  const colors = [C.sky, C.mint, '#d9cdf5', C.copperSoft, '#f5e29a']
  return (
    <div style={{ display: 'grid', gap: 14 }}>
      {tags.map((t, i) => (
        <Rise key={t} delay={6 + i * 22} dist={16}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, background: '#fff', border: `1.5px solid ${C.line}`, borderRadius: 999, padding: '10px 14px 10px 26px', width: 440 }}>
            <span style={{ width: 48, height: 48, borderRadius: 99, background: colors[i], display: 'grid', placeItems: 'center', ...T, fontSize: 24, fontWeight: 800 }}>{i + 1}</span>
            <span style={{ ...T, fontSize: 30, fontWeight: 700 }}>{t}</span>
            <span style={{ marginRight: 'auto' }}>
              <Pop delay={18 + i * 22}>{Ico.check(32)}</Pop>
            </span>
          </div>
        </Rise>
      ))}
    </div>
  )
}

export function Sharing() {
  const f = useCurrentFrame()
  const ai = useIn(30)
  return (
    <div style={{ position: 'relative', width: 580, height: 400 }}>
      <Pop delay={4} style={{ position: 'absolute', right: 40, top: 40 }}>
        <Card style={{ padding: 26, width: 300 }}>
          {Ico.folder(90)}
          <div style={{ ...T, fontSize: 26, fontWeight: 800, marginTop: 8 }}>תיקיית פרויקט</div>
          <Tag bg={C.badSoft} color={C.bad} style={{ fontSize: 20, marginTop: 12 }}>
            שותף עם: כל הארגון
          </Tag>
        </Card>
      </Pop>
      <div style={{ position: 'absolute', left: 30, top: 170, opacity: ai, transform: `translateX(${(1 - ai) * -40}px)` }}>
        <Card style={{ padding: 20, width: 210, background: '#fbfbff' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ transform: `rotate(${f * 2}deg)` }}>{Ico.spark(30)}</div>
            <span style={{ ...T, fontSize: 22, fontWeight: 700 }}>AI קורא</span>
          </div>
          <div style={{ ...T, fontSize: 19, color: C.muted, marginTop: 8 }}>רואה כל מה שמותר לראות</div>
        </Card>
      </div>
      <Rise delay={60} style={{ position: 'absolute', right: 40, top: 320 }}>
        <Tag bg={C.ink} color={C.paper} style={{ fontSize: 22 }}>
          מתקנים שיתוף במקור
        </Tag>
      </Rise>
    </div>
  )
}

export function ProcessCard() {
  const fields = [
    ['תהליך', 'איסוף סטטוס חודשי'],
    ['בעלים', 'רכזת היחידה'],
    ['מקור קובע', 'גיליון אחד'],
    ['מדד', 'זמן ריכוז: לפני ואחרי'],
  ]
  return (
    <Card style={{ width: 540, padding: 30, borderTop: `8px solid ${C.copper}` }}>
      <div style={{ ...T, fontSize: 22, color: C.muted }}>כרטיס יישום</div>
      {fields.map(([k, v], i) => (
        <div key={k} style={{ display: 'flex', justifyContent: 'space-between', padding: '14px 0', borderBottom: `1px solid ${C.line}`, ...T, fontSize: 24 }}>
          <span style={{ color: C.muted }}>{k}</span>
          <Rise delay={10 + i * 14} dist={8}>
            <span style={{ fontWeight: 700 }}>{v}</span>
          </Rise>
        </div>
      ))}
    </Card>
  )
}

export function DecisionStamp() {
  const a = useIn(4)
  const s = useIn(36, 9)
  return (
    <div style={{ position: 'relative', width: 520, height: 360 }}>
      <div style={{ opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
        <Card style={{ width: 460, padding: 30 }}>
          <div style={{ ...T, fontSize: 24, color: C.muted }}>ניסוי קטן · שבועיים</div>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 22, marginTop: 20, height: 140 }}>
            {[110, 72].map((h, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ width: 90, height: h * Math.min(1, a * 1.2), background: i ? C.teal : C.paper3, borderRadius: 12 }} />
                <div style={{ ...T, fontSize: 20, marginTop: 6 }}>{i ? 'אחרי' : 'לפני'}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div style={{ position: 'absolute', left: 10, top: 40, transform: `scale(${2 - s}) rotate(-12deg)`, opacity: s }}>
        <div style={{ border: `6px solid ${C.copper}`, color: C.copper, borderRadius: 16, padding: '10px 24px', ...T, fontSize: 40, fontWeight: 900, background: 'rgba(246,243,236,.85)' }}>החלטה</div>
      </div>
    </div>
  )
}

export const _unused = Serif
