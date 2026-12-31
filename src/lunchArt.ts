import { ink, paper, pixels } from "./pixels"

// Both edges of the window frame the cats. Leave the middle of the sill clear for the bowl.
export function lunchWindow(ctx: CanvasRenderingContext2D, rain: boolean) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  r(rain ? "#809ec2" : "#83ceeb", 0, 0, 208, 94)
  r(rain ? "#a2bed4" : "#a0dff4", 0, 29, 208, 28)
  r(rain ? "#c2ced4" : "#c7ece6", 0, 57, 208, 35)
  if (!rain) {
    e("#fff3b5", 120, 25, 13, 13)
    e("#ffcf59", 120, 25, 11, 11)
    r("#fff282", 114, 18, 7, 2)
  }
  for (const [x, y] of [
    [42, 19],
    [78, 31],
    [146, 18],
    [186, 40],
  ]) {
    const cloud = rain ? "#d2dfea" : paper
    e(cloud, x, y, 10, 4)
    e(cloud, x + 8, y - 4, 7, 7)
    e(cloud, x + 15, y, 7, 4)
    r(cloud, x - 10, y + 1, 32, 3)
  }
  for (let x = 0; x <= 208; x += 24) {
    e(rain ? "#648d9d" : "#87c491", x, 76, 34, 20 + (x % 7))
  }
  for (const [x, y] of [
    [26, 48],
    [76, 58],
    [114, 47],
    [165, 60],
  ]) {
    r("#914b44", x + 8, y - 6, 6, 12)
    r("#ffe8bd", x - 16, y + 14, 32, 32)
    r("#dfa07a", x - 16, y + 14, 32, 4)
    p("#89483f", [
      [x - 21, y + 14],
      [x, y - 2],
      [x + 21, y + 14],
      [x + 21, y + 16],
      [x - 21, y + 16],
    ])
    p(rain ? "#a85858" : "#d8694d", [
      [x - 20, y + 14],
      [x, y],
      [x + 20, y + 14],
    ])
    for (const dx of [-11, 3]) {
      r("#b06954", x + dx, y + 21, 8, 10)
      r(rain ? "#ffce5c" : "#79b9cb", x + dx + 1, y + 22, 6, 8)
    }
  }
  for (let x = 0; x < 222; x += 15) {
    e(rain ? "#456f74" : "#508967", x, 88, 16, 9 + (x % 7))
    e(rain ? "#5b8984" : "#72a95a", x - 2, 86, 12, 6 + (x % 7))
    r(rain ? "#90b5a0" : "#afd665", x - 6, 81 - (x % 7), 5, 2)
  }
  for (const x of [60, 141]) {
    r("#ae7659", x, 0, 7, 90)
    r("#ffefc4", x, 0, 5, 90)
    r("#fffadf", x, 0, 2, 90)
  }
  r("#8d5140", 0, 0, 208, 5)
  r("#ffe6af", 0, 5, 208, 3)
  r("#915342", 0, 86, 208, 7)
  r(paper, 0, 87, 208, 3)
  // Gathered curtains with gold ties.
  for (let side = 0; side < 2; side++) {
    ctx.save()
    if (side) {
      ctx.translate(208, 0)
      ctx.scale(-1, 1)
    }
    for (let y = 0; y < 92; y++) {
      const w = y < 58 ? 14 + Math.floor(29 * (1 - y / 58) ** 2) : 14 + Math.floor((y - 58) * 0.3)
      r("#81394b", 0, y, w + 2)
      r("#cf5858", 0, y, w)
      r("#e77665", Math.floor(w * 0.24), y, Math.ceil(w * 0.33))
      r("#ab454f", Math.floor(w * 0.6), y, Math.max(2, Math.floor(w * 0.17)))
      r("#f59575", w - 2, y, 2)
    }
    r("#873c3f", 0, 53, 18, 9)
    r("#ffc65b", 0, 54, 17, 6)
    r("#fff1a2", 1, 55, 13, 2)
    r("#994e37", 13, 60, 3, 9)
    r("#ffcc60", 14, 60, 1, 10)
    e("#9e4e37", 14, 71, 3, 4)
    r("#ffdd76", 12, 69, 4, 5)
    ctx.restore()
  }
  r("#a15a3d", 0, 91, 208, 45)
  r("#ffdda0", 0, 93, 208, 33)
  r("#edb77b", 0, 96, 208, 28)
  for (let y = 98; y < 125; y += 8) {
    for (let x = (y * 17) % 23; x < 205; x += 31) {
      r("#d69960", x, y, 11, 1)
      r("#ffda99", x + 9, y + 2, 13, 1)
    }
  }
  r("#af633d", 0, 110, 208, 1)
  r("#fbd196", 0, 111, 208, 1)
  r("#ffdfad", 0, 126, 208, 2)
  r("#d98c58", 0, 129, 208, 5)
  // Woven trim and circular place mats.
  for (let x = 0; x < 208; x += 8) {
    r("#fff0c1", x, 119, 8, 6)
    r("#f7a474", x, 119, 4, 6)
    r("#faaf86", x, 122, 8, 3)
    r("#d56653", x, 122, 4, 3)
  }
  for (const x of [41, 158]) {
    e("#a56549", x, 113, 24, 6)
    e("#fdf2bf", x, 111, 24, 6)
    e("#db945c", x, 111, 21, 5)
    e("#ffe093", x, 111, 19, 4)
  }
  r(ink, 0, 135, 208, 1)
}
