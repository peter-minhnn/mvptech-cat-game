import { ink, paper, pixels } from "./pixels"

// Six landmarks sit in two rows of 80 × 76 tiles, read along the path.
export function drawJourney(ctx: CanvasRenderingContext2D) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const grass = "#acdb82",
    shade = "#69b376",
    light = "#d7ef95"
  const red = "#e76155",
    blush = "#ff9c7a",
    gold = "#ffda5f",
    honey = "#e1933d"
  const wood = "#925038",
    white = "#fffdf2",
    blue = "#537abc",
    sky = "#88d6ec"
  function cloud(x: number, y: number, color: string) {
    e(color, x - 8, y, 7, 3)
    e(color, x, y - 2, 8, 6)
    e(color, x + 8, y, 6, 3)
    r(color, x - 8, y, 17, 4)
  }
  function tree(x: number, y: number) {
    e(shade, x, y, 7, 2)
    r(wood, x - 2, y - 7, 5, 8)
    r("#d9854a", x - 1, y - 6, 2, 6)
    e("#3c7759", x, y - 10, 8, 8)
    e("#3c7759", x, y - 15, 6, 6)
    e("#57a45d", x, y - 11, 7, 7)
    e("#57a45d", x, y - 15, 5, 5)
    e("#97ce58", x - 2, y - 15, 4, 4)
    e("#97ce58", x - 5, y - 11, 2, 2)
    r(light, x - 4, y - 17, 3, 2)
  }
  r(sky, 0, 0, 240, 152)
  e("#ffefa0", 177, 11, 8, 8)
  for (const x of [13, 81, 156, 230]) cloud(x, (x % 5) + 7, white)
  for (let x = 0; x < 280; x += 27) {
    e("#72baa3", x, 27, 24, 12 + (x % 7))
    e("#88c77e", x - 13, 29, 30, 10 + (x % 6))
  }
  r(grass, 0, 28, 240, 124)
  for (let i = 0; i < 102; i++) {
    const x = (i * 97) % 240,
      y = 29 + ((i * 71) % 123)
    r(light, x, y, 4)
    if (i % 2) {
      r("#76b865", x + 2, y - 2, 1, 2)
      r("#76b865", x, y - 1)
    }
  }
  for (const y of [44, 118]) {
    for (let x = 40; x <= 200; x++) {
      const t = y + Math.round(3 * Math.sin(x / 12))
      r("#e6ab60", x, t - 5, 1, 13)
      r("#ffe19a", x, t - 5, 1, 11)
      if (x % 9 === 0) r("#c98550", x, t + (x % 4) - 2, 4, 2)
    }
    for (const x of [40, 120, 200]) {
      e("#e6ab60", x, y, 21, 8)
      e("#ffe19a", x, y - 1, 21, 8)
      e("#b67750", x, y, 15, 4)
    }
  }
  r("#ffe19a", 194, 44, 13, 74)
  for (let x = 0; x < 240; x++) {
    const y = 80 + Math.round(3 * Math.sin(x / 23))
    r(shade, x, y - 8, 1, 18)
    r("#fcf9be", x, y - 7, 1, 15)
    r("#438ac5", x, y - 6, 1, 13)
    r("#5fc3e5", x, y - 4, 1, 11)
    if (x % 17 === 0) r("#ccf9fa", x - 8, y + (x % 8) - 2, 7)
  }
  r(wood, 189, 69, 23, 26)
  for (let i = 0; i < 6; i++) {
    r("#e49855", 190, 70 + i * 4, 21, 3)
    r("#ffd77e", 190, 70 + i * 4, 21)
  }
  for (const x of [187, 209])
    for (const y of [69, 87]) {
      r(wood, x, y, 5, 8)
      r("#ffd77e", x + 1, y + 1, 3, 2)
    }
  for (const [x, y] of [
    [2, 48],
    [13, 38],
    [76, 36],
    [87, 34],
    [158, 35],
    [229, 44],
    [238, 53],
    [4, 110],
    [14, 117],
    [74, 119],
    [84, 124],
    [158, 115],
    [232, 112],
    [241, 133],
  ])
    tree(x, y)
  for (const [x, y] of [
    [10, 67],
    [68, 66],
    [89, 63],
    [154, 59],
    [165, 65],
    [228, 65],
    [15, 139],
    [70, 144],
    [90, 130],
    [150, 145],
    [164, 128],
    [230, 144],
    [53, 95],
    [138, 97],
    [23, 23],
  ]) {
    r(shade, x, y, 1, 4)
    r(shade, x - 2, y + 2, 2)
    e(x % 2 ? white : "#ff8991", x, y, 2, 2)
    r(gold, x, y)
  }

  // Mây at the window.
  r(ink, 26, 26, 29, 20)
  r(paper, 28, 28, 25, 16)
  p(ink, [
    [21, 29],
    [38, 15],
    [43, 15],
    [60, 29],
    [60, 31],
    [21, 31],
  ])
  p(red, [
    [24, 29],
    [39, 17],
    [42, 17],
    [57, 29],
  ])
  r(blush, 35, 21, 11, 2)
  r(ink, 31, 31, 19, 13)
  r(blue, 33, 32, 15, 11)
  const fur = "#aaa2b6"
  for (const x of [33, 43])
    p(ink, [
      [x, 37],
      [x, 29],
      [x + 6, 35],
      [x + 6, 29],
      [x + 6, 37],
    ])
  for (const x of [35, 45]) r(fur, x, 32, 2, 5)
  e(fur, 40, 38, 6, 5)
  r(ink, 36, 37, 2, 3)
  r(ink, 43, 37, 2, 3)
  r(white, 39, 39, 3, 2)
  r(white, 34, 42, 4, 2)
  r(white, 43, 42, 4, 2)

  // A letter tucked into a red postbox.
  r(ink, 116, 33, 8, 14)
  r("#d9884f", 118, 33, 4, 12)
  e(ink, 114, 28, 8, 8)
  r(ink, 114, 20, 15, 18)
  e(ink, 128, 28, 8, 8)
  r(ink, 106, 28, 31, 11)
  e(red, 114, 28, 6, 6)
  r(red, 114, 22, 15, 15)
  e("#b33e48", 128, 28, 6, 6)
  r("#b33e48", 122, 28, 13, 9)
  r(blush, 111, 24, 10, 2)
  r(ink, 109, 28, 12, 3)
  r(ink, 103, 29, 17, 12)
  r(white, 105, 31, 13, 8)
  for (let i = 0; i < 5; i++) {
    r(honey, 105 + i, 31 + i, 2)
    r(honey, 116 - i, 31 + i, 2)
  }
  r(ink, 128, 15, 2, 17)
  r(ink, 129, 14, 9, 8)
  r(gold, 130, 16, 6, 4)

  // Mực's parcel.
  for (const side of [-1, 1]) {
    const x = 200 + 5 * side
    e(ink, x, 21, 6, 5)
    e(gold, x, 21, 4, 3)
    r(honey, x - 1, 20, 3, 2)
  }
  r(ink, 187, 27, 27, 19)
  r(red, 189, 29, 23, 15)
  r("#bc4851", 189, 30, 23, 5)
  r(ink, 185, 24, 31, 9)
  r(blush, 187, 26, 27, 5)
  r(gold, 197, 26, 7, 18)
  r("#fff4a0", 198, 26, 2, 17)
  r(honey, 197, 31, 7, 2)
  e(ink, 200, 23, 4, 4)
  e(gold, 200, 23, 2, 2)

  // Night sky, a blooming flower and a keepsake camera.
  e(ink, 200, 106, 14, 14)
  e("#585496", 200, 106, 12, 12)
  e(gold, 198, 105, 8, 8)
  e("#585496", 202, 102, 7, 7)
  for (const [x, y] of [
    [207, 105],
    [215, 96],
    [185, 99],
  ]) {
    r(white, x - 2, y, 5)
    r(white, x, y - 2, 1, 5)
  }
  cloud(201, 117, ink)
  cloud(201, 115, white)
  r("#9ed0f1", 192, 117, 18, 2)
  r(ink, 119, 97, 3, 16)
  for (const side of [-1, 1]) {
    const x = 120 + 6 * side
    e(ink, x, 106, 5, 3)
    e("#509a58", x, 106, 3, 2)
    e(ink, x, 96, 5, 4)
    e("#f67483", x, 96, 4, 3)
  }
  for (const y of [92, 100]) {
    e(ink, 120, y, 5, 4)
    e("#ff969a", 120, y, 4, 3)
  }
  e(wood, 120, 96, 4, 4)
  e(gold, 120, 96, 3, 3)
  r(ink, 111, 110, 19, 11)
  r(red, 113, 112, 15, 7)
  r(ink, 109, 109, 23, 6)
  r(blush, 111, 111, 19, 2)
  r(ink, 33, 95, 14, 6)
  r(ink, 25, 97, 7, 5)
  r(red, 26, 98, 5, 3)
  r(ink, 23, 100, 35, 21)
  r("#76789a", 25, 102, 31, 17)
  r(white, 25, 102, 31, 5)
  r(ink, 49, 103, 5, 3)
  e(ink, 40, 110, 9, 9)
  e("#b0d6ea", 40, 110, 7, 7)
  e("#355182", 40, 110, 5, 5)
  r(white, 37, 106, 4, 3)
  r(sky, 42, 112, 2, 2)
}
