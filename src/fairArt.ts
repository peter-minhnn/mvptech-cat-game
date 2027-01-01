import { paper, pixels, drawHeart, modelSprite } from "./pixels"
import { kitten } from "./picture"
import { drawPackGift } from "./packGiftArt"
import type { Gift, GuestBook, GroupShot } from "./guestBook"
import { patrons } from "./regulars"
import { keepsake } from "./fairGame"

type Surface = CanvasRenderingContext2D
const gold = "#ffcd5c",
  plum = "#432c56",
  cream = "#fff2ad"
const colours = ["#fa6864", "#ffcc56", "#50daca", "#ff94b9"]

// 288 × 180. The distant roofs, stalls and the woven mat stay still while the cats move.
export function square(ctx: Surface) {
  const brush = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = brush
  const sky = ["#30316b", "#444185", "#5f5196", "#8964a1", "#b775a2", "#e3879d", "#ffac94"]
  sky.forEach((c, i) => r(c, 0, 16 * i, 288, 16))
  for (let i = 0; i < 57; i++) {
    const x = (i * 73 + 5) % 288,
      y = (i * i * 19 + i * 7 + 5) % 66
    r(i % 2 ? paper : "#ffda91", x, y, i % 4 ? 1 : 2)
    if (i % 9 === 0) {
      r(paper, x - 2, y, 5)
      r(paper, x, y - 2, 1, 5)
    }
  }
  e("#565599", 144, 18, 15, 14)
  e("#fff3be", 144, 17, 11, 11)
  e("#565599", 149, 14, 9, 9)
  for (const [x, y] of [
    [75, 60],
    [170, 68],
    [255, 51],
  ]) {
    e("#ffc2ad", x, y, 17, 2)
    e("#ffc2ad", x - 4, y - 2, 7, 3)
    r("#f4a5ac", x - 26, y + 5, 28, 1)
  }
  for (let i = 0; i < 10; i++) {
    const x = i * 31 - 13,
      y = 73 + ((i * 13) % 21)
    r("#65406c", x + 4, y - 10, 4, 14)
    p("#533865", [
      [x - 4, y],
      [x + 14, y - 14],
      [x + 31, y],
    ])
    r("#774c79", x, y, 28, 32)
    for (let j = 0; j < 3; j++) {
      r(plum, x + 3 + j * 8, y + 2, 6, 11)
      r((i + j) % 3 ? "#ffbc73" : "#bb7295", x + 4 + j * 8, y + 3, 4, 8)
      r(plum, x + 4 + j * 8, y + 6, 4, 1)
    }
  }
  r("#704067", 0, 103, 288, 11)
  r("#ffa073", 0, 104, 288, 2)
  r("#a9576b", 0, 110, 288, 70)
  for (let y = 112; y < 180; y += 10) {
    for (let x = -((y % 20) * 2); x < 288; x += 36) {
      r("#ce7772", x, y, 34, 8)
      r("#e79279", x, y, 34, 2)
      r("#edaa80", x + 4, y + 4, 5 + ((x + y) % 8))
    }
  }
  // Food stalls framing the square and the two lantern posts.
  for (const left of [true, false]) {
    ctx.save()
    if (!left) {
      ctx.translate(288, 0)
      ctx.scale(-1, 1)
    }
    r(plum, 0, 77, 54, 46)
    r("#8a404e", 0, 82, 50, 36)
    r("#ffc170", 0, 86, 45, 19)
    r("#d8684e", 0, 103, 54, 15)
    r(plum, 0, 101, 57, 5)
    r("#ffdb78", 0, 101, 55, 2)
    for (let j = 0; j < 4; j++) {
      e("#934252", 6 + j * 11, 98, 5, 3)
      e("#ec6055", 6 + j * 11, 96, 4, 3)
      r(cream, 5 + j * 11, 94, 2)
    }
    p(plum, [
      [0, 65],
      [50, 65],
      [61, 82],
      [0, 82],
    ])
    for (let j = 0; j < 5; j++) {
      const c = j % 2 === 0 ? "#e35459" : "#ffe095"
      p(c, [
        [j * 9, 67],
        [(j + 1) * 9, 67],
        [(j + 1) * 11, 80],
        [j * 11, 80],
      ])
      e(plum, 5 + j * 11, 82, 6, 6)
      e(c, 5 + j * 11, 80, 5, 5)
    }
    r(plum, 20, 12, 9, 109)
    r("#bd594f", 22, 13, 5, 106)
    r("#ff9966", 23, 16, 2, 100)
    r(plum, 17, 9, 15, 9)
    r(gold, 18, 11, 13, 4)
    r(plum, 6, 19, 20, 3)
    r(gold, 8, 22, 1, 34)
    r(plum, 4, 26, 10, 22)
    e(plum, 9, 37, 9, 10)
    e("#f55858", 9, 37, 7, 9)
    e("#ff9961", 9, 37, 4, 9)
    r(cream, 7, 33, 3, 6)
    r(gold, 6, 47, 6, 2)
    ctx.restore()
  }
  e(plum, 144, 149, 129, 29)
  e("#216576", 144, 146, 128, 28)
  e("#56b7b1", 144, 144, 124, 26)
  e(cream, 144, 144, 117, 23)
  e("#39878d", 144, 144, 113, 21)
  for (let i = 0; i < 10; i++) r("#fdceb0", i * 29 + 7, 173 - (i % 3) * 5, 4, 2)
}

export function flags(ctx: Surface) {
  const { rect: r } = pixels(ctx)
  const rope = (x: number) => 16 + Math.round(21 * (1 - ((x - 144) / 120) ** 2))
  for (let x = 24; x <= 264; x++) {
    r(plum, x, rope(x), 1, 3)
    r(gold, x, rope(x))
  }
  for (let i = 0; i < 13; i++) {
    const x = 36 + i * 18,
      y = rope(x) + 2
    for (let k = 0; k < 14; k++) {
      const half = 7 - Math.floor(k / 2)
      r(plum, x - half, y + k, half * 2 + 1)
      if (k < 12) r(colours[i % 4], x - half + 1, y + k, half * 2 - 1)
    }
    r(paper, x - 4, y + 2, 8, 1)
  }
}

export function ornament(ctx: Surface, gift: Gift) {
  const { rect: r } = pixels(ctx)
  r(plum, 15, 0, 3, 10)
  r(gold, 16, 0, 1, 9)
  ctx.save()
  ctx.translate(0, 7)
  const item = modelSprite?.(gift)
  if (item) ctx.drawImage(item, 0, 0, 32, 32)
  else drawPackGift(ctx, gift)
  ctx.restore()
}

export function groupPortrait(
  ctx: Surface,
  book: GuestBook,
  photo: GroupShot,
  sets?: typeof import("./model/sets"),
) {
  ctx.imageSmoothingEnabled = !!sets
  if (sets) {
    sets.festival(ctx)
    sets.bunting(ctx)
  } else {
    square(ctx)
    flags(ctx)
  }
  const brush = pixels(ctx)
  const { ellipse: e, rect: r } = brush
  photo.guests.forEach((job, i) => {
    const x = i ? 234 : 54,
      gift = keepsake(book, job)!
    ctx.save()
    ctx.translate(x - 16, 27)
    ornament(ctx, gift)
    ctx.restore()
    if (!sets) e("#254769", i ? 222 : 66, 148, 30, 5)
    ctx.save()
    if (!i) {
      ctx.translate(288, 0)
      ctx.scale(-1, 1)
    }
    kitten(ctx, patrons[job].coat, photo.wave === job ? "bat" : "happy", 177, 63, 90, -1)
    ctx.restore()
  })
  if (!sets) e("#254769", 144, 157, 34, 5)
  kitten(ctx, photo.coat, photo.wave === -1 ? "bat" : "happy", 95, 64, 98)
  drawHeart(brush, 144, 60, "#ff7078")
  for (let i = 0; i < 26; i++) {
    const x = (i * 83) % 288,
      y = 44 + ((i * 19) % 70)
    if (y < 75 || x < 26 || x > 261) r(colours[i % 4], x, y, 2, 3)
  }
}
