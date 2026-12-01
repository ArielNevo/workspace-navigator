import type { ReactNode } from 'react'
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from 'remotion'
import { C, FPS, SANS, loadFonts } from './theme'
import { Rise, Serif, Tag, useIn } from './kit'
import * as V from './visuals'
import durations from './durations.json'

loadFonts()

export interface SceneDef {
  line: string
  head: string
  sub?: string
  accent: string
  visual: () => ReactNode
}
export interface VideoDef {
  id: string
  title: string
  kicker: string
  scenes: SceneDef[]
}

export const INTRO = 66
export const OUTRO = 90
export const LEAD = 8
export const TAIL = 12

export function sceneFrames(line: string) {
  return LEAD + Math.ceil((durations as Record<string, number>)[line] * FPS) + TAIL
}
export function totalFrames(v: VideoDef) {
  return INTRO + v.scenes.reduce((s, x) => s + sceneFrames(x.line), 0) + OUTRO
}

export const VIDEOS: VideoDef[] = [
  {
    id: 'tracks',
    title: 'שלוש דרכים להכניס את Workspace לעבודה',
    kicker: 'סרטון הדרכה · לכולם',
    scenes: [
      { line: 'v1a', head: 'שלוש דרכים, לא אחת', accent: C.ink, visual: () => <V.ThreeCards /> },
      { line: 'v1b', head: 'תוספת ל־Office', sub: 'המסמך נשאר ב־Word', accent: C.volt, visual: () => <V.AddOffice /> },
      { line: 'v1c', head: 'שתי סביבות', sub: 'מקור קובע אחד לכל נתון', accent: C.teal, visual: () => <V.TwoWorlds /> },
      { line: 'v1d', head: 'חלופה לתהליך אחד', sub: 'אחרי בדיקת תאימות', accent: C.copper, visual: () => <V.MergeFiles /> },
      { line: 'v1e', head: 'מתחילים מצעד אחד', accent: C.ink, visual: () => <V.OneStep /> },
    ],
  },
  {
    id: 'notebook',
    title: 'מסמך ארוך? Gemini Notebook לצד Word',
    kicker: 'סרטון הדרכה · עובדים ומנהלים',
    scenes: [
      { line: 'v2a', head: 'נוהל ארוך, שאלה דחופה', accent: C.ink, visual: () => <V.PageStack /> },
      { line: 'v2b', head: 'מעלים, ושואלים', sub: 'רק מסמכים מאושרים', accent: C.volt, visual: () => <V.NotebookUpload /> },
      { line: 'v2c', head: 'כל טענה עם הפניה', accent: C.volt, visual: () => <V.Citations /> },
      { line: 'v2d', head: 'ועכשיו אתם בודקים', sub: 'החריג לא נעלם?', accent: C.bad, visual: () => <V.Exception /> },
      { line: 'v2e', head: 'המקור קובע', sub: 'המחברת לא מחליטה', accent: C.ink, visual: () => <V.SourceRules /> },
    ],
  },
  {
    id: 'meeting',
    title: 'ישיבה שמסתיימת בהחלטות',
    kicker: 'סרטון הדרכה · מנהלים וצוותים',
    scenes: [
      { line: 'v3a', head: 'מה קורה אחרי', accent: C.ink, visual: () => <V.AfterMeeting /> },
      { line: 'v3b', head: 'לפני: סדר יום', sub: 'ושאלה אחת להכרעה', accent: C.copper, visual: () => <V.Agenda /> },
      { line: 'v3c', head: 'אחרי: טבלה אחת', sub: 'החלטה, אחראי, מועד', accent: C.teal, visual: () => <V.Decisions /> },
      { line: 'v3d', head: 'סיכום אוטומטי?', sub: 'יכולת נפרדת', accent: C.warn, visual: () => <V.AutoSummary /> },
      { line: 'v3e', head: 'אפשר כבר מחר', accent: C.ink, visual: () => <V.Tomorrow /> },
    ],
  },
  {
    id: 'governance',
    title: 'כלול ברישיון זה לא מותר להפעלה',
    kicker: 'סרטון הדרכה · מנהלים ומנהלי מערכת',
    scenes: [
      { line: 'v4a', head: 'כלול זה לא מותר', accent: C.ink, visual: () => <V.Stamps /> },
      { line: 'v4b', head: 'חמש בדיקות נפרדות', accent: C.volt, visual: () => <V.FiveTags /> },
      { line: 'v4c', head: 'הרשאות רחבות נשארות רחבות', accent: C.bad, visual: () => <V.Sharing /> },
      { line: 'v4d', head: 'תהליך אחד, בעלים ומדד', accent: C.copper, visual: () => <V.ProcessCard /> },
      { line: 'v4e', head: 'מניסוי להחלטה', accent: C.ink, visual: () => <V.DecisionStamp /> },
    ],
  },
]

function Backdrop() {
  const f = useCurrentFrame()
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', width: 900, height: 900, borderRadius: 999, background: C.sky, opacity: 0.22, left: -380 + Math.sin(f / 90) * 30, top: -300 + Math.cos(f / 110) * 20, filter: 'blur(10px)' }} />
      <div style={{ position: 'absolute', width: 700, height: 700, borderRadius: 999, background: C.mint, opacity: 0.22, left: -120 + Math.cos(f / 100) * 30, top: 330 + Math.sin(f / 80) * 20, filter: 'blur(10px)' }} />
      <div style={{ position: 'absolute', width: 520, height: 520, borderRadius: 999, background: C.copper, opacity: 0.1, right: -200, top: -160 }} />
    </AbsoluteFill>
  )
}

function Brand({ i, n }: { i: number; n: number }) {
  return (
    <div style={{ position: 'absolute', right: 70, bottom: 44, left: 70, display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontFamily: SANS }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <Compass size={34} />
        <span style={{ fontSize: 22, fontWeight: 800, color: C.ink }}>נווט</span>
        <span style={{ fontSize: 17, color: C.muted }}>Google Workspace בעבודה</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {[...Array(n)].map((_, k) => (
          <i key={k} style={{ width: k === i ? 34 : 10, height: 10, borderRadius: 99, background: k <= i ? C.ink : C.paper3 }} />
        ))}
      </div>
    </div>
  )
}

function Compass({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64">
      <rect width="64" height="64" rx="18" fill={C.ink} />
      <circle cx="32" cy="32" r="19" fill="none" stroke={C.paper} strokeWidth="3" />
      <path d="M32 13 L37 32 L32 51 L27 32Z" fill={C.copper} />
      <path d="M32 13 L37 32 L27 32Z" fill={C.mint} />
      <circle cx="32" cy="32" r="3.5" fill={C.paper} />
    </svg>
  )
}

function Scene({ s, i, n, dur }: { s: SceneDef; i: number; n: number; dur: number }) {
  const f = useCurrentFrame()
  const out = interpolate(f, [dur - 10, dur], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const bar = useIn(2)
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <div style={{ position: 'absolute', right: 70, top: 120, width: 520 }}>
        <div style={{ width: 70 * bar, height: 8, borderRadius: 99, background: s.accent, marginBottom: 26 }} />
        <Rise delay={2}>
          <Serif size={s.head.length > 16 ? 56 : 64}>{s.head}</Serif>
        </Rise>
        {s.sub && (
          <Rise delay={12}>
            <div style={{ fontFamily: SANS, fontSize: 32, color: C.ink2, marginTop: 18, fontWeight: 500 }}>{s.sub}</div>
          </Rise>
        )}
      </div>
      <div style={{ position: 'absolute', left: 70, top: 70, width: 640, height: 520, display: 'grid', placeItems: 'center' }}>{s.visual()}</div>
      <Brand i={i} n={n} />
    </AbsoluteFill>
  )
}

function Intro({ v }: { v: VideoDef }) {
  const f = useCurrentFrame()
  const out = interpolate(f, [INTRO - 10, INTRO], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
  const p = useIn(0)
  return (
    <AbsoluteFill style={{ opacity: out, alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
      <div style={{ transform: `scale(${0.8 + 0.2 * p})`, opacity: p }}>
        <Compass size={84} />
      </div>
      <Rise delay={6}>
        <Tag style={{ marginTop: 26, fontSize: 22 }}>{v.kicker}</Tag>
      </Rise>
      <Rise delay={12}>
        <Serif size={74} style={{ marginTop: 22, maxWidth: 1000 }}>
          {v.title}
        </Serif>
      </Rise>
    </AbsoluteFill>
  )
}

function Outro() {
  const p = useIn(0)
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: SANS }}>
      <div style={{ opacity: p, transform: `scale(${0.85 + 0.15 * p})` }}>
        <Compass size={96} />
      </div>
      <Rise delay={6}>
        <Serif size={64} style={{ marginTop: 20 }}>
          נווט
        </Serif>
      </Rise>
      <Rise delay={10}>
        <div style={{ fontSize: 28, color: C.ink2, marginTop: 8 }}>Google Workspace בעבודה · ההדגמה המלאה באפליקציה</div>
      </Rise>
      <Rise delay={18}>
        <div style={{ fontSize: 19, color: C.muted, marginTop: 34 }}>קריינות: קולו של אריאל נבו, משובט בבינה מלאכותית · כל הדוגמאות סינתטיות</div>
      </Rise>
    </AbsoluteFill>
  )
}

export function Explainer({ id }: { id: string }) {
  useVideoConfig()
  const v = VIDEOS.find((x) => x.id === id)!
  let at = INTRO
  return (
    <AbsoluteFill style={{ direction: 'rtl', fontFamily: SANS }}>
      <Backdrop />
      <Sequence durationInFrames={INTRO}>
        <Intro v={v} />
      </Sequence>
      {v.scenes.map((s, i) => {
        const dur = sceneFrames(s.line)
        const from = at
        at += dur
        return (
          <Sequence key={s.line} from={from} durationInFrames={dur}>
            <Scene s={s} i={i} n={v.scenes.length} dur={dur} />
            <Sequence from={LEAD}>
              <Audio src={staticFile(`vo/${s.line}.wav`)} />
            </Sequence>
          </Sequence>
        )
      })}
      <Sequence from={at} durationInFrames={OUTRO}>
        <Outro />
      </Sequence>
    </AbsoluteFill>
  )
}
