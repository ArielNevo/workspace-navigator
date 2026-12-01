import { loadFont } from '@remotion/fonts'
import { staticFile } from 'remotion'

export const FPS = 30
export const W = 1280
export const H = 720

export const C = {
  paper: '#f6f3ec',
  paper2: '#eee9dd',
  paper3: '#e4ddcc',
  ink: '#14161a',
  ink2: '#3b4048',
  muted: '#6f7580',
  line: '#ddd6c6',
  volt: '#2b3cff',
  voltSoft: '#e8eaff',
  copper: '#c5773f',
  copperSoft: '#f6e6d8',
  teal: '#006862',
  tealSoft: '#d8efec',
  sky: '#a2d2f3',
  mint: '#a9e7cb',
  navy: '#001435',
  ok: '#0f7a56',
  okSoft: '#dff4ea',
  bad: '#b3243f',
  badSoft: '#fbe3e8',
  warn: '#8a5a00',
  warnSoft: '#fbefd2',
}

export const SANS = 'HeeboV'
export const SERIF = 'FrankRuhl'

let loaded = false
export function loadFonts() {
  if (loaded) return
  loaded = true
  loadFont({ family: SANS, url: staticFile('fonts/heebo-hebrew-wght-normal.woff2'), weight: '100 900' })
  loadFont({ family: SANS, url: staticFile('fonts/heebo-latin-wght-normal.woff2'), weight: '100 900' })
  loadFont({ family: SERIF, url: staticFile('fonts/frank-ruhl-libre-hebrew-900-normal.woff2'), weight: '900' })
  loadFont({ family: SERIF, url: staticFile('fonts/frank-ruhl-libre-latin-900-normal.woff2'), weight: '900' })
}
