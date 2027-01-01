import { bubbleCount, connected, type BubbleLayout, type Trace } from "./bubbles"
import { ink, paper, pixels, type Point } from "./pixels"
import { ease } from "./toyMotion"
import type { Match } from "./play"

type Surface = CanvasRenderingContext2D
const digits = ["010110010010111", "111001111100111", "111001111001111", "101101111001001"]

// Paint the rim, reflection and number once. The backdrop stays transparent.
function pearl(ctx: Surface, x: number, y: number, r: number, number: number, smooth: boolean) {
  const { rect, ellipse } = pixels(ctx)
  if (smooth) {
    const glass = ctx.createRadialGradient(x - r * 0.28, y - r * 0.35, 0, x, y, r)
    glass.addColorStop(0, "#fffef3")
    glass.addColorStop(0.58, "#cbf4ffec")
    glass.addColorStop(0.82, "#88d1e2")
    glass.addColorStop(0.94, "#efb5dc")
    glass.addColorStop(1, "#644e89")
    ctx.beginPath()
    ctx.arc(x, y, r, 0, 2 * Math.PI)
    ctx.fillStyle = glass
    ctx.fill()
  } else {
    ellipse("#554065", x, y, r, r)
    ellipse("#efadd0", x, y, r - 2, r - 2)
    ellipse("#76c1db", x, y - 1, r - 2, r - 3)
    ellipse("#cef6ffe8", x, y - 2, r - 3, r - 4)
  }
  ellipse("#fff", x - r * 0.51, y - r * 0.52, Math.round(r * 0.18), Math.round(r * 0.14))
  ellipse(paper, x + r * 0.51, y + r * 0.52, Math.ceil(r * 0.12), Math.ceil(r * 0.12))
  if (!number) return
  const step = Math.max(2, Math.round(r / 5))
  for (let i = 0; i < 15; i++)
    if (digits[number - 1][i] === "1")
      rect(ink, x + ((i % 3) - 1.5) * step, y + (Math.floor(i / 3) - 2.5) * step, step, step)
}

export function bubbleIcon(ctx: Surface) {
  pearl(ctx, 38, 12, 10, 0, false)
  pearl(ctx, 18, 25, 16, 1, false)
  pearl(ctx, 42, 32, 7, 0, false)
}

export function bubblePainter(ctx: Surface, l: BubbleLayout, density: number, smooth: boolean) {
  const { radius: r, at } = l
  const d = r * 2 + 2
  const strip = document.createElement("canvas")
  const bead = d * 4
  strip.width = (bead + 6) * density
  strip.height = d * density
  const brush = strip.getContext("2d")!
  brush.scale(density, density)
  for (let i = 0; i < 4; i++) pearl(brush, d * (i + 0.5), d / 2, r, i + 1, smooth)
  const dots = pixels(brush)
  dots.ellipse("#8c5269", bead + 3, 3, 2, 2)
  dots.ellipse("#fff2b2", bead + 3, 3, 1, 1)
  const { ellipse } = pixels(ctx)
  const link = (a: Point, b: Point, fraction = 1) => {
    const dx = b[0] - a[0],
      dy = b[1] - a[1]
    const steps = Math.min(80, Math.ceil(Math.hypot(dx, dy) / 8))
    for (let i = 1; i < steps * fraction; i++) {
      const x = a[0] + (dx * i) / steps,
        y = a[1] + (dy * i) / steps
      ctx.drawImage(
        strip,
        bead * density,
        0,
        6 * density,
        6 * density,
        (smooth ? x : Math.round(x)) - 3,
        (smooth ? y : Math.round(y)) - 3,
        6,
        6,
      )
    }
  }
  return (m: Match, time: number, still: boolean, trace?: Trace) => {
    const count = bubbleCount(m)
    const reveal = m.phase === "reveal"
    const saved = connected(m)
    const progress = reveal ? count : (trace?.count ?? saved)
    const age = m.elapsed - m.since
    const retreat = trace?.cancelled === undefined ? 0 : ease((m.elapsed - trace.cancelled) / 180)
    ctx.save()
    if (reveal && !still) ctx.globalAlpha = 1 - ease((age - 290) / 190)
    for (let i = 1; i < progress; i++) {
      if (trace && i >= saved) ctx.globalAlpha = 1 - retreat
      link(at(m, i - 1), at(m, i))
    }
    if (trace && !reveal && progress) link(at(m, progress - 1), trace.tip, 1 - retreat)
    ctx.restore()
    for (let i = 0; i < count; i++) {
      const [x, y] = at(m, i)
      const popping = reveal && i === count - 1
      const atTip = trace && progress === count && i === count - 1 && !retreat
      if (i < progress && !popping && !atTip && (!retreat || i < saved)) {
        if (!reveal || age < 430) {
          ellipse("#97525f", x, y, 5, 5)
          ellipse("#ffdc76", x, y - 1, 4, 4)
          ellipse(paper, x - 1, y - 2, 1, 1)
        }
        continue
      }
      if (popping && (still || age >= 300)) continue
      const bob = still || popping ? 0 : Math.sin(time / 390 + i * 2.4)
      const cy = y + (smooth ? bob * 2 : Math.round(bob * 2))
      const pulse = i === progress && !still ? 1 + 0.045 * bob : 1
      const scale = atTip && !still ? 0.87 : i < progress && !popping && !atTip ? retreat : pulse
      const size = smooth ? d * scale : Math.round((d * scale) / 2) * 2
      if (size > 0)
        ctx.drawImage(
          strip,
          i * d * density,
          0,
          d * density,
          d * density,
          x - size / 2,
          cy - size / 2,
          size,
          size,
        )
      if (i === progress) {
        for (const side of [-1, 1]) {
          ellipse(ink, x + side * (r + 4), cy, 2, 3)
          ellipse("#ffdf64", x + side * (r + 4), cy - 1, 1, 2)
        }
      }
    }
  }
}
