import { pixels, ink, paper, drawHeart } from "./pixels"
import { floor, plant } from "./scenes"

export function corner(ctx: CanvasRenderingContext2D, drawer: boolean) {
  const { rect: r, ellipse: e } = pixels(ctx)
  r("#edada0", 0, 0, 160, 42)
  for (let x = 0; x < 160; x += 16) {
    r("#e29c95", x, 0, 8, 40)
    for (let y = 4; y < 40; y += 18) {
      r("#ffd0ba", x + 3, y, 2, 2)
      r("#ffd0ba", x + 11, y + 9, 2, 2)
    }
  }
  r("#ffdeac", 0, 39, 160, 4)
  floor(ctx, 160, 43)
  if (drawer) {
    r("#784134", 0, 17, 47, 31)
    for (const y of [19, 32]) {
      r("#bf764e", 0, y, 45, 11)
      r("#d68d60", 0, y, 43, 9)
      r("#89422e", 17, y + 4, 10, 2)
    }
    r("#ffce8e", 0, 15, 49, 3)
    plant(ctx, 27, 15, 0.58)
  } else {
    plant(ctx, 23, 46, 1.35)
    r("#9a5241", 42, 12, 25, 2)
    r("#fae7c9", 44, 0, 21, 12)
    drawHeart(pixels(ctx), 54, 0, "#da6862")
  }
  e("#8d523d", 117, 53, 39, 10)
  e("#465282", 117, 51, 39, 10)
  e("#7e9bd0", 117, 50, 38, 9)
  e(paper, 117, 50, 34, 7)
  e("#648aca", 117, 50, 32, 6)
}

export type Tool = "towel" | "scoop" | "loaded" | "bag"

export function drawTool(ctx: CanvasRenderingContext2D, tool: Tool) {
  const brush = pixels(ctx)
  const { rect: r, ellipse: e } = brush
  ctx.clearRect(0, 0, 40, 32)
  if (tool === "towel") {
    r(ink, 3, 11, 32, 16)
    r(ink, 6, 6, 31, 18)
    r("#75bace", 5, 13, 28, 12)
    r("#cbf3ec", 5, 17, 28, 5)
    r("#4584a1", 5, 20, 28, 2)
    r("#376482", 7, 8, 29, 12)
    r("#b7ebe7", 7, 8, 28, 10)
    r("#fffdec", 8, 8, 26, 2)
    for (const x of [10, 30]) r("#64abba", x, 10, 2, 8)
    drawHeart(brush, 21, 9, "#df6352")
    return
  }
  if (tool === "bag") {
    for (const x of [8, 25]) {
      r(ink, x, 1, 7, 10)
      r("#add9a0", x + 2, 3, 3, 7)
    }
    r(ink, 5, 8, 30, 22)
    r("#568c77", 7, 10, 26, 18)
    r("#8ac593", 8, 13, 21, 14)
    r(ink, 3, 7, 34, 7)
    r("#41665d", 5, 8, 30, 3)
    r("#c7e39f", 5, 11, 30, 2)
    drawHeart(brush, 19, 15, paper)
    return
  }
  for (const width of [3, 1]) {
    for (let i = 0; i < 17; i++) e(width === 3 ? ink : "#ffcf6e", 19 + i, 20 - i, width, width)
  }
  e(ink, 34, 5, 5, 4)
  e("#e98059", 34, 5, 3, 3)
  e(ink, 34, 5, 1, 1)
  r(ink, 2, 16, 21, 14)
  r("#5078a6", 4, 18, 17, 10)
  r("#9bdae1", 4, 19, 17, 7)
  for (let x = 6; x <= 18; x += 4) r("#386386", x, 20, 2, 4)
  if (tool === "loaded") {
    e("#724131", 12, 16, 8, 4)
    e("#ad6542", 12, 13, 6, 4)
    r("#eeaf74", 10, 11, 4, 1)
  }
}
