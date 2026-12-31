import { ink, paper, pixels } from "./pixels"

const gold = "#ffdc65",
  tomato = "#df6050",
  shade = "#913f42",
  honey = "#dd8c44",
  wood = "#854834",
  peach = "#ffa17d",
  cream = "#ffecbc",
  sky = "#98d9f3",
  blue = "#4c7cbe",
  mint = "#61bca3",
  dark = "#275a60",
  white = "#fffdf0",
  leaf = "#489261",
  pink = "#ff98ac"

// Each tool is transparent outside its silhouette, including the floating copy while dragging.
export const tools = [
  "cup",
  "cake",
  "tea",
  "yarn",
  "bed",
  "food",
  "litter",
  "food",
  "water",
  "sponge",
  "foam",
  "bike",
  "fish",
  "puddle",
  "camera",
] as const
export type Tool = (typeof tools)[number]
export function paintTool(ctx: CanvasRenderingContext2D, tool: Tool) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  ctx.clearRect(0, 0, 32, 32)
  if (tool === "cup") {
    e(ink, 23, 16, 7, 6)
    e(paper, 23, 16, 5, 4)
    e(ink, 23, 16, 3, 2)
    e(ink, 15, 25, 14, 3)
    e(mint, 15, 25, 12, 2)
    e(ink, 13, 18, 10, 8)
    r(ink, 3, 9, 21, 10)
    e(paper, 13, 18, 8, 6)
    r(white, 5, 10, 17, 9)
    e(ink, 13, 9, 10, 3)
    e(wood, 13, 9, 8, 2)
    r(cream, 9, 8, 8)
    r(tomato, 10, 15, 7, 3)
    r(tomato, 11, 14, 2)
    r(tomato, 14, 14, 2)
    r(tomato, 11, 18, 5)
    r(tomato, 13, 19)
  } else if (tool === "tea") {
    p(ink, [
      [4, 8],
      [28, 8],
      [25, 31],
      [7, 31],
    ])
    p("#edac73", [
      [6, 10],
      [26, 10],
      [23, 29],
      [9, 29],
    ])
    r(cream, 8, 12, 17, 4)
    r(white, 9, 13, 2, 9)
    for (const [x, y] of [
      [12, 26],
      [17, 26],
      [21, 24],
      [16, 21],
    ])
      e(ink, x, y, 2, 2)
    p(ink, [
      [14, 9],
      [19, 0],
      [24, 0],
      [19, 10],
    ])
    p(tomato, [
      [16, 9],
      [20, 1],
      [22, 1],
      [18, 9],
    ])
    r(ink, 3, 7, 26, 6)
    r(mint, 5, 8, 22, 3)
  } else if (tool === "cake") {
    e(ink, 16, 25, 15, 4)
    e(white, 16, 25, 13, 3)
    r(ink, 4, 12, 24, 14)
    r(honey, 6, 13, 20, 11)
    r(cream, 6, 13, 20, 5)
    r(pink, 6, 19, 20, 3)
    for (const x of [7, 13, 19, 25]) e(ink, x, 12, 4, 4)
    for (const x of [7, 13, 19, 25]) e(paper, x, 12, 3, 3)
    e(ink, 16, 7, 5, 5)
    e(tomato, 16, 7, 4, 4)
    r(white, 14, 5, 2, 2)
    r(leaf, 16, 1, 5, 3)
  } else if (tool === "yarn") {
    e(ink, 14, 15, 12, 12)
    e("#955eae", 14, 15, 10, 10)
    for (let i = 0; i < 3; i++)
      p("#e9a1df", [
        [5 + 3 * i, 15 - 3 * i],
        [8 + 3 * i, 13 - 3 * i],
        [19 + 3 * i, 21 - 3 * i],
        [16 + 3 * i, 23 - 3 * i],
      ])
    r(ink, 12, 26, 17, 3)
    r(ink, 27, 23, 4, 6)
    r("#bf78ba", 12, 27, 16)
  } else if (tool === "bed" || tool === "litter") {
    e(ink, 16, 19, 15, 9)
    e(tool === "bed" ? tomato : blue, 16, 18, 13, 8)
    e(ink, 16, 16, 13, 5)
    e(cream, 16, 16, 11, 4)
    if (tool === "bed") {
      r(peach, 11, 16, 11, 10)
      r(white, 11, 23, 11, 2)
    } else {
      for (const x of [11, 17, 21]) e(wood, x, 15 + (x % 3), 2, 2)
      r(ink, 23, 3, 4, 13)
      r(ink, 20, 12, 10, 7)
      r(mint, 24, 4, 2, 10)
      r(mint, 21, 13, 8, 4)
    }
  } else if (tool === "food" || tool === "water") {
    e(ink, 16, 21, 14, 8)
    e(tool === "water" ? blue : tomato, 16, 20, 12, 7)
    e(ink, 16, 16, 15, 5)
    e(tool === "water" ? sky : cream, 16, 16, 13, 3)
    r(paper, 13, 22, 6, 2)
    r(paper, 15, 24, 2)
    if (tool === "food") {
      for (const x of [8, 14, 20, 24, 11, 17]) {
        const y = (x % 3) + 11
        e(wood, x, y, 3, 3)
        e(honey, x - 1, y - 1, 2, 1)
      }
    } else {
      p(blue, [
        [16, 1],
        [21, 9],
        [20, 13],
        [12, 13],
        [11, 9],
      ])
      e(sky, 16, 10, 3, 3)
      r(white, 14, 9, 2, 2)
    }
  } else if (tool === "foam" || tool === "sponge") {
    if (tool === "sponge") {
      r(ink, 2, 12, 28, 15)
      r(honey, 4, 13, 24, 12)
      r(gold, 4, 13, 24, 8)
      r(honey, 19, 16, 3, 3)
      r(honey, 9, 19, 2, 2)
    }
    for (const [x, y, s] of tool === "foam"
      ? [
          [9, 10, 6],
          [24, 6, 4],
          [18, 20, 10],
          [5, 25, 3],
        ]
      : [
          [8, 10, 5],
          [16, 7, 4],
          [23, 11, 3],
        ]) {
      e("#355486", x, y, s, s)
      e(sky, x, y, s - 1, s - 1)
      e("#d9fbff", x, y - 1, s - 2, s - 2)
      r(white, x - s / 2, y - s / 2, s / 2 + 1, 2)
    }
  } else if (tool === "fish") {
    e(wood, 16, 16, 14, 14)
    e(gold, 16, 15, 13, 13)
    e(honey, 16, 15, 11, 11)
    e("#fff28a", 16, 15, 9, 9)
    e(tomato, 14, 15, 6, 4)
    r(ink, 11, 14, 2, 2)
    p(tomato, [
      [18, 15],
      [23, 11],
      [23, 20],
    ])
  } else if (tool === "puddle") {
    e("#54455a", 16, 18, 16, 7)
    e("#6385bb", 16, 18, 15, 6)
    e(sky, 15, 17, 12, 4)
    r(white, 9, 15, 8)
    r(white, 19, 17, 4)
    r(blue, 4, 24, 6, 2)
  } else if (tool === "bike") {
    for (const x of [6, 25]) {
      e(ink, x, 24, 6, 6)
      e(paper, x, 24, 4, 4)
      e(blue, x, 24, 2, 2)
    }
    r(ink, 4, 17, 23, 6)
    r(tomato, 4, 18, 22, 3)
    r(ink, 23, 10, 3, 11)
    r(ink, 20, 9, 8, 3)
    r(ink, 1, 5, 16, 14)
    r(gold, 3, 7, 12, 10)
    r(honey, 3, 10, 12, 2)
    e(wood, 8, 12, 3, 2)
    r(wood, 11, 10, 2, 4)
  } else {
    r(ink, 9, 5, 12, 6)
    r(ink, 3, 7, 5, 4)
    r(ink, 1, 9, 30, 18)
    r(mint, 3, 11, 26, 14)
    r(white, 3, 11, 26, 4)
    e(ink, 15, 18, 8, 8)
    e(sky, 15, 18, 6, 6)
    e(dark, 15, 18, 4, 4)
    r(white, 12, 14, 3, 3)
    r(tomato, 24, 12, 4, 2)
  }
}

// Backdrop and counter are separate layers so the guest can peek over the counter.
export function workplace(ctx: CanvasRenderingContext2D, job: number, front: boolean) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  ctx.clearRect(0, 0, 192, 104)
  function pot(x: number, y: number) {
    r(wood, x - 7, y - 11, 14, 12)
    r(peach, x - 6, y - 9, 12, 9)
    r(wood, x - 8, y - 12, 16, 4)
    r(tomato, x - 7, y - 11, 14, 2)
    for (const i of [-1, 1, 0]) {
      e(leaf, x + 6 * i, y - 20 + Math.abs(i) * 4, 5, 7)
      e("#a2cd62", x - 1 + 6 * i, y - 22 + Math.abs(i) * 4, 3, 4)
    }
  }
  function windowAt(x: number, y: number) {
    r(wood, x, y, 41, 46)
    r(white, x + 2, y + 2, 37, 42)
    r(sky, x + 4, y + 4, 33, 36)
    e(gold, x + 27, y + 12, 5, 5)
    e("#95c279", x + 12, y + 38, 9, 12)
    e(leaf, x + 28, y + 39, 9, 9)
    r(white, x + 19, y + 3, 3, 39)
    r(white, x + 3, y + 21, 34, 3)
    r(cream, x - 3, y + 41, 47, 4)
  }
  function shelf(x: number, y: number) {
    r(wood, x, y, 35, 4)
    r(honey, x, y, 35, 2)
    for (let i = 0; i < 3; i++) {
      r(paper, x + 3 + i * 10, y - 11 - i, 8, 11 + i)
      r([tomato, mint, blue][i], x + 3 + i * 10, y - 9, 8, 6)
      r(ink, x + 3 + i * 10, y - 12 - i, 8, 2)
    }
  }
  function planks(y: number) {
    r("#bf7756", 0, y, 192, 104 - y)
    for (let row = 0; row < 4; row++) {
      const v = y + row * 11
      r("#ebaf77", 0, v, 192, 9)
      r("#ffcb89", 0, v, 192)
      for (let x = -35 + (row % 2) * 35; x < 192; x += 68) {
        r("#af6848", x, v, 2, 10)
        r("#d89058", x + 20, v + 4, 17)
        r("#ffd191", x + 14, v + 6, 9)
      }
    }
  }
  if (front) {
    if (job === 0) {
      planks(73)
      r(wood, 0, 72, 192, 3)
      e(wood, 96, 88, 35, 10)
      e(white, 96, 87, 34, 9)
      e("#e1a88e", 96, 86, 29, 6)
      e("#fff3cf", 96, 87, 28, 5)
      pot(17, 92)
      r(wood, 151, 78, 28, 17)
      r(mint, 153, 80, 24, 13)
      r(paper, 158, 84, 13, 2)
      r(paper, 158, 88, 9)
    }
    if (job === 2) {
      e(dark, 96, 77, 57, 24)
      e("#53b3c3", 96, 76, 55, 23)
      e("#87d9df", 92, 75, 51, 19)
      e(blue, 96, 73, 59, 12)
      e(sky, 96, 71, 57, 12)
      for (let i = 0; i < 10; i++) e(white, 46 + i * 11, 71 + (i % 4) * 2, 8, 7 - (i % 3))
      r(white, 46, 76, 99, 4)
      r(white, 64, 88, 13, 2)
      e(honey, 140, 73, 10, 5)
      e(gold, 140, 71, 9, 5)
      e(gold, 135, 65, 5, 5)
      r(ink, 132, 64, 2, 2)
      r(tomato, 127, 67, 5, 2)
    }
    if (job === 3)
      for (const x of [7, 185])
        for (const y of [8, 96]) {
          r(paper, x < 96 ? x : x - 13, y, 14, 2)
          r(paper, x, y < 52 ? y : y - 12, 2, 14)
        }
    return
  }
  r(["#f4be85", "#ffceb1", "#99d9da", "#7776ab", "#94d7f3", "#f6c89d"][job], 0, 0, 192, 104)
  if (job === 4) {
    e(gold, 152, 12, 9, 9)
    for (let x = 0; x < 232; x += 23) {
      e("#76b778", x, 28, 20, 16 - (x % 6))
      e(leaf, x + 7, 31, 17, 12)
    }
    r("#a9d785", 0, 28, 192, 76)
    r(wood, 15, 27, 162, 77)
    r("#f5d79c", 17, 27, 158, 77)
    r("#bc7950", 19, 27, 154, 77)
    r("#eab27c", 21, 27, 150, 77)
    for (const x of [5, 184])
      for (const y of [36, 67, 98]) {
        r(leaf, x, y, 4, 2)
        e(white, x + 3, y - 2, 3, 3)
        r(gold, x + 2, y - 3, 2, 2)
      }
    for (const x of [13, 177]) {
      r(wood, x, 9, 3, 23)
      r(tomato, x - 7, 8, 16, 11)
      r(cream, x - 3, 11, 8, 4)
    }
    return
  }
  if (job === 2) {
    for (let i = 0; i < 12; i++) r("#c7f1ef", i * 16, 0, 2, 84)
    for (let i = 0; i < 6; i++) r("#c7f1ef", 0, i * 16, 192, 2)
    shelf(10, 35)
    shelf(147, 30)
    planks(82)
    pot(18, 94)
    r("#4982a6", 157, 55, 20, 31)
    r(white, 160, 56, 16, 28)
    r(pink, 160, 72, 16, 4)
    return
  }
  if (job === 3) {
    for (let i = 0; i < 36; i++) {
      const x = (i * 47) % 192,
        y = (i * 23) % 75
      r(cream, x, y, 3)
      r(cream, x + 1, y - 1, 1, 3)
    }
    e(gold, 34, 25, 13, 13)
    e("#7776ab", 40, 21, 12, 12)
    for (let i = 0; i < 9; i++) e("#afb0de", i * 25, 73, 20, 14 + (i % 3) * 6)
    r("#50496f", 0, 78, 192, 26)
    e("#2e284a", 96, 88, 62, 12)
    e("#d67287", 96, 86, 61, 11)
    e("#fde0a8", 96, 85, 53, 9)
    for (const x of [6, 170]) {
      r(shade, x, 0, 16, 77)
      r(tomato, x + 4, 0, 8, 75)
      r(gold, x - 1, 44, 18, 5)
    }
    return
  }
  for (let x = 0; x < 192; x += 16) r("#ffffff37", x, 0, 8, 80)
  planks(75)
  if (job === 0) {
    windowAt(17, 20)
    shelf(143, 51)
    for (let i = 0; i < 12; i++) {
      const color = i % 2 ? tomato : paper
      r(color, 16 * i, 0, 16, 10)
      e(color, 7 + 16 * i, 9, 8, 5)
    }
    r(wood, 88, 0, 2, 14)
    e(honey, 89, 15, 9, 5)
    r(gold, 80, 16, 19, 5)
  } else if (job === 1) {
    windowAt(20, 14)
    shelf(141, 32)
    pot(158, 70)
    e(dark, 96, 87, 62, 14)
    e(mint, 96, 86, 61, 13)
    e(cream, 96, 86, 54, 10)
    e(mint, 96, 86, 50, 9)
    p(tomato, [
      [8, 0],
      [21, 0],
      [19, 40],
      [8, 58],
    ])
    p(tomato, [
      [61, 0],
      [73, 0],
      [73, 60],
      [63, 39],
    ])
  } else {
    for (const x of [9, 69, 129]) {
      r(wood, x, 31, 54, 61)
      r(honey, x + 2, 33, 50, 57)
      r("#6c4547", x + 5, 36, 44, 47)
      r(peach, x + 3, 82, 48, 7)
      r(wood, x, 29, 54, 5)
      r(mint, x + 1, 30, 52, 3)
    }
    r(tomato, 90, 3, 12, 24)
    r(tomato, 84, 9, 24, 12)
  }
}
