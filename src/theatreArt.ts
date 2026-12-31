import { ink, paper, pixels } from "./pixels"
import type { Puppet } from "./theatre"

type Ctx = CanvasRenderingContext2D
const berry = "#a73b43",
  coral = "#eb7052",
  honey = "#ffcc67",
  night = "#393050",
  blue = "#386285"

export function star(ctx: Ctx, x: number, y: number, bright = honey) {
  const { rect: r } = pixels(ctx)
  r(bright, x, y - 3, 1, 7)
  r(bright, x - 3, y, 7, 1)
  r(bright, x - 1, y - 1, 3, 3)
  r(paper, x, y)
}

// One cutout supplies both the translucent mark on the cloth and the rod puppet.
export function puppet(ctx: Ctx, id: Puppet, mode: "guide" | "shadow" | "lit") {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  ctx.clearRect(0, 0, 48, 48)
  const lit = mode === "lit",
    guide = mode === "guide"
  const edge = guide ? "#a85543" : ink
  const body = lit ? paper : guide ? "#ffd796" : night
  const red = lit ? coral : body,
    gold = lit ? honey : body,
    trim = lit ? berry : body
  const eye = lit ? ink : guide ? "#b56842" : paper
  if (id === "rabbit") {
    e(edge, 15, 33, 10, 9)
    e(edge, 32, 32, 7, 7)
    e(edge, 39, 10, 4, 9)
    p(edge, [
      [26, 20],
      [13, 6],
      [15, 2],
      [21, 3],
      [31, 16],
    ])
    e(edge, 29, 20, 12, 10)
    e(edge, 8, 28, 5, 5)
    e(edge, 27, 39, 9, 3)
    e(edge, 32, 30, 8, 3)
    e(body, 15, 33, 8, 7)
    e(body, 32, 32, 5, 5)
    e(body, 8, 28, 3, 3)
    p(body, [
      [26, 20],
      [15, 6],
      [16, 4],
      [20, 5],
      [30, 17],
    ])
    e(body, 39, 10, 2, 7)
    e(body, 29, 20, 10, 8)
    e(body, 27, 39, 7, 2)
    e(body, 32, 30, 6, 2)
    e(body, 23, 32, 8, 6)
    if (lit) {
      r("#f8a981", 38, 6, 2, 8)
      p("#f8a981", [
        [18, 6],
        [20, 6],
        [26, 14],
        [24, 14],
      ])
      e("#ed9577", 30, 23, 3, 1)
    }
    e(eye, 34, 18, 2, 2)
    r(eye, 38, 21, 3, 2)
    p(trim, [
      [20, 26],
      [8, 23],
      [13, 28],
      [8, 32],
      [22, 30],
    ])
    r(red, 20, 26, 12, 4)
    r(gold, 27, 29, 3, 3)
    if (lit) {
      r(paper, 34, 17)
      r("#efcda0", 15, 37, 8, 2)
    }
  } else if (id === "koi") {
    p(edge, [
      [29, 22],
      [42, 10],
      [46, 12],
      [42, 24],
      [46, 36],
      [42, 38],
      [28, 29],
    ])
    p(edge, [
      [9, 19],
      [16, 7],
      [25, 6],
      [28, 17],
      [27, 41],
      [20, 40],
      [15, 32],
    ])
    e(edge, 18, 24, 16, 11)
    p(red, [
      [29, 23],
      [43, 13],
      [40, 24],
      [43, 35],
      [28, 27],
    ])
    p(gold, [
      [12, 19],
      [17, 9],
      [24, 8],
      [25, 38],
      [22, 38],
      [16, 29],
    ])
    e(body, 18, 24, 14, 9)
    e(red, 19, 21, 8, 6)
    e(red, 28, 26, 4, 5)
    e(eye, 10, 22, 2, 2)
    r(eye, 4, 26, 4, 1)
    p(trim, [
      [15, 26],
      [25, 24],
      [22, 31],
    ])
    if (lit) {
      r(paper, 10, 21)
      r(berry, 19, 18, 5, 2)
      r(berry, 28, 26, 3, 2)
      r(honey, 9, 28, 4, 1)
    }
  } else if (id === "boat") {
    p(edge, [
      [2, 22],
      [13, 24],
      [23, 7],
      [35, 24],
      [46, 22],
      [37, 39],
      [10, 39],
    ])
    p(body, [
      [14, 27],
      [23, 10],
      [34, 27],
    ])
    p(red, [
      [5, 25],
      [42, 25],
      [35, 37],
      [12, 37],
    ])
    p(gold, [
      [5, 25],
      [24, 31],
      [12, 37],
    ])
    p(body, [
      [43, 25],
      [24, 31],
      [36, 37],
    ])
    p(edge, [
      [4, 23],
      [24, 29],
      [44, 23],
      [24, 32],
    ])
    if (lit) {
      p("#78b8b3", [
        [23, 11],
        [23, 26],
        [33, 26],
      ])
      r(berry, 15, 35, 18, 2)
    }
    r(eye, 22, 18, 3, 4)
  } else {
    p(edge, [
      [6, 23],
      [5, 4],
      [9, 3],
      [21, 14],
      [27, 14],
      [39, 3],
      [43, 4],
      [42, 23],
    ])
    e(edge, 24, 25, 20, 15)
    p(body, [
      [8, 21],
      [7, 6],
      [10, 6],
      [20, 16],
      [28, 16],
      [38, 6],
      [41, 6],
      [39, 21],
    ])
    e(body, 24, 25, 18, 13)
    if (lit) {
      e("#8291ad", 29, 21, 12, 9)
      p("#8291ad", [
        [29, 17],
        [40, 6],
        [39, 21],
      ])
      p(honey, [
        [8, 19],
        [7, 6],
        [18, 15],
      ])
    }
    for (const x of [16, 32]) {
      e(eye, x, 24, 3, 3)
      if (lit) r(paper, x, 23)
    }
    r(eye, 22, 28, 4, 2)
    r(eye, 23, 30, 1, 2)
    for (const x of [0, 38]) {
      r(edge, x, 29, 10, 1)
      r(edge, x + 1, 32, 9, 1)
    }
    r(trim, 15, 39, 18, 3)
    e(gold, 24, 41, 3, 3)
  }
  if (guide) {
    ctx.globalCompositeOperation = "source-atop"
    for (let y = 1; y < 48; y += 3)
      for (let x = 1; x < 48; x += 4) r("#fff2bb", x + (y % 2) * 2, y, 1, 1)
    ctx.globalCompositeOperation = "source-over"
  }
}

export function stageArt(ctx: Ctx, scene: Puppet, lit: boolean, ending?: 0 | 1) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const plum = "#603549",
    pine = "#25666b",
    sea = "#5998a4",
    peach = "#f6a86b"
  // Backlit paper, clouds and two layers of mountains.
  r("#ffe4a3", 0, 0, 240, 144)
  r("#ffd28a", 0, 15, 240, 22)
  r("#ffda97", 0, 37, 240, 10)
  for (const [x, y, w] of [
    [40, 48, 28],
    [135, 34, 18],
    [175, 60, 26],
    [93, 30, 14],
  ]) {
    r("#fff0c0", x, y, w, 2)
    r("#fff0c0", x + 6, y - 3, w / 2, 3)
    r("#fff0c0", x - 5, y + 4, w / 2, 1)
  }
  if (ending === 0 || (scene === "rabbit" && !lit) || (scene === "boat" && ending === undefined)) {
    const x = ending === 0 ? 77 : scene === "boat" ? 123 : 118
    e(paper, x, 43, 13, 13)
    e("#ffd790", x + 6, 39, 11, 11)
  }
  for (const [x, y, w] of [
    [35, 57, 53],
    [91, 74, 33],
    [160, 67, 47],
    [205, 50, 53],
  ]) {
    p(peach, [
      [x - w, y + 37],
      [x - 7, y + 4],
      [x, y],
      [x + 15, y + 9],
      [x + w, y + 41],
    ])
    p("#ffcd84", [
      [x - 7, y + 4],
      [x, y],
      [x + 15, y + 9],
      [x + 5, y + 7],
      [x + 2, y + 9],
      [x - 2, y + 5],
      [x - 10, y + 8],
    ])
  }
  p("#ba6470", [
    [0, 52],
    [45, 66],
    [76, 87],
    [102, 91],
    [130, 95],
    [167, 88],
    [208, 66],
    [240, 55],
    [240, 100],
    [0, 100],
  ])
  r(blue, 0, 94, 240, 18)
  r(sea, 0, 94, 240, 4)
  for (let j = 0; j < 33; j++) {
    const x = ((j * 37) % 197) + 14,
      y = 95 + ((j * 7) % 15)
    r(j % 3 ? sea : "#98d0c1", x, y, 3 + (j % 8))
  }
  if (scene === "koi" && lit && ending === undefined) {
    e(paper, 82, 51, 10, 10)
    e("#ffd28a", 86, 48, 8, 8)
  }
  const submerged = ending === 1 || (scene === "rabbit" && lit) || (scene === "koi" && !lit)
  if (submerged) {
    e(honey, 101, 101, 13, 7)
    e(blue, 106, 99, 10, 5)
    r(sea, 83, 102, 23)
    r(paper, 89, 105, 6)
  } else {
    for (let i = 0; i < 5; i++) r(i % 2 ? paper : honey, 109 + i, 95 + 3 * i, 14 - i)
  }
  // Dark timber proscenium. Curtains gather at the sides of the screen.
  for (const right of [false, true]) {
    ctx.save()
    if (right) {
      ctx.translate(240, 0)
      ctx.scale(-1, 1)
    }
    p(pine, [
      [12, 108],
      [28, 50],
      [32, 64],
      [42, 62],
      [41, 73],
      [52, 70],
      [49, 84],
      [62, 82],
      [56, 97],
      [74, 96],
      [68, 109],
    ])
    for (let j = 0; j < 6; j++) e("#49887b", 33 + 5 * j, 72 + 5 * j, 2, 4)
    r(ink, 0, 0, 16, 118)
    r("#803c42", 4, 0, 9, 118)
    r("#c36a49", 4, 0, 2, 118)
    p(plum, [
      [11, 0],
      [71, 0],
      [63, 22],
      [49, 38],
      [26, 61],
      [40, 112],
      [11, 112],
    ])
    p(berry, [
      [12, 0],
      [64, 0],
      [57, 25],
      [38, 43],
      [22, 60],
      [36, 108],
      [12, 108],
    ])
    p(coral, [
      [20, 0],
      [29, 0],
      [18, 53],
    ])
    p(coral, [
      [44, 0],
      [56, 0],
      [24, 48],
    ])
    r(honey, 10, 55, 20, 5)
    r("#ffea92", 10, 55, 20, 2)
    r("#cf7c36", 10, 60, 20, 2)
    r(honey, 28, 58, 2, 13)
    e(honey, 29, 72, 3, 4)
    ctx.restore()
  }
  r(ink, 0, 0, 240, 13)
  for (let x = 0; x <= 240; x += 30) {
    e(plum, x, 7, 16, 13)
    e(honey, x, 7, 15, 11)
    e(berry, x, 6, 15, 10)
    e("#c74946", x, 5, 12, 7)
    r("#ea6b49", x - 4, 9, 8, 1)
  }
  for (let x = 15; x < 240; x += 30) {
    r(honey, x, 11, 1, 9)
    star(ctx, x, 20)
  }
  r(plum, 0, 0, 240, 6)
  r(coral, 0, 3, 240, 2)
  r(ink, 0, 0, 240, 2)
  r(ink, 0, 110, 240, 34)
  r("#a25242", 0, 112, 240, 29)
  for (let j = 0; j < 3; j++) {
    r("#de8756", 0, 112 + j * 9, 240, 6)
    r("#efaa64", 0, 112 + j * 9, 240, 2)
    for (let i = 0; i < 6; i++) r("#b06048", 18 + i * 45 - j * 12, 113 + j * 9, 12, 1)
  }
  r(plum, 0, 132, 240, 11)
  r("#f5b669", 0, 131, 240, 2)
  for (let i = 0; i < 14; i++) r("#874044", 6 + 17 * i, 135, 11, 4)
  e("#834443", 35, 126, 30, 5)
  if (scene === "kitten") e("#834443", 206, 126, 26, 5)
  for (const [x, y] of [
    [42, 36],
    [172, 30],
    [198, 44],
    [123, 62],
    [116, 79],
    [55, 68],
  ])
    star(ctx, x, y, paper)
}
