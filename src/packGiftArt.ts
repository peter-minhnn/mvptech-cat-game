import type { Gift } from "./guestBook"
import { ink, paper, pixels, type Point } from "./pixels"

// Paint on the caller's 32 × 32 pixel grid. Shared by the gift picker and the photo.
export function drawPackGift(ctx: CanvasRenderingContext2D, gift: Gift) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  if (gift === "fish") {
    p(ink, [
      [1, 7],
      [9, 12],
      [17, 5],
      [31, 16],
      [17, 27],
      [9, 20],
      [1, 25],
    ])
    p("#61cfe2", [
      [3, 10],
      [11, 16],
      [3, 22],
    ])
    p("#7de6ed", [
      [7, 16],
      [17, 7],
      [28, 16],
    ])
    p("#4381bb", [
      [7, 16],
      [28, 16],
      [17, 25],
    ])
    p("#b8f6fa", [
      [17, 7],
      [21, 11],
      [12, 16],
    ])
    p("#346496", [
      [12, 16],
      [18, 16],
      [15, 22],
    ])
    r(ink, 21, 13, 3, 3)
  } else if (gift === "flower") {
    for (const [x, y] of [
      [8, 13],
      [16, 8],
      [24, 13],
      [21, 23],
      [11, 23],
    ]) {
      e(ink, x, y, 7, 7)
      e("#dd5765", x, y, 5, 5)
      e("#ff9687", x, y - 1, 5, 4)
      r(paper, x - 2, y - 3, 3, 1)
    }
    e(ink, 16, 16, 7, 7)
    e("#e19334", 16, 16, 5, 5)
    e("#ffdf65", 16, 15, 5, 4)
    r(paper, 13, 13, 4, 2)
  } else {
    for (const [color, radius] of [
      [ink, 16],
      ["#c86f35", 13],
      ["#ffcf4b", 11],
    ] as const) {
      const points: Point[] = []
      for (let i = 0; i < 10; i++) {
        const d = i % 2 ? radius * 0.54 : radius
        const a = (i * Math.PI) / 5
        points.push([Math.round(16 + d * Math.sin(a)), Math.round(16 - d * Math.cos(a))])
      }
      p(color, points)
    }
    r(paper, 14, 10, 3, 2)
    for (const x of [12, 18]) r(ink, x, 15, 2, 3)
    r("#a25133", 15, 19, 2, 1)
  }
}
