import { useLayoutEffect, useRef } from "react"
import type { Bedding } from "./game"
import { pixels, ink, paper, modelSprite, drawProp } from "./pixels"

function draw(ctx: CanvasRenderingContext2D, item: Bedding, morning: boolean) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  ctx.clearRect(0, 0, 48, 28)
  if (item === "blanket") {
    // Two folds with a stitched edge and loose tassels.
    r(ink, 2, 10, 42, 15)
    r("#29656b", 4, 12, 38, 11)
    r("#82d8c2", 4, 14, 38, 7)
    r(paper, 4, 17, 38, 2)
    r(ink, 5, 4, 40, 14)
    r("#41928b", 7, 6, 36, 10)
    r("#85dbc2", 7, 6, 36, 8)
    r("#c4f4d7", 8, 6, 33, 2)
    for (const x of [10, 38]) {
      r(paper, x, 6, 2, 10)
      r("#f2bc65", x, 14, 2, 2)
    }
    for (let x = 6; x <= 40; x += 4) r("#ffedbd", x, 21, 2, x % 8 === 2 ? 5 : 3)
    if (morning) {
      e("#235765", 25, 13, 5, 3)
      for (const [x, y] of [
        [18, 10],
        [22, 7],
        [28, 7],
        [32, 10],
      ])
        e("#235765", x, y, 1, 1)
    } else {
      for (const i of [-1, 1]) {
        e(paper, 25 + i * 4, 10, 3, 2)
        e(paper, 25, 10 + i * 3, 2, 2)
      }
      e("#ee9c44", 25, 10, 2, 2)
    }
    return
  }
  // Quilted cushion. The corners curl into two ears overnight.
  if (morning)
    for (const side of [1, -1]) {
      ctx.save()
      if (side === -1) {
        ctx.translate(48, 0)
        ctx.scale(-1, 1)
      }
      p(ink, [
        [5, 14],
        [6, 0],
        [10, 0],
        [21, 10],
      ])
      p("#f19880", [
        [7, 13],
        [8, 2],
        [17, 10],
      ])
      p("#c05859", [
        [9, 10],
        [9, 5],
        [14, 10],
      ])
      ctx.restore()
    }
  e(ink, 24, 15, 22, 11)
  e("#bd5550", 24, 15, 20, 10)
  e("#ef806b", 24, 14, 20, 8)
  e("#ffb793", 24, 12, 19, 7)
  for (let x = 10; x <= 38; x += 7) r("#ff997a", x, 8, 2, 8)
  r("#ffcf9b", 9, 10, 31, 2)
  for (const x of [4, 40]) {
    r(ink, x, 19, 5, 4)
    r("#f99171", x + 1, 18, 3, 3)
    r(paper, x + 3 * (x === 4 ? 1 : 0), 16, 2, 1)
  }
  r("#ffeed0", 13, 7, 10, 1)
  r("#ffeed0", 11, 8, 3, 1)
  e("#cb6556", 24, 13, 4, 2)
  e("#ffedb2", 24, 12, 2, 1)
}

export default function BeddingArt({ item, morning = false }: { item: Bedding; morning?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const scale = modelSprite ? 3 : 1
  useLayoutEffect(() => {
    const ctx = canvas.current!.getContext("2d")!
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    if (!drawProp(ctx, item === "blanket" ? "towel" : "pillow", 48, 28, 0.97)) draw(ctx, item, morning)
    else if (morning) {
      if (item === "blanket") {
        const stamp = modelSprite?.("pink")
        if (stamp) ctx.drawImage(stamp, 19, 6, 10, 10)
      } else
        for (const x of [10, 38]) {
          ctx.fillStyle = "#ffab83"
          ctx.beginPath()
          ctx.moveTo(x - 4, 9)
          ctx.lineTo(x, 1)
          ctx.lineTo(x + 5, 9)
          ctx.fill()
        }
    }
  }, [item, morning, scale])
  return <canvas aria-hidden width={48 * scale} height={28 * scale} ref={canvas} />
}
