import { useLayoutEffect, useRef } from "react"
import type { Sill } from "./garden"
import { pixels, ink, paper } from "./pixels"
import "./sill.css"

export function drawSill(ctx: CanvasRenderingContext2D, item: Sill) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  r(ink, 15, 0, 2, 10)
  if (item === "bell") {
    r(ink, 15, 22, 2, 12)
    e(ink, 16, 19, 12, 12)
    e("#375987", 16, 19, 10, 10)
    e("#66cce1", 16, 17, 9, 8)
    e("#abf8e9", 14, 15, 6, 5)
    e(paper, 11, 14, 2, 2)
    e(ink, 16, 25, 11, 4)
    e("#714172", 16, 25, 9, 2)
    e(ink, 16, 28, 4, 4)
    e("#ffc952", 16, 28, 3, 3)
    r("#fffca0", 15, 26, 2, 2)
    r(ink, 12, 32, 9, 14)
    r("#ce4653", 13, 33, 7, 12)
    r("#ff9e7a", 13, 33, 2, 12)
    r(paper, 14, 38, 5, 2)
    r(paper, 16, 36, 1, 6)
  } else {
    p(ink, [
      [16, 28],
      [28, 45],
      [16, 42],
      [4, 45],
    ])
    p("#df5545", [
      [16, 31],
      [25, 43],
      [16, 40],
      [7, 43],
    ])
    e(ink, 16, 22, 11, 15)
    e("#dd4c53", 16, 22, 9, 13)
    e("#ff9c63", 16, 19, 9, 10)
    e(paper, 16, 16, 8, 6)
    e(ink, 17, 16, 5, 5)
    r(paper, 14, 13, 3, 3)
    r("#ffd76b", 9, 25, 4, 2)
    r("#ffd76b", 19, 25, 4, 2)
    r(paper, 14, 28, 4, 2)
    r("#ffd76b", 14, 32, 4, 2)
    r(ink, 8, 7, 17, 4)
    r("#7de4d8", 10, 8, 13, 2)
  }
}

export default function SillCharm({ item }: { item: Sill }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.clearRect(0, 0, 32, 48)
    drawSill(ctx, item)
  }, [item])
  return <canvas aria-hidden className="sill-charm" ref={ref} width="32" height="48" />
}
