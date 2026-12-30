import { ink, paper, pixels } from "./pixels"
import { guestFor } from "./gardenVisit"
import type { Flower } from "./garden"

// Two 48 × 40 pixel frames. Feet and antennae share a baseline across poses.
export function drawGuest(ctx: CanvasRenderingContext2D, flower: Flower, flap = false) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  ctx.save()
  ctx.translate(24, 0)
  if (guestFor(flower).kind === "butterfly") {
    for (const side of [-1, 1]) {
      ctx.save()
      ctx.scale(side, 1)
      const x = flap ? 7 : 13
      const y = flap ? 12 : 15
      for (const [i, c] of [ink, "#266498", "#58cada"].entries()) {
        const d = i * 2
        p(c, [
          [1, y + 6 + d],
          [x - 4, 5 + d],
          [x + 5, 3 + d],
          [x + 9 - d, 7 + d],
          [x + 9 - d, y],
          [x + 6 - d, y + 5],
          [2, 28 - d],
        ])
      }
      e(ink, x - 3, 27, flap ? 5 : 8, 9)
      e("#28629b", x - 3, 27, flap ? 3 : 6, 7)
      e("#83e3df", x - 3, 25, flap ? 2 : 4, 4)
      r("#f8ca54", x - 4, 28, 3, 3)
      r(paper, x, 10, 4, 4)
      r("#a6fff2", x - 4, 15, 5, 3)
      r(paper, x + 4, 16, 2, 2)
      r(ink, 1, 13, 2, 6)
      r(ink, 3, 11, 2, 3)
      r(ink, 4, 9, 3, 3)
      ctx.restore()
    }
    e(ink, 0, 27, 3, 10)
    e(ink, 0, 20, 4, 4)
    r("#ffd156", -1, 24, 3, 7)
    r(paper, -2, 18, 2, 2)
  } else {
    // Sparrow facing the kitten.
    for (const x of [-6, 3]) {
      r(ink, x, 31, 2, 8)
      r(ink, x - 3, 38, 5, 2)
    }
    p(ink, [
      [7, 21],
      [22, 14],
      [23, 21],
      [20, 21],
      [20, 24],
      [11, 29],
    ])
    p("#995043", [
      [9, 22],
      [21, 17],
      [18, 22],
      [10, 26],
    ])
    for (const [i, c] of [ink, "#aa5836"].entries()) {
      e(c, 0, 23, 16 - i * 2, 12 - i * 2)
      e(c, -6, 16, 13 - i * 2, 12 - i * 2)
    }
    e("#e88844", -6, 14, 10, 8)
    e("#ffcd76", -9, 11, 5, 2)
    e("#ffe2ad", -4, 23, 10, 10)
    e(paper, -8, 21, 9, 8)
    p(ink, [
      [-16, 15],
      [-24, 19],
      [-16, 22],
    ])
    r("#ffb235", -19, 18, 4, 2)
    e(ink, -11, 16, 3, 4)
    r(paper, -12, 14, 2, 2)
    r("#ef8877", -10, 21, 5, 2)
    const y = flap ? 6 : 20
    p(ink, [
      [2, 17],
      [14, y],
      [18, y + 5],
      [16, y + 9],
      [9, 29],
      [4, 28],
      [1, 24],
    ])
    p("#714039", [
      [4, 19],
      [13, y + 3],
      [16, y + 6],
      [10, 26],
      [6, 26],
      [3, 23],
    ])
    r("#ffd58e", 5, flap ? 16 : 21, 6, 2)
    r("#ed9958", 8, flap ? 13 : 24, 4, 2)
  }
  ctx.restore()
}
