import type { Coat } from "./coats"
import { ink, paper, pixels } from "./pixels"
import { floor, plant } from "./scenes"
import { drawPicture, windowGuest } from "./picture"
import { momentAt, sky, type Moment, type Sky } from "./room"
import type { Trait } from "./game"

import { furniture } from "./furniture"

type Decoration = {
  wall?: number
  lights?: 0 | 1
  customBasket?: boolean
  spilled?: boolean
  keepsake?: boolean
  nook?: 0 | 1
  stamp?: 0 | 1
  garden?: boolean
  coat?: Coat
  photo?: Moment | HTMLCanvasElement
  clip?: 0 | 1
  post?: boolean
  day?: number
  weather?: Sky
}
// Keep the postcard renderer out of the room download until a pair photo is on the wall.
export async function pairCanvas(coat: Coat, photo: Trait) {
  const { drawPostcard } = await import("./friendArt")
  const canvas = document.createElement("canvas")
  canvas.width = 216
  canvas.height = 120
  drawPostcard(canvas.getContext("2d")!, coat, photo)
  return canvas
}

export function drawRoom(
  ctx: CanvasRenderingContext2D,
  w: number,
  {
    nook,
    stamp,
    garden,
    coat = "ginger",
    photo,
    clip,
    post,
    day,
    spilled,
    keepsake,
    lights,
    customBasket,
    wall = 0,
    weather = sky(1, 12),
  }: Decoration,
) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const { win, shelf, drawer, basket, scale, windowY, frameX, frameY, compact } = furniture(w)
  const night = weather.light === "night",
    dusk = weather.light === "sunset"
  const tint = night
    ? ["#78759a", "#477979", "#515484", "#997269"]
    : ["#e7a69e", "#83bfae", "#a3b7dc", "#ebbf74"]
  r(!wall && dusk && !night ? "#ef907b" : tint[wall], 0, 0, w, 180)
  for (let i = 0; i < w; i += 16) {
    r(wall ? "#61436518" : night ? "#6d678d" : dusk ? "#df806d" : "#e19c95", i, 0, 8, 180)
    for (let j = i % 32 ? 0 : 9; j < 180; j += 18) r(night ? "#a699b2" : "#f8c5b5", i + 5, j, 2, 2)
  }
  floor(ctx, w, 173, night)
  r(night ? "#c497a5" : "#ffdbad", 0, 169, w, 4)
  p(night ? "#98b9f02e" : dusk ? "#fff0b464" : "#fff0b447", [
    [win, 173],
    [win + 39, 173],
    [win + 82, 253],
    [win + 43, 253],
  ])
  ctx.save()
  ctx.translate(0, windowY - 60)
  // A four-pane window, hills and a small plant on the sill.
  r("#985438", win, 60, 48, 61)
  r(paper, win + 1, 61, 46, 59)
  const blue = weather.rain ? "#657198" : night ? "#333860" : dusk ? "#ffbd80" : "#9cd3eb"
  r(blue, win + 4, 64, 40, 51)
  if (!weather.rain) {
    e("#fff6ad", win + 34, dusk ? 86 : 72, 5, 5)
    if (night) {
      e(blue, win + 36, 70, 4, 4)
      for (let i = 0; i < 11; i++) r(paper, win + 6 + ((i * 7) % 32), 66 + ((i * 5) % 22))
    } else {
      r(paper, win + 7, 73, 13, 3)
      r(paper, win + 10, 71, 7, 3)
    }
  } else {
    for (let i = 0; i < 11; i++) r("#a0c7ef", win + 6 + ((i * 13) % 36), 67 + ((i * 11) % 28), 1, 5)
    if (weather.storm)
      p("#ffc962", [
        [win + 31, 66],
        [win + 37, 66],
        [win + 34, 73],
        [win + 38, 73],
        [win + 29, 84],
        [win + 31, 76],
        [win + 28, 76],
      ])
  }
  for (let j = 0; j < 40; j++) {
    const hill = 94 + Math.round(Math.cos(j * 0.25) * 3)
    r(night ? "#344e6a" : dusk ? "#b58363" : "#91c57d", win + 4 + j, hill, 1, 115 - hill)
  }
  r(night ? "#283e54" : dusk ? "#815745" : "#75ab61", win + 4, 105, 40, 10)
  if (day && !weather.rain) {
    const guest = momentAt("window", day)
    windowGuest(ctx, guest, win + (guest === "visitor" ? 32 : 14), guest === "visitor" ? 100 : 82)
  }
  r(paper, win + 23, 62, 2, 54)
  r(paper, win + 2, 88, 43, 2)
  if (lights !== undefined) {
    for (let i = 0; i < 48; i++) {
      const y = 58 + Math.round(4 * Math.sin((i * Math.PI) / 48))
      r(ink, win + i, y)
      if (i % 8 === 4) {
        e(ink, win + i, y + 2, 2, 2)
        e(lights ? "#70eff8" : "#ffcf54", win + i, y + 2, 1, 1)
        r(paper, win + i, y + 1)
      }
    }
  }
  r("#b76e52", win - 2, 121, 52)
  r(paper, win - 2, 117, 52, 4)
  if (keepsake) {
    e("#a94e5a", win + 14, 80, 6, 4)
    e("#ffaba2", win + 14, 80, 5, 3)
    for (const i of [-1, 0, 1]) e("#ffe1ba", win + 14 + i * 5, 72 + Math.abs(i) * 2, 2, 2)
  }
  if (spilled) {
    ctx.save()
    ctx.translate(win + 7, 111)
    ctx.rotate(Math.PI / 2)
    plant(ctx, 0, 0, 0.81)
    ctx.restore()
    for (let i = 0; i < 8; i++) r("#754638", win + 13 + i * 2, 117 + ((i * 7) % 11), 2, 2)
  } else plant(ctx, win + 16, 117, 0.81)
  if (stamp !== undefined) {
    // Move the souvenir to the upper pane when the pot occupies the sill.
    if (garden) ctx.translate(0, -27)
    const x = win + 29
    r(ink, x, 105, 13, 12)
    r(paper, x + 1, 106, 11, 10)
    r(stamp ? "#595c99" : "#ffcd68", x + 2, 107, 9, 8)
    e(stamp ? paper : "#dc6046", x + 6, 111, 3, 3)
    if (stamp) e("#595c99", x + 8, 110, 3, 3)
  }
  ctx.restore()
  // Shelf below the interactive pledge.
  r("#a0593a", shelf - 4, 120, 49, 3)
  const colors = ["#5278c4", "#f0c95c", "#ce5e49", "#548a52", "#8066b7"]
  colors.forEach((col, i) => {
    const x = shelf + i * 5,
      h = [12, 10, 14, 9, 12][i]
    r(col, x, 120 - h, 4, h)
    r(paper, x + 1, 122 - h, 2)
  })
  plant(ctx, shelf + 36, 120, 0.58)

  // Keep the same furniture on a narrow phone, with a shorter chest under the sill.
  const height = Math.round(31 * scale),
    width = Math.round(50 * scale)
  const top = 173 - height
  r("#945435", drawer, top, width, height)
  for (let i = 0; i < 2; i++) {
    const y = top + 2 + Math.floor((i * (height - 2)) / 2)
    r("#c67b50", drawer + 2, y, width - 4, Math.floor((height - 5) / 2))
    r("#673f39", drawer + Math.round(width / 2) - 3, y + Math.floor(height / 5) - 1, 6, 2)
  }
  if (!compact) plant(ctx, drawer + 12, top, 1.35)
  const book = drawer + width - 25
  r("#f9db9a", book + 2, top - 5, 15, 5)
  r("#956451", book + 1, top - 6, 16)
  r("#dc6b59", book, top - 10, 16, 4)

  // A favourite nook and a separate basket. Leave a route between them on wide screens.
  if (nook !== undefined) {
    const x = compact ? w - 33 : Math.min(basket - 61, shelf + 2)
    const y = compact ? 126 : 151
    if (nook === 0) {
      r(ink, x, y, 32, 23)
      r("#d39962", x + 1, y + 1, 30, 21)
      r("#f1c88c", x - 1, y + 1, 34, 3)
      r("#6c4142", x + 6, y + 9, 19, 13)
      r("#6c4142", x + 9, y + 6, 13, 4)
      r("#cf6859", x + 7, y + 18, 17, 4)
      r("#ffde9e", x + 21, y + 1, 4, 4)
    } else {
      r(ink, x, y + 14, 32, 9)
      r("#e98268", x + 1, y + 15, 30, 7)
      for (let i = 3; i <= 27; i += 6) r("#ffde79", x + i, y + 15, 3, 7)
      r("#a94949", x + 1, y + 19, 30)
    }
  }
  if (!customBasket) {
    const a = Math.round(25 * scale),
      b = Math.round(12 * scale)
    e("#9f5f44", basket, 169, a, b)
    e("#bd7a47", basket, 167, a, b - 1)
    e("#78433a", basket, 164, a - 1, b - 4)
    e("#f5d2a0", basket, 164, a - 3, b - 5)
    r("#de826c", basket, 163, a - 6, b + 2)
    r(paper, basket, 162 + b, a - 6, 2)
  }
  const f = compact ? 24 : 34
  r("#87453c", frameX, frameY, f, 22)
  r("#ffe1ae", frameX + 2, frameY + 2, f - 4, 18)
  if (typeof photo === "string") {
    const canvas = document.createElement("canvas")
    canvas.width = 192
    canvas.height = 100
    drawPicture(canvas.getContext("2d")!, coat, photo)
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(canvas, frameX + 3, frameY + 3, f - 6, 16)
  } else if (photo) {
    ctx.imageSmoothingEnabled = false
    const crop = compact ? 132 : 176
    ctx.drawImage(photo, (216 - crop) / 2, 10, crop, 104, frameX + 3, frameY + 3, f - 6, 16)
  } else {
    r("#a2d4d8", frameX + 3, frameY + 3, f - 6, 16)
    e("#ffe68e", frameX + f - 8, frameY + 8, 3, 3)
    p("#588856", [
      [frameX + 3, frameY + 19],
      [frameX + 3, frameY + 15],
      [frameX + 11, frameY + 10],
      [frameX + f - 3, frameY + 18],
      [frameX + f - 3, frameY + 19],
    ])
  }
  if (clip !== undefined) {
    const x = frameX + f - 3,
      y = frameY + 1
    if (clip === 0) {
      r(ink, x - 2, y - 5, 5, 11)
      r(ink, x - 5, y - 2, 11, 5)
      r("#ffce44", x - 1, y - 4, 3, 9)
      r("#ffce44", x - 4, y - 1, 9, 3)
      r(paper, x - 1, y - 1, 2, 2)
    } else {
      for (const s of [-1, 1]) {
        e(ink, x + s * 2, y - 1, 3, 3)
        e("#dd5458", x + s * 2, y - 1, 2, 2)
      }
      for (let i = 0; i < 5; i++) r("#dd5458", x - 4 + i, y + i, 9 - i * 2)
      r("#ffb9a2", x - 3, y - 2, 2)
    }
  }
  if (post) {
    const x = compact ? 14 : win + 25
    ctx.save()
    if (compact) ctx.translate(0, 32)
    r(ink, x - 13, 183, 27, 5)
    r("#a86355", x - 12, 184, 25, 3)
    r(ink, x - 5, 149, 11, 35)
    r("#fcce86", x - 4, 149, 9, 34)
    for (let i = 0; i < 8; i++) r("#bb7851", x - 4, 151 + i * 4, 9, 1)
    r(ink, x - 10, 143, 21, 7)
    r("#e87f69", x - 9, 144, 19, 5)
    ctx.restore()
  }
  if (night || dusk || weather.rain)
    r(night ? "#25195424" : dusk ? "#ec78371f" : "#48467f25", 0, 0, w, 270)
}
