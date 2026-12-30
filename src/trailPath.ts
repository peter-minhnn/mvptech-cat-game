import { furniture } from "./furniture.ts"
import type { Hideout } from "./trail.ts"

export type Stop = { x: number; y: number; size: number }
export function trailLayout(w: number) {
  const { win, windowY, drawer, scale, basket, shelf } = furniture(w)
  const home = { x: w / 2, y: 198, size: Math.min(96, w * 0.62) }
  // Keep room landmarks at their painted positions, but leave space for the tail at both edges.
  const point = (cx: number, y: number, feet: number, k: number) => {
    const size = Math.min(k, w * 0.42)
    const x = Math.max(size * 0.44, Math.min(w - size * 0.56, cx))
    return { pin: { x: cx, y }, stop: { x, y: feet, size } }
  }
  const targets = {
    window: point(win + 24, windowY + 21, windowY + 60, 48),
    shelf: point(shelf + 16, 91, 121, 47),
    drawer: point(drawer + 25 * scale, 154 - 30 * scale, 175 - 31 * scale, 54),
    basket: point(basket, 146 - 8 * scale, 171, 54),
  }
  return { home, targets, at: (key?: Hideout) => (key ? targets[key].stop : home) }
}

// The kitten steps down, runs along the floor, then springs up onto the next ledge.
export function crossing(start: Stop, end: Stop) {
  const direction = end.x < start.x ? -1 : 1
  const distance = Math.abs(start.x - end.x)
  const drop = start.y < 180 ? 230 : 0,
    leap = end.y < 180 ? 290 : 0
  const run = Math.min(860, Math.max(260, distance * 2.6))
  const duration = drop + run + leap
  function at(elapsed: number) {
    const t = Math.max(0, Math.min(elapsed, duration))
    const descending = t < drop
    const rising = t > drop + run
    const s = descending ? t / drop : rising ? 1 - (duration - t) / leap : 0
    const lift = descending ? (198 - start.y) * (1 - s) : rising ? (198 - end.y) * s : 0
    const arch = descending || rising ? 4 * s * (1 - s) * 19 : 0
    const fraction = t / duration
    const size =
      62 +
      (start.size - 62) * Math.max(0, 1 - 3 * fraction) +
      (end.size - 62) * Math.max(0, 3 * fraction - 2)
    return {
      x: start.x + (end.x - start.x) * fraction,
      y: 198 - lift - arch,
      size,
      direction,
      jumping: descending || rising,
    }
  }
  return { at, duration }
}
