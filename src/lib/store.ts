import { useSyncExternalStore } from 'react'
import type { Audience, Track } from '../content/types'
import type { Answers } from './engine'

/**
 * Local learning state (spec §11 LearningState). Lives in this browser only: no account, no server.
 * Progress is learning, not certification (F14).
 */
export interface State {
  role: Audience | null
  track: Track | null
  xp: number
  seenCards: string[]
  demosDone: string[]
  mistakesFound: number
  videosWatched: string[]
  habitsOpened: string[]
  sourcesOpened: number
  quizDone: boolean
  answers: Answers | null
  implCards: number
  shortlist: string[]
  welcomed: boolean
  trafficBest: number
  unitRequests: number
}

const KEY = 'navigator-v1'
const initial: State = {
  role: null,
  track: null,
  xp: 0,
  seenCards: [],
  demosDone: [],
  mistakesFound: 0,
  videosWatched: [],
  habitsOpened: [],
  sourcesOpened: 0,
  quizDone: false,
  answers: null,
  implCards: 0,
  shortlist: [],
  welcomed: false,
  trafficBest: 0,
  unitRequests: 0,
}

function load(): State {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? { ...initial, ...JSON.parse(raw) } : initial
  } catch {
    return initial
  }
}

let state: State = typeof window === 'undefined' ? initial : load()
const subs = new Set<() => void>()
let lastXp: { amount: number; label: string; at: number } | null = null

function emit() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    /* storage may be blocked by workstation policy: learning still works for the session */
  }
  subs.forEach((f) => f())
}

export function set(patch: Partial<State> | ((s: State) => Partial<State>)) {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) }
  emit()
}

export function award(amount: number, label: string) {
  lastXp = { amount, label, at: Date.now() }
  set((s) => ({ xp: s.xp + amount }))
}

export function lastAward() {
  return lastXp
}

export function useStore<T>(sel: (s: State) => T): T {
  return useSyncExternalStore(
    (f) => {
      subs.add(f)
      return () => subs.delete(f)
    },
    () => sel(state),
    () => sel(initial),
  )
}

export const get = () => state

export function reset() {
  state = { ...initial, welcomed: true }
  emit()
}

export function exportJson() {
  return JSON.stringify({ app: 'navigator', exportedAt: new Date().toISOString(), ...state }, null, 2)
}

/* actions that award XP once */
export function markCard(id: string) {
  if (state.seenCards.includes(id)) return
  set((s) => ({ seenCards: [...s.seenCards, id] }))
  award(5, 'כרטיס שימוש')
}
export function markDemo(id: string, mistakes: number) {
  const first = !state.demosDone.includes(id)
  set((s) => ({ demosDone: first ? [...s.demosDone, id] : s.demosDone, mistakesFound: s.mistakesFound + mistakes }))
  if (first) award(30, 'הדגמה הושלמה')
}
export function markVideo(id: string) {
  if (state.videosWatched.includes(id)) return
  set((s) => ({ videosWatched: [...s.videosWatched, id] }))
  award(15, 'סרטון הדרכה')
}
export function markHabit(id: string) {
  if (state.habitsOpened.includes(id)) return
  set((s) => ({ habitsOpened: [...s.habitsOpened, id] }))
  award(3, 'מתרגם הרגלים')
}
export function toggleShortlist(id: string) {
  set((s) => ({ shortlist: s.shortlist.includes(id) ? s.shortlist.filter((x) => x !== id) : [...s.shortlist, id] }))
}

export const LEVELS = [
  { at: 0, name: 'סקרן' },
  { at: 60, name: 'מתנסה' },
  { at: 160, name: 'נווט' },
  { at: 320, name: 'נווט ותיק' },
  { at: 520, name: 'מוביל דרך' },
]
export function levelOf(xp: number) {
  let i = 0
  LEVELS.forEach((l, k) => {
    if (xp >= l.at) i = k
  })
  const cur = LEVELS[i]
  const next = LEVELS[i + 1]
  return { index: i, name: cur.name, next: next?.name, progress: next ? (xp - cur.at) / (next.at - cur.at) : 1, toNext: next ? next.at - xp : 0 }
}

export interface Badge {
  id: string
  name: string
  how: string
  earned: (s: State) => boolean
}
export const BADGES: Badge[] = [
  { id: 'first', name: 'צעד ראשון', how: 'השלימו הדגמה אחת', earned: (s) => s.demosDone.length >= 1 },
  { id: 'checker', name: 'בודק עובדות', how: 'מצאו 3 טעויות בתוצרים', earned: (s) => s.mistakesFound >= 3 },
  { id: 'match', name: 'יודע מה מתאים', how: 'השלימו את שאלון ההתאמה', earned: (s) => s.quizDone },
  { id: 'translator', name: 'מתרגם הרגלים', how: 'פתחו 5 הרגלים ב־Office מול Workspace', earned: (s) => s.habitsOpened.length >= 5 },
  { id: 'viewer', name: 'צופה מתמיד', how: 'צפו ב־3 סרטוני הדרכה', earned: (s) => s.videosWatched.length >= 3 },
  { id: 'planner', name: 'מתכנן ניסוי', how: 'הפיקו כרטיס יישום', earned: (s) => s.implCards >= 1 },
  { id: 'explorer', name: 'סורק קטלוג', how: 'פתחו 12 כרטיסי שימוש', earned: (s) => s.seenCards.length >= 12 },
  { id: 'gatekeeper', name: 'שומר סף', how: 'סווגו נכון 8 מתוך 10 ברמזור המידע', earned: (s) => s.trafficBest >= 8 },
  { id: 'navigator', name: 'נווט', how: 'השלימו את כל שמונה ההדגמות', earned: (s) => s.demosDone.length >= 8 },
]
