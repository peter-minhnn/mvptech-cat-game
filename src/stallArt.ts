import { ink, paper, pixels } from "./pixels"

type Surface = CanvasRenderingContext2D
const garnet = "#a73a50",
  cream = "#ffe59a",
  red = "#ec625b",
  gold = "#ffbd4b",
  wood = "#824038"

export function drawJug(ctx: Surface) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  e("#432b4955", 23, 43, 19, 3)
  for (const [c, w] of [
    [ink, 10],
    ["#67c3c0", 8],
    [wood, 4],
  ] as const)
    e(c, 36, 23, w, w + 2)
  p(ink, [
    [0, 9],
    [9, 10],
    [37, 7],
    [34, 23],
    [38, 38],
    [32, 43],
    [12, 43],
    [7, 38],
    [10, 22],
  ])
  p("#35929d", [
    [4, 11],
    [34, 10],
    [31, 24],
    [35, 37],
    [31, 40],
    [13, 40],
    [10, 36],
    [13, 20],
  ])
  r("#66d4ce", 14, 14, 13, 24)
  r("#b0ecde", 15, 16, 3, 17)
  e(ink, 22, 10, 15, 6)
  e(cream, 22, 10, 12, 4)
  e(paper, 21, 9, 8, 2)
  e("#ed6057", 24, 28, 4, 4)
  e(gold, 24, 28, 2, 2)
}

export function drawStove(ctx: Surface) {
  const { rect: r, ellipse: e } = pixels(ctx)
  r("#65333b", 5, 15, 92, 38)
  r(ink, 4, 11, 92, 39)
  r("#287181", 7, 13, 86, 34)
  r("#50afa8", 7, 13, 86, 27)
  r("#91dfc7", 10, 15, 80, 3)
  for (const x of [14, 86]) {
    e(ink, x, 42, 4, 4)
    e(gold, x, 41, 2, 2)
  }
  for (let i = 0; i < 3; i++) r(ink, 44 + i * 6, 43, 3, 2)
  r(ink, -22, 18, 44, 10)
  r(wood, -20, 20, 32, 6)
  r("#f49e59", -19, 20, 26, 2)
  e(ink, 50, 23, 37, 22)
  e("#72637b", 50, 20, 37, 21)
  e(ink, 50, 20, 34, 19)
  e("#403649", 50, 20, 32, 17)
}
export function market(ctx: Surface) {
  const { rect: r, ellipse: e } = pixels(ctx)
  r("#383668", 0, 0, 288, 109)
  for (let i = 0; i < 55; i++) {
    const x = (i * 43) % 288,
      y = 22 + ((i * i) % 53)
    r(cream, x, y, 2)
    if (i % 5 === 0) r(cream, x, y - 1, 1, 3)
  }
  for (let i = 0; i < 14; i++) {
    const x = i * 22,
      y = 63 + 13 * Math.sin(i * 4)
    r("#575280", x, y, 22, 56)
    r("#443760", x, y, 22, 4)
    for (let j = 0; j < 4; j++)
      r((j + i) % 3 ? gold : "#94719b", x + 4 + (j % 2) * 8, y + 8 + 12 * Math.floor(j / 2), 5, 7)
  }
  r("#7c566c", 0, 88, 288, 18)
  r("#cd7871", 0, 88, 288, 3)
  for (let x = 0; x < 288; x += 12) r("#562f52", x, 92, 3, 12)
  for (const x of [11, 276]) {
    r(ink, x - 6, 16, 13, 90)
    r(wood, x - 4, 20, 9, 85)
    r("#d97650", x - 4, 20, 3, 82)
    r(gold, x, 20, 2, 40)
    r(ink, x - 6, 41, 13, 34)
    e(ink, x, 57, 11, 14)
    e(red, x, 57, 9, 13)
    e("#ff9c61", x, 57, 6, 13)
    e(cream, x, 57, 3, 8)
    r(gold, x - 3, 71, 7, 3)
    r(gold, x, 74, 2, 6)
  }
  for (let x = 0; x < 288; x += 2) {
    const y = 19 + Math.sin((Math.PI * x) / 288) * 12
    r(ink, x, y, 2, 2)
    if (x % 24 === 0) {
      e("#efb35540", x, y + 3, 7, 7)
      e(gold, x, y + 3, 3, 3)
      e(paper, x, y + 2, 2, 2)
    }
  }
  for (let i = 0; i < 12; i++) {
    const c = i % 2 ? red : cream
    e(ink, 12 + i * 24, 11, 13, 12)
    e(i % 2 ? garnet : "#df9860", 12 + i * 24, 10, 12, 11)
    e(c, 12 + i * 24, 8, 12, 10)
    r(c, i * 24, 0, 24, 10)
    r(i % 2 ? "#ff8872" : paper, i * 24, 3, 24, 3)
  }
  // Countertop with a little dish of berries and a folded towel.
  r(ink, 0, 103, 288, 77)
  for (let y = 106; y < 180; y += 15) {
    r("#b96444", 0, y, 288, 15)
    r("#db8951", 0, y, 288, 13)
    r("#ffbc71", 0, y, 288, 2)
    for (let i = 0; i < 5; i++) r("#c27543", (i * 62 + y * 7) % 288, y + 7, 15)
  }
  for (const x of [0, 210]) {
    r(wood, x, 107, 78, 8)
    r("#ffcf7a", x, 106, 78, 6)
    for (let i = 0; i < 7; i++) r("#f49b61", x + 4 + 11 * i, 108, 6, 2)
  }
  r(ink, 0, 172, 288, 8)
  r("#91463f", 0, 174, 288, 6)
  r(wood, 207, 125, 58, 41)
  r(paper, 209, 124, 54, 39)
  for (const x of [213, 218, 251, 256]) r("#f69383", x, 124, 2, 39)
  e(wood, 36, 160, 22, 4)
  e(ink, 36, 148, 20, 14)
  e("#87cace", 36, 148, 18, 12)
  e(ink, 36, 143, 21, 9)
  e("#fff3d7", 36, 143, 19, 7)
  for (const [x, y] of [
    [26, 142],
    [43, 138],
    [35, 132],
    [34, 145],
    [49, 144],
  ]) {
    e(garnet, x, y, 6, 6)
    e(red, x, y - 1, 5, 4)
    r(paper, x - 3, y - 2, 2, 2)
    r("#478254", x - 2, y - 7, 5, 3)
  }
}
