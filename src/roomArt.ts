import type { Coat } from "./coats"
import { ink, paper, pixels } from "./pixels"
import { drawPicture } from "./picture"
import type { Moment } from "./room"
import type { Trait } from "./game"
import { furniture } from "./furniture"

type Decoration = {
  lights?: 0 | 1
  nook?: 0 | 1
  stamp?: 0 | 1
  coat: Coat
  photo?: Moment | HTMLCanvasElement
  clip?: 0 | 1
  post?: boolean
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

// Preserve the player's choices in the printed card, over the rendered room.
export function decorateCard(
  ctx: CanvasRenderingContext2D,
  w: number,
  { nook, stamp, coat, photo, clip, post, lights }: Decoration,
) {
  const { rect: r, ellipse: e } = pixels(ctx)
  const { win, shelf, basket, frameX, frameY, compact } = furniture(w)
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
  if (stamp !== undefined) {
    const x = win + 29
    r(ink, x, 105, 13, 12)
    r(paper, x + 1, 106, 11, 10)
    r(stamp ? "#595c99" : "#ffcd68", x + 2, 107, 9, 8)
    e(stamp ? paper : "#dc6046", x + 6, 111, 3, 3)
    if (stamp) e("#595c99", x + 8, 110, 3, 3)
  }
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
  const f = compact ? 24 : 34
  r("#87453c", frameX, frameY, f, 22)
  r("#ffe1ae", frameX + 2, frameY + 2, f - 4, 18)
  if (typeof photo === "string") {
    const canvas = document.createElement("canvas")
    canvas.width = 192
    canvas.height = 100
    drawPicture(canvas.getContext("2d")!, coat, photo, undefined)
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(canvas, frameX + 3, frameY + 3, f - 6, 16)
  } else if (photo) {
    ctx.imageSmoothingEnabled = false
    const crop = compact ? 132 : 176
    ctx.drawImage(photo, (216 - crop) / 2, 10, crop, 104, frameX + 3, frameY + 3, f - 6, 16)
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
}
