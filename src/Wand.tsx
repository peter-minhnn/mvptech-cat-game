import { useLayoutEffect, useRef } from "react"
import { ink, paper, pixels, modelSprite, type Point } from "./pixels"

type Surface = CanvasRenderingContext2D

// Paint the tapered cane, thread and bindings on the same grid as the fur.
export function strand(
  ctx: Surface,
  point: (t: number) => Point,
  color: string,
  size = 1,
  start = 0,
  end = 1,
) {
  const { rect } = pixels(ctx)
  const [x0, y0] = point(start),
    [x1, y1] = point(end)
  if (modelSprite) {
    ctx.save()
    ctx.strokeStyle = color
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.lineWidth = size
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    const segments = Math.ceil(24 * (end - start))
    for (let i = 1; i < segments; i++) {
      const [x, y] = point(start + ((end - start) * i) / segments)
      ctx.lineTo(x, y)
    }
    ctx.lineTo(x1, y1)
    ctx.stroke()
    ctx.restore()
    return
  }
  const count = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 12
  for (let i = 0; i <= count; i++) {
    const [x, y] = point(start + ((end - start) * i) / count)
    rect(color, x - Math.floor(size / 2), y - Math.floor(size / 2), size, size)
  }
}

function cane(ctx: Surface, tip: Point, handle: Point, bend: number) {
  const [x, y] = tip
  const [u, v] = handle
  const path = (t: number): Point => [x + (u - x) * t, y + (v - y) * t - 4 * bend * t * (1 - t)]
  strand(ctx, path, ink, 4)
  strand(ctx, path, ink, 6, 0.58)
  strand(ctx, path, "#ad583c", 3)
  strand(ctx, path, "#e8944c", 2)
  strand(ctx, (t) => [path(t)[0], path(t)[1] - 1], "#ffda89")
  for (const t of [0.16, 0.48, 0.7]) {
    strand(ctx, path, ink, 6, t, t + 0.04)
    strand(ctx, path, "#ffce5c", 4, t, t + 0.034)
  }
  strand(ctx, path, ink, 10, 0.76)
  strand(ctx, path, "#236578", 8, 0.77)
  strand(ctx, path, "#449e9e", 6, 0.77)
  for (let i = 0; i < 5; i++) {
    const t = 0.78 + 0.046 * i
    strand(ctx, path, "#1e4a62", 6, t, t + 0.009)
    strand(ctx, path, "#91e1cb", 3, t, t + 0.006)
  }
  for (const t of [0.75, 0.975]) {
    strand(ctx, path, ink, 11, t, t + 0.021)
    strand(ctx, path, "#ed9a3f", 9, t, t + 0.021)
    strand(ctx, path, "#ffe28b", 7, t, t + 0.011)
  }
  if (modelSprite) {
    ctx.save()
    ctx.lineWidth = 1.5
    ctx.strokeStyle = "#763b40"
    ctx.fillStyle = "#ffcd6c"
    ctx.beginPath()
    ctx.arc(x, y + 1, 3.4, 0, Math.PI * 2)
    ctx.fill()
    ctx.stroke()
    ctx.restore()
    return
  }
  const { ellipse: e } = pixels(ctx)
  e(ink, x, y + 1, 4, 4)
  e("#ffbe52", x, y + 1, 3, 3)
  e(ink, x, y + 1, 1, 1)
}

// The vanes have asymmetric edges, pale shafts and little notches.
export function plume(ctx: Surface, x: number, y: number, sway = 0) {
  const feathers = modelSprite?.("plume")
  if (feathers) {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(-sway * 0.035)
    ctx.drawImage(feathers, -21, -11, 42, 42)
    ctx.restore()
    return
  }
  const { ellipse: e, rect: r, poly: p } = pixels(ctx)
  ctx.save()
  ctx.translate(Math.round(x), Math.round(y))
  function feather(tip: number, dy: number, bow: number, shade: string, base: string, light: string) {
    const edge = (t: number) => tip * t + Math.sin(t * Math.PI) * bow + t * sway
    for (let j = 0; j <= dy; j++) {
      const t = j / dy,
        a = edge(t)
      const b = Math.round(Math.sin(Math.PI * t) ** 0.78 * 5)
      const notch = j === dy - 7 || j === dy - 8 || j === Math.floor(dy * 0.45) ? 2 : 0
      const left = b + (t > 0.2 && t < 0.65 ? 1 : 0)
      const right = Math.max(0, b - notch)
      r(ink, a - left - 1, j, left + right + 3)
      if (b) {
        r(shade, a - left, j, left + right + 1)
        r(base, a - left + 1, j, left + Math.max(0, right - 2))
        if (b >= 4 && j % 6 > 1) r(light, a - left + 1, j, 2)
        r(light, a, j, 1)
      }
    }
  }
  feather(-16, 19, -3, "#247087", "#43b8ad", "#a3f4d8")
  feather(15, 21, 3, "#bd5d32", "#ffa745", "#fff2a0")
  feather(-4, 28, 4, "#ac3855", "#ed5766", "#ffbc9f")
  p(ink, [
    [-3, 1],
    [-12, -5],
    [-14, 4],
    [-10, 8],
    [0, 4],
    [9, 8],
    [13, 4],
    [11, -5],
    [2, 1],
  ])
  for (const sign of [-1, 1]) {
    ctx.save()
    ctx.scale(sign, 1)
    p("#d8425c", [
      [0, 2],
      [10, -3],
      [11, 4],
      [8, 6],
      [0, 3],
    ])
    r("#ff978c", 7, 0, 3, 3)
    ctx.restore()
  }
  r(ink, -3, -10, 7, 8)
  r("#51c7bf", -2, -9, 5, 7)
  r(paper, -2, -8, 2, 4)
  e(ink, 0, -2, 6, 6)
  e("#f09828", 0, -2, 5, 5)
  e("#ffda57", -1, -3, 4, 4)
  r(paper, -3, -6, 3, 2)
  r("#9b452d", -4, -1, 9)
  r(ink, -1, -1, 3, 3)
  ctx.restore()
}

export function fishingRod(
  ctx: Surface,
  w: number,
  x: number,
  y: number,
  t: number,
  swing = 0,
  held = false,
) {
  const wave = Math.sin(t / 320)
  const tipX = Math.min(w - Math.min(96, w * 0.54), x + Math.min(26, w * 0.12)) + wave * 2 - swing * 0.35
  const tipY = Math.max(49, y - 71 + Math.sin(t / 480) * 2 + (held ? 3 : 0))
  const line = (u: number): Point => [
    tipX + (x - tipX) * u + Math.sin(Math.PI * u) * (held ? -swing * 0.55 : 4 + wave * 2 - swing),
    tipY + (y - tipY - (modelSprite ? 1 : 9)) * u,
  ]
  strand(ctx, line, ink, 2)
  strand(ctx, line, "#ffdea2", 1)
  cane(
    ctx,
    [tipX, tipY],
    [w + 1, tipY + Math.min(67, (w - tipX) * 0.53)],
    8 + (held ? 3 : 0) + Math.abs(swing) * 0.4,
  )
  plume(ctx, x, y, modelSprite ? wave * 3 + swing : Math.round(wave * 3 + swing))
}

export function smallWand(ctx: Surface) {
  cane(ctx, [23, 15], [102, 5], 1)
  strand(ctx, (t) => [23 - 4 * t, 16 + 10 * t], ink, 2)
  plume(ctx, 19, 33)
}

export function CarriedWand() {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => smallWand(ref.current!.getContext("2d")!), [])
  return <canvas ref={ref} width={112} height={64} className="carried-wand" aria-hidden />
}
