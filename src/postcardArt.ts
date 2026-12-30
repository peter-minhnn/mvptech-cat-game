import type { Coat } from "./coats"
import { drawMuc } from "./mucArt"
import { kitten } from "./picture"
import { drawHeart, ink, paper, pixels } from "./pixels"
import { ornaments, shine, token } from "./PorchArt"
import type { Mail } from "./postcard"
import { lightNames, messageFor } from "./postcardStory"

export const pawColors = { red: "#c84145", blue: "#30699d" }

// The near ledge is Mực's. The lit dormer across the lane belongs to the player's cat.
export function drawStreet(ctx: CanvasRenderingContext2D, coat: Coat, card: Mail) {
  const pen = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = pen
  const blue = card.light === 1
  const glow = blue ? "#78f6ff" : "#ffda69"
  const sky = blue
    ? ["#272756", "#394782", "#5969a6", "#ac98c3"]
    : ["#3a2555", "#664171", "#ae5b81", "#fc977c"]
  ctx.imageSmoothingEnabled = false
  r(sky[0], 0, 0, 240, 136)
  for (const [i, y] of [24, 45, 64].entries()) {
    r(sky[i + 1], 0, y, 240, 76)
    for (let x = 0; x < 240; x += 7) r(sky[i + 1], x, y - 2, 3, 2)
  }
  for (let i = 0; i < 58; i++) r(i % 3 ? "#eebcbc" : paper, (i * 71) % 239, (i * 13) % 59)
  for (const [x, y] of [
    [10, 31],
    [58, 13],
    [93, 38],
    [137, 9],
    [215, 30],
  ])
    shine(pen, x, y)
  e("#ffde8a32", 31, 21, 18, 18)
  e("#ffdf81", 31, 21, 13, 13)
  e("#fff2ae", 30, 20, 12, 12)
  e(sky[0], 36, 16, 10, 10)
  for (const [x, y] of [
    [12, 55],
    [60, 30],
    [99, 49],
    [220, 46],
  ]) {
    r("#d8b1c4", x - 10, y, 27, 2)
    r("#d8b1c4", x - 2, y - 2, 14, 2)
    r("#f4ccd1", x + 1, y - 3, 7)
  }
  // Far roofs, chimneys and lit windows.
  for (let i = 0; i < 14; i++) {
    const x = i * 19 - 11,
      y = 61 + ((i * 13) % 19)
    r("#46416b", x + 3, y - 11, 4, 12)
    p("#39355f", [
      [x - 2, y],
      [x + 9, y - 10],
      [x + 21, y],
    ])
    r(i % 2 ? "#605485" : "#514575", x, y, 18, 38)
    for (let k = 0; k < 4; k++)
      r((i + k) % 3 ? "#383459" : "#ffbd74", x + 4 + (k % 2) * 7, y + 4 + Math.floor(k / 2) * 10, 4, 6)
  }
  // Tiled slope and a peaked attic, framed by shutters.
  r(ink, 96, 76, 144, 58)
  for (let y = 77; y < 133; y += 8) {
    r("#904b60", 96, y, 144, 6)
    r("#c96862", 96, y, 144)
    for (let x = 99 + (y % 16); x < 240; x += 14) r("#623859", x, y, 2, 6)
  }
  r(ink, 130, 65, 76, 51)
  r("#fdab74", 133, 65, 70, 48)
  p("#fec88d", [
    [129, 68],
    [168, 44],
    [207, 68],
  ])
  for (let i = 0; i < 2; i++) {
    const y = 42 + i * 3
    p(i ? "#dc6055" : ink, [
      [120, y + 27],
      [168, y - 4],
      [216, y + 27],
      [216, y + 32],
      [168, y + 1],
      [120, y + 32],
    ])
  }
  r(ink, 143, 65, 50, 42)
  r(paper, 145, 67, 46, 39)
  r(blue ? "#6ed9e5" : "#ffbf56", 147, 69, 42, 36)
  for (const x of [133, 194]) {
    r("#315572", x, 69, 9, 37)
    for (let y = 71; y < 106; y += 5) r("#6bb3ac", x + 1, y, 7, 3)
  }
  kitten(ctx, coat, "happy", 150, 65, 42, -2)
  r(ink, 136, 106, 64, 7)
  r("#ffde9c", 137, 107, 62, 3)
  drawHeart(pen, 168, 51, "#b13d50")
  // Reuse the actual paper cut-outs from the three visits.
  const sag = (x: number) => Math.round(3 + 14 * Math.sin((Math.PI * (x - 74)) / 166))
  for (let x = 74; x < 240; x++) r(ink, x, sag(x), 1, 2)
  for (let x = 84; x < 240; x += 14) {
    const y = sag(x)
    r(ink, x - 1, y, 3, 5)
    e(blue ? "#77fbff38" : "#ffdc783b", x, y + 7, 7, 7)
    e(ink, x, y + 6, 4, 4)
    e(glow, x, y + 6, 3, 3)
    r(paper, x - 1, y + 4, 2, 2)
  }
  for (const [i, pair] of ornaments.entries()) {
    const x = 105 + i * 56,
      y = sag(x)
    r(ink, x, y + 1, 1, 13)
    token(pen, pair[card.past[2 * i + 1].answer], x, y + 15)
  }
  // A letter waiting next to Mực on the near roof.
  r(ink, 0, 107, 125, 29)
  r("#e69573", 0, 109, 123, 12)
  r("#ffce8c", 0, 109, 123, 2)
  for (let x = 0; x < 123; x += 21) {
    r("#93516a", x, 111, 2, 10)
    r("#b95b60", x, 123, 19, 13)
    r("#853b55", x, 123, 19, 4)
  }
  e("#a3505a", 47, 113, 30, 4)
  drawMuc(ctx, 46, 34, "bat", 83)
  r(ink, 85, 93, 32, 22)
  r("#f8be77", 87, 95, 28, 18)
  p("#fff1bf", [
    [87, 95],
    [115, 95],
    [101, 108],
  ])
  drawHeart(pen, 101, 99, "#d14255")
  shine(pen, 81, 84, glow)
  for (let i = 0; i < 6; i++) {
    const x = 131 + i * 20
    r(ink, x, 119, 24, 17)
    r("#544473", x + 2, 121, 20, 15)
    r("#917197", x + 2, 121, 20, 2)
    r("#453962", x + 2, 123, 3, 13)
  }
}

// Print the illustration at integer scale with its own handwritten note and return mark.
export function downloadCard(scene: HTMLCanvasElement, name: string, card: Mail) {
  const reply = card.reply
  if (!reply) return
  const out = document.createElement("canvas")
  out.width = 1536
  out.height = 1152
  const ctx = out.getContext("2d")!
  ctx.imageSmoothingEnabled = false
  const { rect: r, ellipse: e } = pixels(ctx)
  r(ink, 0, 0, 1536, 1152)
  r(paper, 8, 8, 1520, 1136)
  for (let i = 0; i < 32; i++) {
    for (const y of [13, 1124]) r(i % 2 ? "#507bb3" : "#d55a50", 14 + i * 47, y, 29, 15)
  }
  ctx.drawImage(scene, 48, 48, 1440, 816)
  const text = (s: string, x: number, y: number, sz: number, color: string) => {
    ctx.font = sz + "px VT323, monospace"
    ctx.fillStyle = color
    ctx.fillText(s, x, y, 1200)
  }
  text("Gửi " + name + "  •  " + lightNames[card.light], 52, 943, 66, ink)
  const [first, last] = messageFor(card)
  text(first, 52, 1012, 48, ink)
  text(last + "   — Mực", 52, 1071, 48, ink)
  const paint = pawColors[reply.ink]
  for (const [x, y] of [
    [1324, 960],
    [1360, 930],
    [1403, 930],
    [1438, 960],
  ])
    e(paint, x, y, 15, 21)
  e(paint, 1381, 994, 32, 32)
  for (const dx of [-25, 25]) e(paint, 1381 + dx, 1011, 24, 18)
  text("Ngày " + reply.day, 1310, 1080, 42, paint)
  const link = document.createElement("a")
  link.href = out.toDataURL()
  link.download = "meo-oi-buu-thiep-" + reply.day + ".png"
  link.click()
}
