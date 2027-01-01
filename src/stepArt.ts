import { ink, paper, pixels } from "./pixels"
import type { Layout } from "./playLayout"
import type { Match } from "./match"
import { landing, padAt, padX, padY, stepCount, showing } from "./stepGame"
import { cushionHops } from "./toyMotion"

type Surface = CanvasRenderingContext2D
const fabrics = [
  ["#ffb184", "#e86754", "#a43e49"],
  ["#96e7cb", "#4cb6a9", "#316e78"],
  ["#e1c6ff", "#a687d2", "#67549d"],
]
const stitches = ["010110010010111", "111001111100111", "111001111001111"]

// Oval velvet cushions, with a piped seam and a number sewn onto each one.
function pad(ctx: Surface, i: number, smooth: boolean) {
  const [light, base, side] = fabrics[i]
  const { rect, ellipse } = pixels(ctx)
  function layer(fill: string | CanvasGradient, y: number, w: number, h: number) {
    if (!smooth) return ellipse(fill as string, 32, y, w, h)
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.ellipse(32, y, w, h, 0, 0, Math.PI * 2)
    ctx.fill()
  }
  layer("#5d334955", 25, 29, 9)
  layer(smooth ? side : ink, 19, 30, 13)
  layer(side, 19, 28, 11)
  layer(light, 16, 29, 12)
  if (smooth) {
    const velvet = ctx.createLinearGradient(0, 3, 5, 27)
    velvet.addColorStop(0, light)
    velvet.addColorStop(0.55, base)
    velvet.addColorStop(1, side)
    layer(velvet, 15, 29, 12)
  } else {
    layer(base, 15, 28, 11)
    layer(light, 11, 22, 6)
    layer(base, 14, 21, 6)
  }
  for (const x of [-18, -12, 12, 18]) rect(paper, 31 + x, Math.abs(x) < 15 ? 23 : 21, 3, 1)
  for (let j = 0; j < 15; j++) {
    if (stitches[i][j] === "0") continue
    const x = 28 + (j % 3) * 3,
      y = 9 + Math.floor(j / 3) * 3
    rect(side, x, y + 1, 3, 3)
    rect(paper, x, y, 3, 3)
  }
}

export function padIcon(ctx: Surface) {
  ctx.save()
  ctx.translate(0, 16)
  ctx.scale(0.58, 0.58)
  pad(ctx, 0, false)
  ctx.translate(31, -21)
  pad(ctx, 1, false)
  ctx.restore()
}

// Reuse a single texture strip and pose for the lifetime of the board.
export function padPainter(ctx: Surface, l: Layout, density: number, smooth: boolean) {
  const strip = document.createElement("canvas")
  strip.width = 192 * density
  strip.height = 36 * density
  const brush = strip.getContext("2d")!
  brush.scale(density, density)
  const xs = [0, 1, 2].map((i) => l.xAt(padX(i)))
  for (let i = 0; i < 3; i++) {
    pad(brush, i, smooth)
    brush.translate(64, 0)
  }
  const ground = l.toyY(padY)
  const width = Math.min(78, l.span * 0.305)
  const height = Math.min(40, Math.max(25, width * 0.57))
  const { rect, ellipse } = pixels(ctx)
  const hop = cushionHops(xs, ground - height * 0.3)
  return (m: Match, still: boolean, active: boolean, held: number) => {
    const demo = active && showing(m)
    const count = stepCount(m)
    const cue = demo ? landing(m) : -1
    const reveal = m.phase === "reveal"
    const error = reveal && !m.hit
    const contact = m.stepAt === undefined ? -1 : m.elapsed - m.stepAt
    const last = error
      ? padAt(m, m.steps ?? 0)
      : contact >= 0 && (still || contact < 260)
        ? Math.round((m.x - 44) / 76)
        : -1
    const marked = cue >= 0 ? padAt(m, cue) : last

    const pose = hop(m, still)
    for (let i = 0; i < 3; i++) {
      const x = xs[i]
      const down = marked === i
      const tap = down && contact >= 0 ? Math.max(0, 1 - contact / 190) : 0
      const pressure = still ? 0 : Math.max(held === i ? 1 : 0, down ? pose.press : 0, tap)
      const w = width * (1 + 0.06 * pressure)
      const h = height * (1 - 0.24 * pressure)
      ctx.drawImage(
        strip,
        i * 64 * density,
        0,
        64 * density,
        36 * density,
        x - w / 2,
        ground + height / 2 - h,
        w,
        h,
      )
      if (down || held === i) {
        const y = ground + height / 2 + 3
        rect(ink, x - 7, y, 15, 4)
        rect("#ffdf6d", x - 6, y + 1, 13, 2)
        rect(ink, x - 3, y + 4, 7, 2)
      }
      if (error && m.x === padX(i)) {
        for (let k = -3; k <= 3; k++) {
          rect("#94283b", x + k - 1, ground + height / 2 + 4 + k, 3, 2)
          rect("#94283b", x + k - 1, ground + height / 2 + 4 - k, 3, 2)
        }
      }
    }
    if (!demo && !reveal && active) {
      for (let i = 0; i < count; i++) {
        const x = l.centre + (i - (count - 1) / 2) * 10
        ellipse(ink, x, ground + height / 2 + 12, 3, 3)
        ellipse(i < (m.steps ?? 0) ? "#ffce51" : paper, x, ground + height / 2 + 12, 2, 2)
      }
    }
    return pose
  }
}
