import type { Match } from "./play.ts"
import type { Layout } from "./playLayout.ts"
import type { Point } from "./pixels.ts"

// Two, three, then four bubbles. Only the committed prefix lives in the save.
export const bubbleCount = (m: Match) => (m.round >= 4 ? 4 : m.round >= 2 ? 3 : 2)

export function connected(m: Match) {
  const n = m.connected ?? 0
  return Number.isInteger(n) && n >= 0 && n < bubbleCount(m) ? n : 0
}

// Enumerate the 24 permutations of four corners without shuffling during paint.
export function bubbleSlot(m: Match, i: number) {
  const code = ((m.seed + 7 * m.round) >>> 0) % 24
  const start = code % 4
  const second = 1 + (Math.floor(code / 4) % 3)
  const third = code < 12 ? (second === 1 ? 2 : 1) : second === 3 ? 2 : 3
  const offset = i === 0 ? 0 : i === 1 ? second : i === 2 ? third : 6 - second - third
  return (start + offset) % 4
}

export function bubbleLayout(l: Layout) {
  const reach = Math.min(103, l.span * 0.32)
  const radius = Math.min(20, Math.round(l.span * 0.135))
  const hit = Math.min(26, reach * 0.86, radius + 7)
  const corners: Point[] = [
    [l.centre - reach, 94],
    [l.centre + reach, 94],
    [l.centre - reach, 158],
    [l.centre + reach, 158],
  ]
  const at = (m: Match, i: number) => corners[bubbleSlot(m, i)]
  const slot = (x: number, y: number) => Number(x > l.centre) + 2 * Number(y > 126)
  const near = (p: Point, q: Point) => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 <= hit * hit
  return { at, corners, slot, near, hit, radius }
}
export type BubbleLayout = ReturnType<typeof bubbleLayout>

export type Trace = { tip: Point; count: number; cancelled?: number }
export function startTrace(m: Match, l: BubbleLayout, p: Point): Trace | undefined {
  const n = connected(m)
  if (m.phase !== "ready") return
  if (l.near(p, l.at(m, n))) return { tip: p, count: n + 1 }
  // A player may tap a number, then drag from the bead it left behind.
  if (n && l.near(p, l.at(m, n - 1))) return { tip: p, count: n }
}

// A fast swipe may cross a whole bubble between two input events. Test the swept
// segment in order so the return journey can't count on the outward stroke.
export function extendTrace(m: Match, l: BubbleLayout, trace: Trace, p: Point) {
  const [x, y] = trace.tip
  const dx = p[0] - x,
    dy = p[1] - y
  const length2 = dx * dx + dy * dy
  let from = 0
  while (length2 && trace.count < bubbleCount(m)) {
    const [cx, cy] = l.at(m, trace.count)
    const t = Math.min(1, Math.max(from, ((cx - x) * dx + (cy - y) * dy) / length2))
    if ((x + dx * t - cx) ** 2 + (y + dy * t - cy) ** 2 > l.hit * l.hit) break
    trace.count++
    from = t
  }
  trace.tip = p
}

export function endTrace(m: Match, l: BubbleLayout, trace: Trace, p: Point) {
  if (trace.cancelled !== undefined || m.phase !== "ready") return
  extendTrace(m, l, trace, p)
  if (l.near(p, l.at(m, trace.count - 1))) return trace.count
}
