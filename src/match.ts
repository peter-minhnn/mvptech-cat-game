import { canExplore, type Cat } from "./game.ts"
import type { Activity } from "./play.ts"

export const duration = 20000

// Only the small simulation state is saved. All times are active play time in ms.
export function newMatch(mode: Activity, seed = Math.floor(Math.random() * 1000000)) {
  return {
    mode,
    seed,
    elapsed: 0,
    score: 0,
    round: 0,
    since: 0,
    phase: "ready" as "ready" | "flight" | "reveal",
    cat: mode === "lights" ? 176 : 64,
    x: 176,
    y: 51,
    hit: false,
    record: false,
    prize: "",
    report: false,
  }
}
export type Match = ReturnType<typeof newMatch> & {
  // Saved only between release and return, in field units so rotation is safe.
  roll?: { x: number; y: number; speed: number; ready: number }
  fishPhase?: number
  streak?: number
  bestStreak?: number
  leapMs?: number
  connected?: number
  practice?: true
  steps?: number
  stepAt?: number
}
export const endedMatch = (m: Match) => !m.practice && m.elapsed >= duration
export function inProgress(c: Cat) {
  return !!(c.match && (c.match.practice || c.match.elapsed > 0) && !endedMatch(c.match))
}
export function offerGame(c: Cat, mode: Activity) {
  if (canExplore(c) && !inProgress(c)) c.match = newMatch(mode)
}
