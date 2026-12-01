import type { CSSProperties, ReactNode } from 'react'
import { interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from 'remotion'
import { C, SANS, SERIF } from './theme'

export function useIn(delay = 0, damping = 18) {
  const f = useCurrentFrame()
  const { fps } = useVideoConfig()
  return spring({ frame: f - delay, fps, config: { damping, stiffness: 120, mass: 0.8 } })
}
export function useLin(from: number, to: number, a = 0, b = 1) {
  const f = useCurrentFrame()
  return interpolate(f, [from, to], [a, b], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.33, 1, 0.68, 1) })
}

export function Rise({ delay = 0, children, style, dist = 24 }: { delay?: number; children: ReactNode; style?: CSSProperties; dist?: number }) {
  const p = useIn(delay)
  return <div style={{ opacity: p, transform: `translateY(${(1 - p) * dist}px)`, ...style }}>{children}</div>
}
export function Pop({ delay = 0, children, style }: { delay?: number; children: ReactNode; style?: CSSProperties }) {
  const p = useIn(delay, 12)
  return <div style={{ opacity: Math.min(1, p * 1.4), transform: `scale(${0.6 + 0.4 * p})`, ...style }}>{children}</div>
}

export function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return <div style={{ background: '#fff', border: `1.5px solid ${C.line}`, borderRadius: 26, boxShadow: '0 24px 50px -30px rgba(20,22,26,.45)', ...style }}>{children}</div>
}

export function Tag({ children, bg = C.paper2, color = C.ink2, style }: { children: ReactNode; bg?: string; color?: string; style?: CSSProperties }) {
  return <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: bg, color, borderRadius: 999, padding: '8px 18px', fontFamily: SANS, fontWeight: 700, fontSize: 24, ...style }}>{children}</span>
}

export function Serif({ children, size = 64, color = C.ink, style }: { children: ReactNode; size?: number; color?: string; style?: CSSProperties }) {
  return <div style={{ fontFamily: SERIF, fontWeight: 900, fontSize: size, lineHeight: 1.08, color, letterSpacing: '-0.01em', ...style }}>{children}</div>
}

/* minimal icons */
export const Ico = {
  doc: (s = 60, c: string = C.volt) => (
    <svg width={s} height={s} viewBox="0 0 48 48">
      <path d="M12 4h17l9 9v31H12z" fill="#fff" stroke={c} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M29 4v9h9" fill="none" stroke={c} strokeWidth="2.5" />
      <path d="M17 22h16M17 28h16M17 34h11" stroke={c} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  ),
  sheet: (s = 60, c: string = C.ok) => (
    <svg width={s} height={s} viewBox="0 0 48 48">
      <rect x="7" y="7" width="34" height="34" rx="5" fill="#fff" stroke={c} strokeWidth="2.5" />
      <path d="M7 17h34M7 27h34M19 7v34M30 7v34" stroke={c} strokeWidth="2" />
    </svg>
  ),
  spark: (s = 40, c: string = C.volt) => (
    <svg width={s} height={s} viewBox="0 0 40 40">
      <path d="M20 2 C22 14 26 18 38 20 C26 22 22 26 20 38 C18 26 14 22 2 20 C14 18 18 14 20 2Z" fill={c} />
    </svg>
  ),
  check: (s = 28, c: string = C.ok) => (
    <svg width={s} height={s} viewBox="0 0 28 28">
      <circle cx="14" cy="14" r="13" fill={c} />
      <path d="M8 14.5l4 4 8-9" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  warn: (s = 28, c: string = C.warn) => (
    <svg width={s} height={s} viewBox="0 0 28 28">
      <path d="M14 3 L26 24 H2Z" fill={c} />
      <path d="M14 11v6M14 20.5v.5" stroke="#fff" strokeWidth="3" strokeLinecap="round" />
    </svg>
  ),
  folder: (s = 80, c: string = C.copper) => (
    <svg width={s} height={s} viewBox="0 0 48 48">
      <path d="M4 12a3 3 0 0 1 3-3h11l4 5h19a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill={c} />
      <path d="M4 18h40" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
    </svg>
  ),
  people: (s = 40, c: string = C.ink2) => (
    <svg width={s} height={s} viewBox="0 0 40 40">
      <circle cx="14" cy="14" r="6" fill={c} />
      <circle cx="28" cy="15" r="5" fill={c} opacity=".7" />
      <path d="M3 34c1-8 6-11 11-11s10 3 11 11z" fill={c} />
      <path d="M22 34c1-6 3-9 7-9s8 3 9 9z" fill={c} opacity=".7" />
    </svg>
  ),
  mag: (s = 90, c: string = C.ink) => (
    <svg width={s} height={s} viewBox="0 0 48 48">
      <circle cx="20" cy="20" r="13" fill="rgba(255,255,255,.35)" stroke={c} strokeWidth="3.5" />
      <path d="M30 30l12 12" stroke={c} strokeWidth="5" strokeLinecap="round" />
    </svg>
  ),
}
