import { finishShift, jobs, type Game, type Shift } from "./game.ts"
import { nextGuest, patrons, stampJob } from "./regulars.ts"

export const goal = 5
export const shiftMs = 30000

export function chooseShift(g: Game, job: number) {
  if (g.stall || g.shift || g.cat?.asleep || g.shifts >= g.limit || !Number.isInteger(job) || !jobs[job])
    return
  const shift: Shift = {
    job,
    score: 0,
    round: 0,
    seed: Math.floor(Math.random() * 12),
    started: false,
    remaining: shiftMs,
  }
  const guest = job === 0 ? nextGuest(g) : undefined
  if (guest !== undefined) {
    shift.guest = guest
    shift.seed = patrons[guest].order
  }
  g.shift = shift
}

export function startShift(s: Shift) {
  if (s.started && (s.remaining > 0 || s.score >= goal)) return
  Object.assign(s, { started: true, remaining: shiftMs, round: 0, score: 0, streak: 0, best: 0 })
  delete s.served
  if (s.guest !== undefined) s.seed = patrons[s.guest].order
}

export function streak(s: Shift) {
  const valid = (n?: number) => (n && Number.isInteger(n) && n > 0 && n <= goal ? n : 0)
  const current = Math.min(s.score, valid(s.streak))
  return { current, best: Math.max(current, valid(s.best)) }
}

// Seeds identify both the prompt and its position. Two consecutive deliveries
// should never reward tapping the previous lane without looking.
export function nextSeed(seed: number, random = Math.random()) {
  const group = Math.floor(random * 8)
  return (seed + 1 + (group % 2) + 3 * Math.floor(group / 2)) % 12
}

// A sponge can cross a bubble between two pointer samples.
export function brushes(x0: number, y0: number, x: number, y: number, cx: number, cy: number, radius: number) {
  const dx = x - x0, dy = y - y0
  const t = Math.min(1, Math.max(0, ((cx - x0) * dx + (cy - y0) * dy) / (dx * dx + dy * dy || 1)))
  return Math.hypot(cx - x0 - dx * t, cy - y0 - dy * t) <= radius
}

export function workPace(job: number, round: number, score: number) {
  const level = Math.min(4, Math.max(0, score))
  if (job === 3) return round % 2 === 0 ? 850 : 1450 - 105 * level
  return 2550 - 200 * level
}

export function laneAt(x: number, width: number) {
  if (!(width > 0) || x < 0 || x > width) return
  return Math.min(2, Math.floor((3 * x) / width))
}

// A successful last tap and its pay slip must survive the same save.
export function scoreShift(s: Shift, good: boolean, remaining: number, seed: number) {
  if (!s.started || !s.remaining || s.score >= goal || remaining <= 0) return
  const { current, best } = streak(s)
  s.streak = good ? current + 1 : 0
  s.best = Math.max(best, s.streak)
  s.score = Math.max(0, s.score + (good ? 1 : -1))
  s.round++
  // A familiar guest waits for the right order, including after a pause.
  if (s.guest !== undefined && good) s.served = true
  if (s.guest === undefined || s.served) s.seed = seed
  s.remaining = s.score >= goal ? 0 : Math.ceil(remaining)
}

export function collectPay(g: Game) {
  const s = g.shift
  if (
    g.stall ||
    !s?.started ||
    s.score < goal ||
    g.cat?.asleep ||
    g.shifts >= g.limit ||
    !Number.isInteger(s.job) ||
    !jobs[s.job]
  )
    return false
  finishShift(g, s.job)
  stampJob(g, s.job, s.served ? s.guest : undefined)
  return true
}
