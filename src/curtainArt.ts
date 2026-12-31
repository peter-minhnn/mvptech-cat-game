import { paper, pixels } from "./pixels"
import { floor, plant } from "./scenes"

// A close view of the same room. All moving layers use the same 192 x 128 grid.
export function morning(ctx: CanvasRenderingContext2D, rain: boolean) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  r(rain ? "#bd98a3" : "#f4ac9b", 0, 0, 192, 84)
  for (let x = 0; x < 192; x += 16) {
    r(rain ? "#b88e99" : "#e69a8d", x, 0, 8, 84)
    for (let y = 3; y < 80; y += 16) {
      r("#ffceb1", x + 3, y, 2, 2)
      r("#ffceb1", x + 11, y + 8, 2, 2)
    }
  }
  r("#ffdfb1", 0, 81, 192, 5)
  floor(ctx, 192, 86)
  r("#90523f", 13, 8, 132, 69)
  r(paper, 15, 10, 128, 65)
  ctx.save()
  ctx.beginPath()
  ctx.rect(18, 12, 122, 59)
  ctx.clip()
  r(rain ? "#7894bc" : "#8dd7ed", 18, 12, 122, 59)
  r(rain ? "#a3b9d2" : "#b5e8f5", 18, 37, 122, 27)
  if (!rain) {
    e("#fff3a2", 49, 30, 11, 11)
    e("#ffce54", 49, 30, 9, 9)
    r("#ffef85", 43, 25, 4, 2)
  }
  for (const [x, y] of [
    [29, 31],
    [93, 22],
    [124, 36],
  ]) {
    const cloud = rain ? "#c6d1df" : paper
    e(cloud, x, y, 5, 3)
    e(cloud, x + 6, y - 2, 6, 5)
    e(cloud, x + 13, y, 5, 3)
    r(cloud, x - 5, y + 1, 24, 3)
  }
  for (const [x, y] of [
    [34, 53],
    [72, 50],
    [116, 47],
  ]) {
    e(rain ? "#65869d" : "#82bc89", x, y + 21, 27, 27)
  }
  for (const [x, y] of [
    [32, 55],
    [61, 50],
    [112, 54],
  ]) {
    r("#844638", x - 10, y - 7, 4, 8)
    r("#ffe8b7", x - 12, y + 1, 24, 18)
    p(rain ? "#93565b" : "#cd5c48", [
      [x - 16, y + 3],
      [x, y - 10],
      [x + 16, y + 3],
    ])
    r("#893e3a", x - 15, y + 2, 31, 2)
    for (const dx of [-8, 3]) {
      r(rain ? "#eea04c" : "#608397", x + dx, y + 7, 5, 6)
      r(rain ? "#ffe494" : "#aad8db", x + dx, y + 8, 4, 4)
    }
  }
  for (let x = 23; x < 141; x += 11) {
    e(rain ? "#426576" : "#528657", x, 71, 8, 6 + (x % 5))
    e(rain ? "#638793" : "#80b95c", x - 2, 68, 5, 4)
  }
  if (rain)
    for (let x = 23; x < 136; x += 9) {
      const y = 15 + ((x * 13) % 44)
      r("#e5f9ff", x, y, 1, 5)
      r("#bae8ff", x - 1, y + 5, 1, 3)
    }
  ctx.restore()
  for (const x of [56, 98]) {
    r("#986145", x, 12, 6, 60)
    r(paper, x, 12, 5, 60)
  }
  r("#976547", 18, 38, 122, 6)
  r(paper, 18, 38, 122, 5)
  r(paper, 15, 71, 129, 5)
  r("#964f39", 9, 76, 141, 4)
  r("#ffdb95", 9, 74, 141, 3)
  r("#93523b", 152, 56, 38, 4)
  r("#ffcf90", 152, 55, 38, 2)
  plant(ctx, 171, 55, 1.3, false)
  r("#773e38", 6, 5, 148, 3)
  r("#d3814f", 6, 4, 148, 2)
  for (const x of [6, 154]) {
    e("#924733", x, 6, 3, 3)
    e("#ffcd65", x, 5, 2, 2)
  }
}

// Seam, cotton folds, woven dots and a stepped hem.
export function cloth(ctx: CanvasRenderingContext2D) {
  const { rect: r } = pixels(ctx)
  for (let x = 0; x < 128; x += 16) {
    r("#245565", x, 4, 16, 66)
    r("#245565", x + 1, 68, 14, 4)
    r("#328084", x + 1, 4, 13, 65)
    r("#5eb6ab", x + 3, 4, 9, 66)
    r("#89d7be", x + 4, 5, 3, 63)
    r("#ffdb70", x + 1, 61, 13, 2)
    r("#ffeaaa", x + 2, 65, 11, 2)
    r("#89472f", x + 4, 0, 7, 6)
    r("#ffcc66", x + 5, 1, 5, 5)
    for (let y = 13; y < 58; y += 18) {
      r("#c2f3d6", x + 8, y, 2, 2)
      r("#c2f3d6", x + 3, y + 9, 2, 2)
    }
  }
}

export function cord(ctx: CanvasRenderingContext2D) {
  const { rect: r, ellipse: e } = pixels(ctx)
  r("#894330", 8, 0, 3, 34)
  r("#ffda75", 8, 0, 2, 34)
  e("#82432c", 9, 39, 7, 7)
  e("#ffbc4d", 9, 39, 6, 6)
  e(paper, 7, 37, 2, 2)
  r("#b14336", 5, 45, 9, 4)
  r("#ffe175", 6, 45, 7, 2)
  r("#8a3934", 3, 49, 13, 10)
  r("#e86040", 4, 49, 11, 8)
  for (const x of [5, 9, 13]) r("#ffa955", x, 49, 2, 7)
}
