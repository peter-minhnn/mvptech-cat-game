import { ink, paper, pixels } from "./pixels"
import { drawCake } from "./cakeArt"

type Surface = CanvasRenderingContext2D

// A single static background. Only the cats and the toppings change between pages.
export function bakery(ctx: Surface) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const wood = "#995339",
    rim = "#653e44",
    mint = "#5dada3",
    rose = "#ed8977"
  r("#ffd5a1", 0, 0, 256, 112)
  for (let x = 0; x < 256; x += 14) r("#ffc28a", x, 0, 6, 80)
  // Wide window over the garden.
  r(rim, 79, 0, 98, 68)
  r("#f6a966", 82, 0, 92, 66)
  r("#9bdbef", 85, 0, 86, 61)
  e("#fff5b0", 143, 31, 10, 10)
  for (const [x, y] of [
    [99, 30],
    [117, 39],
    [160, 40],
  ]) {
    e("#fffcdf", x, y, 7, 5)
    e("#fffcdf", x + 6, y + 2, 4, 3)
    e("#fffcdf", x - 6, y + 2, 5, 3)
  }
  for (let x = 96; x < 166; x += 16) e(x % 32 ? "#83ba72" : "#a7d577", x, 59 + (x % 7), 11, 12)
  r(paper, 126, 8, 4, 52)
  r("#ea9a5c", 75, 64, 106, 5)
  r(paper, 75, 60, 106, 5)
  // Scalloped awning and little shelves at either side.
  for (let i = 0; i < 16; i++) {
    const x = i * 16,
      c = i % 2 ? "#fff0c5" : "#6fc4ac"
    e(i % 2 ? "#d78a64" : "#3d797d", x + 8, 11, 8, 8)
    e(c, x + 8, 8, 8, 8)
    r(c, x, 0, 16, 8)
    r(i % 2 ? paper : "#96ddbb", x, 3, 16, 2)
  }
  for (const x of [0, 223]) {
    r(wood, x, 52, 33, 5)
    r(rim, x, 57, 33, 2)
    for (let i = 0; i < 2; i++) {
      const a = x + 4 + i * 14
      const h = 14 + i * 6
      r(rim, a, 52 - h, 11, h)
      r(paper, a + 1, 53 - h, 9, h - 2)
      r(i ? rose : "#e6a956", a + 1, 56 - h, 9, h - 5)
      r(rim, a - 1, 49 - h, 13, 4)
      r(i ? mint : rose, a, 50 - h, 11, 2)
      r(paper, a + 2, 57 - h, 2, 4)
    }
  }
  r(wood, 0, 75, 256, 37)
  r("#ffc976", 0, 77, 256, 33)
  for (let x = 0; x < 256; x += 47) r("#de9450", x, 85 + (x % 15), 17, 2)
  // Gingham cloth, a glazed plate, and a small folded napkin.
  r("#ffefcf", 0, 90, 256, 22)
  for (let x = 0; x < 256; x += 12) r("#f9b395", x, 90, 6, 22)
  for (let y = 90; y < 112; y += 12) {
    r("#f9b395", 0, y, 256, 6)
    for (let x = 0; x < 256; x += 12) r("#e58976", x, y, 6, 6)
  }
  e("#ae5e4a", 128, 89, 53, 20)
  e(ink, 128, 85, 53, 21)
  e("#267b84", 128, 85, 51, 19)
  e("#8adacd", 128, 82, 51, 19)
  e(paper, 128, 82, 47, 16)
  e("#e6c897", 128, 83, 39, 12)
  e("#fff2ce", 128, 85, 38, 11)
  p(rose, [
    [5, 107],
    [19, 93],
    [34, 107],
  ])
  r(paper, 15, 102, 9, 2)
}

// Transparent 48 × 40 sprites also serve as the drag handles.
export function garnish(ctx: Surface, i: number) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  ctx.clearRect(0, 0, 48, 40)
  if (i === 0) {
    for (const [color, inset] of [
      [ink, 0],
      ["#c3464e", 2],
      ["#ff7863", 4],
    ] as const) {
      e(color, 24, 17, 14 - inset, 10 - inset)
      p(color, [
        [10 + inset, 18],
        [38 - inset, 18],
        [24, 38 - inset * 2],
      ])
    }
    for (const x of [16, 22, 28]) r("#ffedac", x, 16 + (x % 4), 2, 3)
    r("#ffedac", 23, 24, 2, 3)
    p("#3b8658", [
      [8, 6],
      [20, 7],
      [27, 0],
      [27, 7],
      [40, 8],
      [31, 14],
      [23, 11],
      [14, 14],
    ])
    r("#97c963", 18, 8, 7, 3)
  } else if (i === 1) {
    for (let n = 0; n < 3; n++) {
      const y = 30 - 9 * n,
        x = 23 + 2 * n
      e(ink, x, y, 18 - 4 * n, 8)
      e("#f4c598", x, y, 16 - 4 * n, 6)
      e(paper, x - 1, y - 2, 15 - 4 * n, 5)
    }
    p(paper, [
      [20, 11],
      [34, 0],
      [31, 11],
    ])
  } else {
    e(ink, 24, 26, 20, 12)
    e("#3e9f94", 24, 26, 18, 10)
    e(paper, 24, 23, 17, 8)
    e("#56854f", 24, 20, 16, 8)
    for (let j = 0; j < 22; j++) {
      const x = 12 + ((j * 11) % 23),
        y = 7 + ((j * 7) % 17)
      r(j % 2 ? "#8cbd47" : "#b8e263", x, y, 5, 3)
    }
    r("#a1e7d3", 16, 31, 9, 2)
  }
}

export function plate(ctx: Surface, shape: number, topping?: number) {
  drawCake(ctx, shape, "golden")
  if (topping === undefined) return
  const { rect: r, ellipse: e } = pixels(ctx)
  // Decorate one corner so the cake's face stays visible.
  for (const [x, y] of [
    [11, 9],
    [18, 4],
    [26, 3],
  ]) {
    if (topping === 0) {
      e("#a13b42", x, y + 2, 4, 4)
      e("#ef544e", x, y + 1, 3, 3)
      r("#5f9b4c", x - 3, y - 2, 6, 2)
      r(paper, x - 2, y + 1, 1, 2)
    } else if (topping === 1) {
      e("#c88354", x, y + 3, 5, 4)
      e(paper, x, y + 1, 5, 4)
      r("#f7d2a6", x - 4, y + 3, 6)
    } else {
      for (let j = 0; j < 6; j++)
        r(j % 2 ? "#509255" : "#a4d54f", x + j * 2 - 6, y + ((j * 3) % 7), 4, 3)
    }
  }
}
