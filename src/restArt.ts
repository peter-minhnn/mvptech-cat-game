import { pixels, paper, ink } from "./pixels"
import { floor, plant } from "./scenes"
import type { Sky } from "./room"

// A low view of the window sill, with the floor left free for both gestures.
export function restRoom(ctx: CanvasRenderingContext2D, sky: Sky) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const night = sky.light === "night"
  r(night ? "#807697" : "#eda79b", 0, 0, 192, 54)
  for (let x = 0; x < 192; x += 16) {
    r(night ? "#746a8d" : "#e09b91", x, 0, 8, 54)
    for (let y = 3; y < 52; y += 16) {
      r(night ? "#a59bb7" : "#ffccad", x + 3, y, 2, 2)
      r(night ? "#a59bb7" : "#ffccad", x + 11, y + 8, 2, 2)
    }
  }
  r(night ? "#bd92a2" : "#ffddb1", 0, 51, 192, 5)
  floor(ctx, 192, 56, night)
  r("#8c4f3d", 10, 0, 51, 42)
  r(paper, 12, 0, 47, 40)
  r(night ? "#353b69" : sky.rain ? "#6a81ac" : "#90d2ee", 15, 0, 41, 37)
  if (!sky.rain) e("#ffe284", 45, 8, 6, 6)
  for (const [x, y, w] of [
    [21, 23, 8],
    [33, 28, 7],
    [47, 18, 9],
  ]) {
    r(night ? "#464673" : sky.rain ? "#495d86" : "#72b183", x - w + 2, y, w * 2 - 3, 37 - y)
    r(night ? "#ffbf78" : "#ffe5b5", x, y + 4, 2, 3)
  }
  if (sky.rain)
    for (const x of [16, 22, 31, 38, 43, 51]) {
      const y = (x * 7) % 28
      r("#9bd1ec", x, y, 1, 5)
      r("#c0e1f3", x - 1, y + 5, 1, 3)
    }
  r(paper, 34, 0, 3, 40)
  r(paper, 14, 13, 44, 3)
  r("#a65c48", 7, 42, 57, 2)
  r("#fbe0ac", 7, 39, 57, 3)
  plant(ctx, 24, 39, 0.9, night)
  // Books, a little wooden clock and a trailing vine.
  r("#93523b", 132, 27, 54, 4)
  r("#ffcf90", 132, 26, 54, 2)
  for (const [i, color] of ["#c64c45", "#f6c35c", "#527799"].entries()) {
    r(color, 136 + i * 5, 11 + i * 2, 5, 15 - i * 2)
    r(paper, 137 + i * 5, 14 + i * 2, 3, 1)
  }
  e("#8f493f", 163, 17, 9, 9)
  e(paper, 163, 17, 7, 7)
  r(ink, 163, 12, 1, 6)
  r(ink, 163, 17, 4, 1)
  r("#ab4941", 162, 16, 2, 2)
  r("#8e553c", 175, 18, 9, 8)
  r("#ef9a6a", 174, 17, 11, 3)
  r("#396250", 184, 13, 2, 24)
  for (const [x, y] of [
    [176, 13],
    [182, 10],
    [187, 15],
    [182, 20],
    [187, 25],
    [182, 30],
    [186, 36],
  ]) {
    e("#365342", x, y, 4, 4)
    e("#659e57", x, y - 1, 3, 3)
    r("#acc865", x - 2, y - 2, 2, 3)
  }
  p(night ? "#aaaaf220" : "#fff4b73d", [
    [15, 56],
    [55, 56],
    [120, 128],
    [40, 128],
  ])
}
