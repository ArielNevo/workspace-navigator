import { motion, useReducedMotion } from 'framer-motion'

export type Mood = 'idle' | 'cheer' | 'think' | 'point'

/** "נווטי": an original mint helper with a compass in its chest. Same family as the robot in the hero art. */
export function Mascot({ mood = 'idle', size = 96, className = '' }: { mood?: Mood; size?: number; className?: string }) {
  const still = useReducedMotion()
  const body = still
    ? {}
    : mood === 'cheer'
      ? { y: [0, -12, 0, -6, 0], rotate: [0, -4, 4, -2, 0] }
      : mood === 'think'
        ? { rotate: [0, -3, 0] }
        : { y: [0, -3, 0] }
  return (
    <motion.svg
      viewBox="0 0 120 140"
      width={size}
      height={size * (140 / 120)}
      className={className}
      animate={body}
      transition={{ duration: mood === 'cheer' ? 1.1 : 3, repeat: Infinity, ease: 'easeInOut' }}
      role="img"
      aria-label="נווטי, דמות העזר של האפליקציה"
    >
      <defs>
        <linearGradient id="nv-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c6f1dd" />
          <stop offset="1" stopColor="#8fd8b8" />
        </linearGradient>
        <radialGradient id="nv-glow" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#7ff3d2" />
          <stop offset="1" stopColor="#1f9e86" />
        </radialGradient>
      </defs>
      {/* antenna */}
      <line x1="60" y1="14" x2="60" y2="26" stroke="#001435" strokeWidth="2.5" strokeLinecap="round" />
      <motion.circle cx="60" cy="11" r="5" fill="#c5773f" animate={still ? {} : { scale: [1, 1.25, 1] }} transition={{ duration: 2, repeat: Infinity }} />
      {/* head */}
      <rect x="26" y="24" width="68" height="50" rx="24" fill="url(#nv-body)" stroke="#001435" strokeWidth="2.5" />
      <rect x="34" y="33" width="52" height="32" rx="16" fill="#0e2a35" />
      {mood === 'cheer' ? (
        <>
          <path d="M44 51 q6 -8 12 0" stroke="#7ff3d2" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          <path d="M64 51 q6 -8 12 0" stroke="#7ff3d2" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <motion.g animate={still ? {} : { scaleY: [1, 1, 0.1, 1] }} transition={{ duration: 4.5, repeat: Infinity, times: [0, 0.9, 0.95, 1] }} style={{ originY: '49px' }}>
          <ellipse cx={mood === 'think' ? 52 : 50} cy="49" rx="5" ry="6" fill="url(#nv-glow)" />
          <ellipse cx={mood === 'think' ? 72 : 70} cy="49" rx="5" ry="6" fill="url(#nv-glow)" />
        </motion.g>
      )}
      {/* ears */}
      <rect x="18" y="40" width="9" height="18" rx="4.5" fill="#8fd8b8" stroke="#001435" strokeWidth="2.5" />
      <rect x="93" y="40" width="9" height="18" rx="4.5" fill="#8fd8b8" stroke="#001435" strokeWidth="2.5" />
      {/* body */}
      <path d="M34 80 Q34 74 40 74 L80 74 Q86 74 86 80 L90 118 Q90 128 80 128 L40 128 Q30 128 30 118Z" fill="url(#nv-body)" stroke="#001435" strokeWidth="2.5" />
      {/* compass in the chest */}
      <circle cx="60" cy="100" r="16" fill="#f6f3ec" stroke="#001435" strokeWidth="2.5" />
      <motion.g style={{ originX: '60px', originY: '100px' }} animate={still ? {} : mood === 'think' ? { rotate: [0, 40, -25, 10, 0] } : { rotate: [0, 8, -6, 0] }} transition={{ duration: mood === 'think' ? 2.4 : 5, repeat: Infinity, ease: 'easeInOut' }}>
        <path d="M60 87 L64 100 L60 113 L56 100Z" fill="#c5773f" />
        <path d="M60 87 L64 100 L56 100Z" fill="#006862" />
      </motion.g>
      <circle cx="60" cy="100" r="2.5" fill="#001435" />
      {/* arms */}
      <motion.path
        d="M32 86 Q16 96 20 112"
        stroke="#001435"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        style={{ originX: '32px', originY: '86px' }}
        animate={still ? {} : mood === 'cheer' ? { rotate: [0, 70, 0] } : {}}
        transition={{ duration: 0.6, repeat: Infinity }}
      />
      <motion.path
        d={mood === 'point' ? 'M88 86 Q104 78 112 66' : 'M88 86 Q104 96 100 112'}
        stroke="#001435"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        style={{ originX: '88px', originY: '86px' }}
        animate={still ? {} : mood === 'cheer' ? { rotate: [0, -70, 0] } : mood === 'point' ? { rotate: [0, -6, 0] } : {}}
        transition={{ duration: mood === 'cheer' ? 0.6 : 1.6, repeat: Infinity }}
      />
      {mood === 'cheer' && !still && (
        <g fill="#c5773f">
          <motion.path d="M10 28 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3Z" animate={{ scale: [0.6, 1.2, 0.6], opacity: [0.4, 1, 0.4] }} transition={{ duration: 0.9, repeat: Infinity }} />
          <motion.path d="M108 22 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2Z" animate={{ scale: [1.1, 0.6, 1.1] }} transition={{ duration: 0.9, repeat: Infinity }} />
        </g>
      )}
    </motion.svg>
  )
}

export function Bubble({ children, tone = 'plain' }: { children: React.ReactNode; tone?: 'plain' | 'ok' | 'bad' }) {
  const c = tone === 'ok' ? 'bg-ok-soft border-[#9ed9bf] text-[#0b4d37]' : tone === 'bad' ? 'bg-bad-soft border-[#f0b3c0] text-[#7a1530]' : 'bg-white border-line text-ink'
  return <div className={`relative rounded-2xl border px-4 py-3 text-[15px] leading-relaxed ${c}`}>{children}</div>
}
