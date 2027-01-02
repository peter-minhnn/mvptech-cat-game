import { useLayoutEffect, useRef } from "react"
import { pixels } from "./pixels"

// Scene units are virtual pixels. Keep the stage height fixed so a wider
// window reveals more of the neighbourhood instead of stretching the kitten.
export function Scene({ draw }: { draw: (ctx: CanvasRenderingContext2D, width: number) => void }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = ref.current!
    let renderedWidth = -1
    const render = () => {
      const width = Math.round((270 * canvas.clientWidth) / Math.max(1, canvas.clientHeight))
      if (width === renderedWidth) return
      renderedWidth = width
      canvas.width = width
      canvas.height = 270
      const ctx = canvas.getContext("2d")!
      draw(ctx, width)
    }
    const observer = new ResizeObserver(render)
    observer.observe(canvas)
    render()
    return () => observer.disconnect()
  }, [draw])
  return <canvas className="scene" aria-hidden ref={ref} />
}

function dice() {
  let seed = 73651
  return (n: number) => {
    seed = (seed * 16807) % 2147483647
    return Math.floor((seed / 2147483647) * n)
  }
}
export function floor(ctx: CanvasRenderingContext2D, w: number, y: number, evening = false) {
  const { rect: r } = pixels(ctx),
    rnd = dice()
  const [gap, hi, lo, ...wood] = evening
    ? ["#302039", "#af6271", "#6a3a56", "#88475a", "#774357", "#905269"]
    : ["#ae7548", "#f5c386", "#bf8759", "#d9a36b", "#d19b65", "#e1ac74"]
  r(gap, 0, y, w, 270 - y)
  for (let j = y; j < 270; j += 10) {
    for (let i = -rnd(49); i < w; i += 53) {
      r(wood[rnd(3)], i, j, 52, 9)
      r(hi, i, j, 52)
      r(lo, i + 4 + rnd(15), j + 4, 3 + rnd(14))
      r(lo, i + 33, j + 6, 9)
      r(hi, i + 24, j + 7, 8)
    }
  }
}
export function plant(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, night = false) {
  const grid = pixels(ctx)
  const unit = (i: number) => Math.round(i * size)
  const r = (color: string, px: number, py: number, width: number, height: number) =>
    grid.rect(color, unit(px), unit(py), unit(px + width) - unit(px), unit(py + height) - unit(py))
  const e = (color: string, px: number, py: number, rx: number, ry: number) =>
    grid.ellipse(color, unit(px), unit(py), unit(rx), unit(ry))
  const [a, b, c, pot, rim] = night
    ? ["#192440", "#21516a", "#418694", "#8d4857", "#de795e"]
    : ["#3c704b", "#60924e", "#96c668", "#577bb8", "#779ad4"]
  ctx.save()
  ctx.translate(x, y)
  r(a, -1, -21, 2, 16)
  for (const [xx, yy] of [
    [-6, -17],
    [4, -18],
    [0, -22],
    [-4, -12],
    [6, -11],
  ]) {
    e(a, xx, yy, 4, 5)
    r(b, xx - 2, yy - 4, 4, 7)
    r(c, xx - 2, yy - 4, 2, 4)
    r(a, Math.min(0, xx), yy + 3, Math.abs(xx), 2)
  }
  r(pot, -6, -9, 12, 9)
  r(rim, -7, -10, 14, 3)
  ctx.restore()
}
