import { ink, paper, pixels, drawHeart } from "./pixels"
import { floor, plant } from "./scenes"

// Fixed 224 × 128 stage. The cat and finger trail live on separate transparent layers.
export function drawPracticeRoom(
  ctx: CanvasRenderingContext2D,
  rain: boolean,
  print: boolean,
  showRug = true,
) {
  const brush = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = brush
  r(rain ? "#817ba7" : "#f0aea0", 0, 0, 224, 92)
  for (let x = 0; x < 224; x += 16) {
    r(rain ? "#756e9c" : "#e6a092", x, 0, 8, 90)
    for (let y = 4 + (x % 32); y < 90; y += 27) r(rain ? "#a69bc2" : "#ffcfb2", x + 3, y, 2, 2)
  }
  floor(ctx, 224, 91, rain)
  r(rain ? "#c98a92" : "#ffe2b8", 0, 87, 224, 4)

  // Curtains frame a view of the rooftops.
  r("#95534b", 12, 12, 53, 62)
  r(paper, 13, 13, 51, 59)
  r(rain ? "#49578c" : "#95d0e5", 16, 16, 45, 51)
  if (rain) {
    e("#ffe59a", 45, 28, 7, 7)
    e("#49578c", 48, 25, 6, 6)
    for (let i = 0; i < 17; i++) r("#9dcffa", 18 + ((i * 13) % 40), 16 + ((i * 7) % 32), 1, 4)
  } else {
    e("#ffdd65", 45, 29, 8, 8)
    r("#fff6bd", 41, 23, 6, 2)
    r(paper, 21, 32, 16, 4)
    r(paper, 26, 29, 7, 4)
  }
  for (let i = 0; i < 4; i++) {
    const x = 16 + i * 11,
      y = 50 - (i % 2) * 6
    r(rain ? "#333e6c" : "#ffe1ba", x, y, 12, 67 - y)
    p(rain ? "#252e52" : "#b7584d", [
      [x, y],
      [x + 6, y - 6],
      [x + 12, y],
    ])
    r(rain ? "#ffc95a" : "#7095ac", x + 4, y + 3, 4, 5)
  }
  r(paper, 37, 13, 3, 56)
  r(paper, 14, 39, 49, 3)
  r("#96504b", 8, 10, 61, 3)
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.translate(side === 1 ? 10 : 67, 13)
    ctx.scale(side, 1)
    for (let i = 0; i < 54; i++) {
      const w = Math.round(7 + Math.abs(i - 34) * 0.29)
      r("#39598a", 0, i, w, 1)
      r("#557ec1", 2, i, w - 4, 1)
      r("#789ad8", 4, i, 2, 1)
    }
    r("#ffce63", 0, 33, 10, 4)
    ctx.restore()
  }
  r(paper, 9, 67, 59, 4)
  if (print) {
    e("#e27c83", 48, 54, 5, 4)
    for (let i = -1; i <= 1; i++) e("#ffaea8", 48 + i * 4, 47 + Math.abs(i), 1, 2)
  }
  plant(ctx, 29, 96, 0.98, rain)
  // A line of pennants, a shelf of books and the cat's favourite toy.
  for (let i = 0; i < 8; i++) {
    const x = 64 + i * 13,
      y = Math.round(5 * Math.sin((i * Math.PI) / 7))
    r(ink, x, y, 13)
    p(["#ffda6d", "#6c91ca", "#d65d5c", "#68ada3"][i % 4], [
      [x + 1, y + 1],
      [x + 11, y + 1],
      [x + 6, y + 9],
    ])
  }
  r("#914842", 169, 54, 48, 4)
  r("#ffdda2", 169, 53, 48, 2)
  for (let i = 0; i < 3; i++) {
    const y = 38 - i * 2
    r(["#5579bc", "#cf5b4e", "#fed073"][i], 174 + i * 5, y, 4, 53 - y)
    r(paper, 175 + i * 5, y + 3, 2, 2)
  }
  plant(ctx, 203, 53, 0.8, rain)
  r(ink, 170, 81, 32, 12)
  r("#c37d4e", 171, 82, 30, 10)
  r("#f4c77c", 169, 79, 34, 4)
  r("#894a3e", 183, 85, 6, 3)
  e(ink, 182, 73, 7, 7)
  e("#9367b7", 182, 73, 6, 6)
  r("#dfb5ee", 178, 72, 7, 2)
  r("#dfb5ee", 181, 69, 5, 2)
  drawHeart(brush, 195, 68, "#d34953")
  if (!showRug) return
  // A braided rug with a cream border.
  for (const [color, width, height] of [
    ["#854955", 77, 15],
    ["#387478", 76, 14],
    ["#73b4aa", 71, 13],
    [paper, 67, 12],
    ["#64a69e", 64, 10],
  ] as const)
    e(color, 112, 108, width, height)
  e("#407b7e", 112, 109, 34, 5)
}
