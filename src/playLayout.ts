import { furniture } from "./furniture.ts"
import { hiding, width, type Activity } from "./play.ts"
import type { Point } from "./pixels.ts"

// The simulation keeps its original 240-unit field, so existing saves and
// in-flight shots survive rotation. Only this projection knows the room size.
export const roomHeight = 270
export const pawsY = 201
export const serveY = 205
export const catchY = 171
export function playLayout(w: number, grown = false, modeled = false) {
  const { win, windowY, shelf, drawer, scale, basket } = furniture(w)
  const span = Math.min(350, w * 0.91)
  const centre = w / 2
  const xAt = (n: number) => centre + (n / width - 0.5) * span
  const fieldX = (x: number) => width * (0.5 + (x - centre) / span)
  const toyY = (y: number) => 75 + y
  const size = Math.min(grown ? 111 : 103, w * 0.57)
  const boxScale = Math.min(1.18, span / 252)
  const hideScale = Math.min(0.97, w / 165)
  const catX = (n: number, s = size) => Math.max(0.45 * s, Math.min(w - 0.45 * s, xAt(n)))
  // Each point is the rim the cat peeks over. The last is the play box on the rug.
  const rims: Point[] = [
    [win + 32, windowY + (modeled ? 55 : 57)],
    [shelf + 15, modeled ? 118 : 107],
    [drawer + Math.round(25 * scale), modeled ? 173 - 37 * scale : 173 - Math.round(31 * scale) - 7],
    [basket, modeled ? 168 - 12 * scale : 163],
    [centre, pawsY - 32 * hideScale],
  ]
  const spots: Point[] = rims.map(([x, y]) => [x, y - 8])
  function input(mode: Activity, [x, y]: Point): Point | null {
    if (mode === "hide") {
      let best = Infinity,
        index = -1
      spots.forEach(([a, b], i) => {
        const d = Math.hypot(x - a, y - b)
        if (d < best) {
          best = d
          index = i
        }
      })
      return best < Math.max(19, Math.min(32, w * 0.15)) ? hiding[index] : null
    }
    if (mode === "ball") return [fieldX(x), 56 + ((y - catchY) * 68) / (serveY - catchY)]
    if (mode === "boxes" && (y < 110 || y > 217)) return null
    return [fieldX(x), y - 75]
  }
  return { w, span, centre, xAt, fieldX, toyY, size, boxScale, hideScale, catX, rims, spots, input }
}
export type Layout = ReturnType<typeof playLayout>
