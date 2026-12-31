import { paint } from "./JobCharm"
import { drawHeart, ink, paper, pixels } from "./pixels"
import { floor, plant } from "./scenes"

const wood = "#78413c",
  honey = "#db8b4b",
  gold = "#ffd459",
  red = "#d94b55"
const cream = "#ffdb96",
  blue = "#5175aa"
const rooms = [
  ["#ffce97", "#f6b983", "#ba5353"],
  ["#c1bcdf", "#b5abd5", "#5675aa"],
  ["#cbf0ef", "#a5d7df", "#479ba6"],
  ["#efa9b2", "#e798a3", "#9e5890"],
  ["#a5d8bf", "#93c9ad", "#32776f"],
  ["#ffcdad", "#f7b59c", "#cc7261"],
]

// The stamps have transparent cut-outs. Draw offscreen to preserve the wall underneath.
function stamp(ctx: CanvasRenderingContext2D, job: number, x: number, y: number, size = 48) {
  const tile = document.createElement("canvas")
  tile.width = tile.height = 24
  paint(tile.getContext("2d")!, job)
  ctx.drawImage(tile, x - size / 2, y - size, size, size)
}

// One 28 × 46 curtain. The right panel mirrors the left.
export function drawCurtain(ctx: CanvasRenderingContext2D) {
  const { rect: r } = pixels(ctx)
  for (let y = 0; y < 46; y++) {
    const w = Math.round(28 - 9 * Math.sin(y / 18))
    r("#aa444f", 0, y, w)
    r(red, 2, y, w - 4)
    r("#f77f71", 14, y, 3)
  }
}

// A 240 × 144 backdrop, repainted on a discovery. The cats move on a separate layer.
export function drawVisit(
  ctx: CanvasRenderingContext2D,
  job: number,
  step: number,
  separateCurtains = false,
) {
  const brush = pixels(ctx)
  const { rect: r, ellipse: e } = brush
  const [wall, stripe, rug] = rooms[job]
  const done = step === 3
  ctx.imageSmoothingEnabled = false
  r(wall, 0, 0, 240, 76)
  for (let x = 0; x < 240; x += 16) {
    r(stripe, x, 0, job === 2 ? 2 : 8, 76)
    if (job !== 2) for (let y = 8 + (x % 32); y < 76; y += 24) r(paper, x + 3, y, 2, 2)
  }
  r(cream, 0, 76, 240, 4)
  floor(ctx, 240, 80)
  e(wood, 120, 118, 113, 24)
  e(rug, 120, 116, 113, 24)
  e(paper, 120, 116, 106, 21)
  e(rug, 120, 116, 103, 19)
  e(wall, 120, 116, 94, 16)

  function ledge(x: number, y = 67) {
    for (const end of [x - 22, x + 17]) r(wood, end, y, 5, 9)
    r(wood, x - 29, y, 58, 5)
    r(cream, x - 29, y, 58, 2)
  }

  function windowAt(x: number) {
    r(wood, x - 30, 12, 60, 56)
    r(paper, x - 28, 14, 56, 51)
    r(job === 5 ? "#ff9e76" : "#8cd3ed", x - 25, 17, 50, 45)
    e(gold, x + 13, job === 5 ? 43 : 29, 8, 8)
    r(paper, x - 23, 30, 16, 3)
    r(paper, x - 19, 27, 7, 3)
    for (let i = 0; i < 50; i++) {
      const h = Math.round(9 + 5 * Math.sin(i / 6))
      r(i < 22 ? "#96c969" : "#579758", x - 25 + i, 62 - h, 1, h)
    }
    r(paper, x - 1, 17, 3, 45)
    r(paper, x - 25, 40, 50, 3)
    ledge(x, 65)
  }

  function basket(x: number, y: number) {
    e(wood, x, y - 21, 21, 18)
    e(wall, x, y - 21, 18, 15)
    r(wood, x - 21, y - 22, 42, 23)
    r(honey, x - 19, y - 20, 38, 19)
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 5; j++) r(cream, x - 18 + j * 7 + 2 * (i % 2), y - 18 + i * 6, 5, 3)
    r(wood, x - 24, y - 25, 48, 7)
    r("#ffb754", x - 22, y - 24, 44, 4)
  }

  function flower(x: number, y: number, color: string) {
    for (const d of [-3, 3]) {
      e(color, x + d, y, 2, 2)
      e(color, x, y + d, 2, 2)
    }
    e(gold, x, y, 2, 2)
  }

  if (job === 0) {
    windowAt(120)
    for (let x = 0; x < 240; x += 16) {
      const color = x % 32 ? paper : red
      e(wood, x + 8, 7, 8, 7)
      e(color, x + 8, 6, 8, 6)
      r(color, x, 0, 16, 8)
    }
    ledge(40)
    stamp(ctx, 0, 40, 69)
    if (!done) {
      const start = [47, 90, 173][step]
      for (let i = 0; i < 28; i++) r("#ad2645", start + i, 32 + Math.sin(i / 4) * 3, 1, 4)
    }
    r(wood, 199, 12, 3, 19)
    e(ink, 200, 59, 6, 6)
    e(honey, 200, 59, 4, 4)
    e(ink, 200, 43, 15, 15)
    e(gold, 200, 43, 13, 13)
    r(ink, 185, 43, 31, 13)
    r(gold, 187, 41, 27, 13)
    r(honey, 209, 40, 5, 14)
    r(paper, 191, 37, 3, 10)
    r(ink, 181, 53, 39, 7)
    r(cream, 183, 54, 35, 4)
    if (done) {
      for (const x of [192, 208]) {
        e(wood, x, 27, 9, 7)
        e(red, x, 27, 8, 6)
        r("#ff9f8a", x - 3, 23, 6, 2)
      }
      e(wood, 200, 27, 5, 5)
      e(gold, 200, 27, 4, 4)
    }
  } else if (job === 1) {
    ledge(40)
    stamp(ctx, 1, 40, 69)
    if (step) {
      const end = step === 1 ? 195 : 144
      for (let x = 58; x < end; x++) r("#87449c", x, 66 + Math.round(8 * Math.sin((x - 58) / 52)), 2, 3)
    }
    ledge(200)
    basket(200, 67)
    if (step === 1) r("#87449c", 183, 43, 4, 27)
    // Tufted armchair and the blanket caught under the seat.
    for (const x of [97, 137]) r(wood, x, 61, 6, 17)
    r(ink, 98, 19, 44, 49)
    r(ink, 94, 24, 52, 40)
    r("#b54358", 100, 21, 40, 44)
    r("#e77978", 96, 25, 48, 29)
    for (const x of [109, 128]) e("#a5455d", x, 35, 2, 2)
    r(ink, 88, 51, 64, 19)
    r("#b54358", 90, 53, 60, 15)
    r("#ffae8b", 102, 53, 36, 8)
    for (const x of [95, 145]) {
      e(ink, x, 50, 9, 9)
      e(red, x, 50, 7, 7)
      r("#ffae8b", x - 4, 45, 8, 3)
    }
    if (step === 2) {
      r(blue, 106, 70, 18, 7)
      r("#a5eff6", 108, 71, 14, 4)
    }
    if (done) {
      r(blue, 108, 50, 23, 28)
      r("#a5eff6", 110, 50, 18, 25)
      for (const y of [55, 68]) r(blue, 110, y, 18, 3)
      for (let x = 109; x < 132; x += 4) r(blue, x, 76, 2, 5)
    }
  } else if (job === 2) {
    for (let y = 0; y < 76; y += 16) r(stripe, 0, y, 240, 2)
    ledge(40)
    e(ink, 40, 53, 28, 15)
    e(paper, 40, 52, 26, 14)
    e(ink, 40, 46, 30, 10)
    e(paper, 40, 45, 28, 9)
    e("#62bfdc", 40, 46, 25, 7)
    for (const [x, y, s] of [
      [18, 31, 5],
      [27, 39, 8],
      [38, 43, 5],
      [59, 21, 4],
    ]) {
      e(paper, x, y, s, s)
      e("#93deef", x + 1, y + 1, s - 2, s - 2)
    }
    ledge(120)
    for (let i = 0; i < 3; i++) {
      const y = 56 - i * 11,
        x = 98 + (i === 2 && step ? -5 : i * 2)
      r(ink, x, y, 43, 12)
      r([blue, red, gold][i], x + 1, y + 1, 41, 10)
      r(paper, x + 7, y + 1, 3, 10)
      r(ink, x + 18, y + 5, 25)
    }
    ledge(200)
    stamp(ctx, 2, done ? 208 : 200, 69)
    if (step)
      for (let x = 70; x < (step === 1 ? 120 : 176); x += 22) {
        e("#6cbeda", x, 74, 4, 2)
        for (const offset of [-3, 0, 3]) e("#6cbeda", x + offset - 3, 70, 1, 1)
      }
    if (done) stamp(ctx, 2, 175, 67, 24)
  } else if (job === 3) {
    windowAt(40)
    r(wood, 6, 9, 68, 6)
    if (!separateCurtains) {
      const pull = step >= 2 ? 12 : 0
      ctx.save()
      ctx.beginPath()
      ctx.rect(8, 15, 64, 46)
      ctx.clip()
      ctx.translate(8 - pull, 15)
      drawCurtain(ctx)
      ctx.translate(64 + 2 * pull, 0)
      ctx.scale(-1, 1)
      drawCurtain(ctx)
      ctx.restore()
    }
    ledge(120)
    stamp(ctx, 3, 120, 69)
    ledge(200)
    plant(ctx, 200, 67, 1.9)
    if (step) flower(203, 21, paper)
    if (done) {
      r(wood, 73, 11, 25, 30)
      r(paper, 74, 12, 23, 28)
      r(stripe, 76, 14, 19, 18)
      drawHeart(brush, 85, 17, red)
      r(gold, 80, 9, 11, 5)
    }
  } else if (job === 4) {
    for (const x of [20, 60]) {
      e(ink, x, 60, 15, 15)
      e(paper, x, 60, 12, 12)
      e(wall, x, 60, 10, 10)
      r(paper, x - 10, 60, 21)
      r(paper, x, 50, 1, 21)
    }
    for (let i = 0; i < 21; i++) {
      r(rug, 17 + i, 60 - i, 4, 4)
      r(rug, 37 + i, 60 - i, 4, 4)
      r(ink, 29 + Math.round(i * 0.4), 40 + i, 4)
      r(ink, 52 + Math.round(i * 0.3), 40 + i, 4)
    }
    r(rug, 20, 60, 21, 4)
    r(rug, 30, 40, 25, 4)
    r(ink, 24, 35, 15, 5)
    r(ink, 52, 28, 4, 14)
    r(ink, 45, 28, 9, 4)
    e(ink, 39, 62, 5, 5)
    e(gold, 39, 62, 2, 2)
    ledge(120)
    r(wood, 97, 35, 46, 32)
    r(honey, 99, 36, 42, 29)
    r(cream, 116, 36, 8, 29)
    r(wood, 94, 30, 52, 9)
    r(gold, 96, 32, 48, 5)
    drawHeart(brush, 120, 45, red)
    ledge(200)
    basket(200, 67)
    if (step < 2) {
      const x = step ? 123 : 194
      r(wood, x - 1, 17, 18, 22)
      r(paper, x, 18, 16, 20)
      for (const y of [22, 26, 30]) r(wood, x + 3, y, 10)
    }
    if (step === 2) {
      flower(107, 25, paper)
      flower(119, 21, red)
      flower(130, 26, paper)
    }
    if (done) {
      r(wood, 52, 31, 23, 12)
      r(honey, 54, 33, 19, 8)
      flower(55, 26, paper)
      flower(62, 20, red)
      flower(69, 26, paper)
    }
  } else {
    ledge(40)
    e(ink, 40, 48, 30, 18)
    e(red, 40, 48, 28, 16)
    e(cream, 40, 45, 26, 13)
    e(honey, 40, 48, 22, 9)
    r("#fb8a79", 17, 51, 47, 10)
    r(paper, 32, 51, 17, 11)
    windowAt(120)
    if (step) for (let x = 148; x < 218; x++) r("#fff59770", x, 19 + (x - 148) * 0.3, 1, 12)
    r(wood, 199, 5, 2, 16)
    r(wood, 176, 19, 48, 46)
    r(honey, 178, 21, 44, 42)
    r(paper, 181, 24, 38, 36)
    r(blue, 184, 27, 32, 28)
    drawHeart(brush, 200, 35, step >= 2 ? red : paper)
    if (step === 2) r(red, 35, 64, 24, 4)
    if (done) {
      e(ink, 56, 56, 17, 8)
      e(red, 56, 56, 16, 7)
      e(honey, 56, 54, 14, 4)
      e(ink, 56, 64, 5, 5)
      e(gold, 56, 64, 4, 4)
      r(paper, 54, 61, 3, 2)
    }
  }
}
