import { finishShift, type Game, type Shift } from "./game.ts"

export const goal = 5
export const shiftMs = 30000

// A successful last tap and its pay slip must survive the same save.
export function scoreShift(s: Shift, good: boolean, remaining: number, seed: number) {
  if (!s.started || !s.remaining || s.score >= goal || remaining <= 0) return
  s.score = Math.max(0, s.score + (good ? 1 : -1))
  s.round++
  s.seed = seed
  s.remaining = s.score >= goal ? 0 : Math.ceil(remaining)
}

export function collectPay(g: Game) {
  const s = g.shift
  if (!s?.started || s.score < goal || g.cat?.asleep || g.shifts >= g.limit) return false
  finishShift(g, s.job)
  return true
}
