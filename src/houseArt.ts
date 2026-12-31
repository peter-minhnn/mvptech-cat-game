import { ink, paper, pixels, drawCat, catFrame } from "./pixels"
import { coatOf } from "./coats"
import type { Cat } from "./game"
import type { RoomId } from "./houseState"
import type { Item } from "./house"

type Ctx = CanvasRenderingContext2D
export type View = RoomId | "river" | "meadow" | "hill" | "party"
const red = "#c54e48",
  pink = "#ff9581",
  yellow = "#ffcf54",
  sun = "#ffe9a4",
  blue = "#486aad",
  sky = "#90d4df",
  pine = "#306259",
  green = "#569264",
  mint = "#a4cc73",
  wood = "#965437",
  oak = "#c67d4e",
  sand = "#f3b679"

export function prop(ctx: Ctx, id: Item, x = 0, y = 0, scale = 1) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(scale, scale)
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const bar = (a: number, b: number, w: number, h: number, c: string) => {
    r(ink, a - 1, b - 1, w + 2, h + 2)
    r(c, a, b, w, h)
  }
  switch (id) {
    case "cake":
      e(ink, 18, 27, 17, 5)
      e(sky, 18, 26, 16, 4)
      bar(5, 15, 26, 11, red)
      r(sun, 5, 19, 26, 4)
      e(ink, 18, 15, 14, 5)
      e(paper, 18, 15, 13, 4)
      for (const x of [8, 16, 24]) e(pink, x, 17, 2, 2)
      r(blue, 17, 7, 3, 8)
      r(yellow, 17, 3, 3, 4)
      r(red, 18, 2, 1, 3)
      break
    case "scale":
      bar(4, 9, 28, 22, blue)
      r(sky, 4, 9, 28, 18)
      bar(10, 9, 16, 8, paper)
      r(red, 18, 11, 2, 5)
      for (const x of [11, 24]) {
        e(pine, x, 23, 3, 2)
        r(pine, x - 2, 19, 2, 2)
        r(pine, x + 1, 19, 2, 2)
      }
      break
    case "clippers":
      for (const s of [-1, 1]) {
        const cx = 18 + s * 8
        for (let i = 0; i < 15; i++) {
          let x = 18 + s * Math.round((i - 7) * 0.85)
          r(ink, x - 2, i + 6, 5, 4)
          r(paper, x - 1, i + 7, 3, 2)
        }
        e(ink, cx, 25, 7, 7)
        e(red, cx, 25, 6, 6)
        e(ink, cx, 25, 4, 4)
        e(pink, cx, 25, 3, 3)
      }
      e(ink, 18, 15, 3, 3)
      e(yellow, 18, 15, 2, 2)
      break
    case "cotton":
      for (const tint of [ink, sky, paper]) {
        const d = tint === ink ? 0 : tint === sky ? 1 : 2
        for (const [x, y] of [
          [11, 21],
          [17, 13],
          [25, 20],
          [18, 23],
        ])
          e(tint, x, y - d, 9 - d, 8 - d)
      }
      r(sky, 12, 18, 4, 2)
      r(sky, 19, 23, 3, 2)
      break
    case "parcel":
      bar(5, 12, 26, 18, pink)
      bar(3, 9, 30, 7, red)
      r(yellow, 15, 10, 6, 20)
      for (const x of [13, 22]) {
        e(ink, x, 7, 6, 4)
        e(yellow, x, 7, 5, 3)
        e(oak, x, 7, 2, 1)
      }
      break
    case "badge":
      bar(11, 19, 14, 13, red)
      e(ink, 18, 14, 12, 12)
      e(yellow, 18, 14, 11, 11)
      e(oak, 18, 16, 5, 4)
      for (const x of [12, 18, 24]) e(oak, x, x === 18 ? 8 : 10, 2, 2)
      break
    case "key":
      ctx.save()
      ctx.translate(19, 17)
      ctx.rotate(Math.PI / 4)
      bar(-2, 0, 5, 17, yellow)
      bar(1, 10, 6, 3, yellow)
      bar(1, 15, 5, 3, yellow)
      e(ink, 0, -7, 10, 10)
      e(yellow, 0, -7, 9, 9)
      e(ink, 0, -7, 5, 5)
      e(red, 0, -7, 4, 4)
      r(paper, -5, -14, 5, 2)
      r(paper, -1, 4, 1, 9)
      ctx.restore()
      break
    case "cup":
      bar(22, 12, 10, 9, red)
      r(paper, 24, 14, 6, 5)
      bar(6, 9, 17, 16, pink)
      r(red, 7, 20, 15, 5)
      r(paper, 8, 11, 3, 8)
      r(yellow, 14, 13, 5, 5)
      break
    case "shelf":
      bar(2, 17, 32, 5, sand)
      bar(6, 23, 4, 6, oak)
      bar(26, 23, 4, 6, oak)
      bar(5, 6, 5, 10, blue)
      bar(11, 9, 5, 7, red)
      r(paper, 6, 8, 3, 1)
      break
    case "bag":
    case "box":
      bar(3, 8, 30, 22, oak)
      r(wood, 4, 9, 28, 7)
      r(sand, 4, 17, 28, 10)
      bar(15, 17, 6, 7, sun)
      p(ink, [
        [3, 14],
        [0, 8],
        [31, 8],
        [36, 14],
      ])
      r(sand, 4, 10, 25, 3)
      if (id === "bag") {
        bar(2, 15, 32, 17, oak)
        r(sand, 3, 16, 30, 11)
        r(wood, 8, 23, 4, 4)
        r(wood, 15, 21, 6, 6)
        r(wood, 24, 23, 4, 4)
      }
      break
    case "fish":
    case "bird":
    case "leaf":
      p(ink, [
        [1, 10],
        [16, 17],
        [1, 26],
      ])
      p(green, [
        [3, 13],
        [14, 17],
        [3, 23],
      ])
      e(ink, 20, 17, 13, 9)
      e(id === "fish" ? sky : id === "leaf" ? mint : sand, 20, 17, 12, 8)
      if (id === "bird") {
        p(ink, [
          [29, 15],
          [36, 18],
          [29, 20],
        ])
        r(wood, 14, 26, 2, 4)
        r(wood, 22, 26, 2, 4)
        e(wood, 13, 18, 7, 4)
      }
      if (id === "leaf") {
        r(green, 8, 17, 22, 2)
        r(green, 18, 14, 2, 4)
        r(green, 23, 18, 2, 4)
      } else {
        e(ink, 26, 15, 2, 2)
        r(paper, 26, 14)
        if (id === "fish") {
          r(blue, 15, 11, 3, 8)
          r(blue, 20, 9, 2, 8)
          r(paper, 18, 20, 9, 2)
        }
      }
      break
    case "chicken":
      bar(6, 20, 10, 5, paper)
      e(ink, 7, 26, 5, 5)
      e(paper, 7, 26, 4, 4)
      e(ink, 22, 15, 11, 11)
      e(wood, 22, 15, 10, 10)
      e(oak, 21, 13, 9, 8)
      r(sand, 17, 8, 9, 3)
      break
    case "pot":
    case "bowl":
    case "basket":
      if (id === "pot") {
        bar(0, 16, 36, 4, red)
        bar(5, 11, 26, 17, blue)
        bar(4, 9, 28, 4, sky)
        bar(14, 5, 8, 3, red)
        r(paper, 9, 15, 3, 8)
        break
      }
      e(ink, 18, 25, 16, 5)
      e(id === "bowl" ? red : wood, 18, 25, 14, 4)
      bar(4, 17, 28, 8, id === "bowl" ? pink : sand)
      e(ink, 18, 16, 16, 6)
      e(paper, 18, 16, 14, 5)
      e(wood, 18, 16, 12, 4)
      if (id === "bowl") {
        for (let i = 0; i < 6; i++) e(oak, 10 + i * 3, 13 + (i % 3), 3, 2)
        r(sun, 14, 23, 8, 3)
      } else for (let i = 0; i < 4; i++) r(oak, 7 + 6 * i, 22, 3, 5)
      break
    case "jug":
    case "dryer":
    case "shower":
      bar(20, 17, 6, 14, blue)
      bar(8, 8, 21, 13, sky)
      bar(3, 10, 7, 9, blue)
      r(paper, 13, 10, 11, 2)
      if (id === "jug") {
        bar(13, 18, 17, 12, blue)
        r(sky, 14, 19, 16, 7)
        r(yellow, 20, 21, 4, 4)
      } else if (id === "shower") {
        for (let i = 0; i < 3; i++) r(sky, 3 + 5 * i, 22 + 3 * (i % 2), 2, 6)
      } else e(blue, 24, 15, 3, 3)
      break
    case "ball":
    case "roll":
    case "snow":
    case "moon":
      e(ink, 18, 18, 14, 14)
      e(id === "ball" ? "#744279" : id === "moon" ? yellow : sky, 18, 18, 13, 13)
      e(id === "ball" ? "#a374ba" : id === "moon" ? sun : paper, 17, 16, 12, 11)
      if (id === "roll") {
        e(ink, 18, 18, 7, 7)
        e(sand, 18, 18, 6, 6)
        e(wood, 18, 18, 4, 4)
        r(blue, 15, 5, 6, 2)
      }
      if (id === "ball") {
        for (const a of [10, 16])
          p("#ebc0eb", [
            [6, a + 7],
            [17, a - 4],
            [21, a - 3],
            [8, a + 10],
          ])
      }
      if (id === "snow") {
        r(ink, 11, 15, 3, 3)
        r(ink, 21, 15, 3, 3)
        r(oak, 15, 19, 6, 2)
      }
      break
    case "sock":
      bar(14, 4, 13, 22, red)
      bar(6, 20, 20, 9, red)
      bar(12, 4, 17, 5, paper)
      r(paper, 7, 21, 6, 7)
      r(yellow, 16, 12, 10, 3)
      break
    case "pillow":
    case "cushion": {
      const trim = id === "pillow" ? sky : pink
      e(ink, 18, 20, 17, 10)
      e(id === "pillow" ? blue : red, 18, 20, 16, 9)
      e(trim, 18, 18, 16, 8)
      e(id === "pillow" ? paper : sun, 18, 17, 14, 7)
      for (const x of [8, 26]) {
        r(trim, x, 12, 2, 10)
        r(trim, x === 8 ? 10 : 25, 11, 1, 3)
        r(trim, x === 8 ? 10 : 25, 20, 1, 3)
      }
      e(trim, 18, 18, 3, 2)
      for (let j = 0; j < 3; j++) r(trim, 14 + j * 3, 14 + (j === 1 ? -1 : 0), 2, 2)
      break
    }
    case "towel":
      bar(3, 9, 30, 20, "#dc7060")
      r(sun, 4, 10, 28, 14)
      r(pink, 9, 10, 3, 14)
      r(pink, 24, 10, 3, 14)
      bar(6, 6, 25, 7, pink)
      r(paper, 10, 7, 3, 5)
      break
    case "butterfly":
    case "ribbon":
      for (const s of [-1, 1]) {
        e(ink, 18 + s * 8, 14, 8, 9)
        e(red, 18 + s * 8, 14, 7, 8)
        e(pink, 18 + s * 9, 12, 5, 5)
        e(ink, 18 + s * 7, 23, 6, 6)
        e(id === "ribbon" ? red : yellow, 18 + s * 7, 23, 5, 5)
        r(paper, 17 + s * 9, 10, 3, 3)
      }
      bar(16, 12, 4, 12, id === "ribbon" ? yellow : wood)
      if (id === "butterfly") {
        r(ink, 14, 6, 2, 6)
        r(ink, 20, 6, 2, 6)
      }
      break
    case "bell":
      e(ink, 18, 26, 4, 5)
      e(ink, 18, 16, 11, 12)
      e(yellow, 18, 17, 10, 11)
      bar(5, 22, 26, 4, oak)
      r(paper, 12, 10, 4, 8)
      break
    case "foot":
      e(ink, 18, 23, 9, 7)
      for (let i = 0; i < 4; i++) e(ink, 6 + i * 8, 12 - (i % 3 ? 4 : 0), 3, 4)
      break
    case "glass":
      for (let i = 0; i < 12; i++) {
        r(ink, 18 + i, 18 + i, 6, 6)
        r(oak, 19 + i, 19 + i, 4, 4)
      }
      e(ink, 14, 14, 12, 12)
      e(blue, 14, 14, 11, 11)
      e(sky, 14, 14, 9, 9)
      r(paper, 9, 9, 7, 2)
      r(paper, 8, 12, 2, 3)
      break
    case "light":
      bar(13, 4, 10, 27, wood)
      e(ink, 18, 17, 13, 11)
      e(red, 18, 17, 12, 10)
      e(pink, 18, 17, 8, 10)
      bar(16, 9, 4, 16, yellow)
      r(yellow, 17, 29, 2, 6)
      break
    case "soap":
      bar(4, 14, 26, 14, pink)
      r(sun, 6, 15, 22, 8)
      for (let i = 0; i < 4; i++) {
        e(blue, 10 + i * 6, 9 + (i % 2) * 6, 4, 4)
        e(paper, 10 + i * 6, 9 + (i % 2) * 6, 3, 3)
      }
      break
    case "seeds":
      bar(7, 4, 22, 28, yellow)
      r(wood, 8, 7, 20, 2)
      r(sand, 8, 26, 20, 3)
      e(wood, 18, 18, 6, 7)
      e(sun, 18, 18, 5, 6)
      r(green, 17, 13, 3, 10)
      break
    case "plant":
      bar(9, 20, 18, 12, oak)
      bar(6, 18, 24, 5, sand)
      r(pine, 17, 7, 3, 12)
      e(pine, 11, 11, 7, 5)
      e(green, 24, 7, 7, 5)
      r(mint, 21, 5, 7, 2)
      break
    case "flower":
      for (const [a, b] of [
        [11, 12],
        [24, 12],
        [10, 22],
        [26, 22],
        [18, 27],
        [18, 6],
      ]) {
        e(red, a, b, 6, 6)
        e(paper, a, b, 5, 5)
      }
      e(wood, 18, 17, 7, 7)
      e(yellow, 18, 16, 6, 6)
      break
    case "boat":
      p(ink, [
        [1, 16],
        [34, 16],
        [27, 27],
        [9, 27],
      ])
      p(red, [
        [4, 18],
        [31, 18],
        [26, 25],
        [10, 25],
      ])
      p(ink, [
        [10, 18],
        [17, 4],
        [26, 18],
      ])
      p(sun, [
        [12, 17],
        [17, 7],
        [24, 17],
      ])
      break
    case "kite":
      p(ink, [
        [3, 13],
        [16, 1],
        [31, 13],
        [16, 30],
      ])
      p(yellow, [
        [6, 13],
        [16, 3],
        [28, 13],
        [16, 27],
      ])
      p(red, [
        [16, 3],
        [28, 13],
        [16, 27],
      ])
      r(ink, 5, 13, 23, 1)
      r(red, 15, 29, 3, 5)
      r(red, 19, 32, 6, 2)
      break
    case "branch":
      bar(3, 18, 30, 5, wood)
      bar(13, 10, 4, 9, wood)
      e(green, 12, 8, 6, 4)
      break
    case "star":
      p(ink, [
        [18, 0],
        [23, 11],
        [35, 13],
        [26, 22],
        [28, 35],
        [18, 28],
        [6, 34],
        [9, 22],
        [0, 12],
        [12, 11],
      ])
      p(yellow, [
        [18, 4],
        [22, 13],
        [31, 14],
        [24, 21],
        [26, 31],
        [18, 25],
        [9, 30],
        [11, 21],
        [4, 14],
        [14, 13],
      ])
      r(sun, 15, 13, 6, 6)
      break
    case "brush":
    case "comb":
      bar(14, 12, 7, 20, wood)
      bar(5, 6, 25, 13, sand)
      for (let i = 0; i < 5; i++) r(ink, 8 + i * 5, 11, 2, 7)
      break
    case "map":
      bar(2, 7, 32, 23, sun)
      r(sand, 13, 8, 3, 21)
      r(sand, 23, 8, 3, 21)
      for (let i = 0; i < 6; i++) r(red, 6 + i * 4, 18 + Math.round(Math.sin(i) * 5), 2, 2)
      break
    case "rope":
      bar(5, 28, 26, 5, wood)
      bar(12, 4, 12, 24, sand)
      for (let i = 0; i < 6; i++) r(wood, 12, 5 + i * 4, 12, 2)
      break
    case "tent":
      tent(ctx, 0, 4, false)
      break
  }
  ctx.restore()
}

export function tent(ctx: Ctx, x: number, y: number, ribbon: boolean) {
  const { rect: r, poly: p } = pixels(ctx)
  ctx.save()
  ctx.translate(x, y)
  p(ink, [
    [0, 27],
    [14, 0],
    [24, 0],
    [36, 27],
  ])
  p(oak, [
    [17, 2],
    [23, 2],
    [34, 26],
    [27, 26],
  ])
  p(ribbon ? "#569ca6" : red, [
    [2, 26],
    [14, 2],
    [17, 2],
    [28, 26],
  ])
  p(ink, [
    [6, 26],
    [14, 10],
    [23, 26],
  ])
  p(wood, [
    [8, 25],
    [14, 13],
    [20, 25],
  ])
  r(sun, 10, 24, 10, 2)
  r(paper, 13, 4, 6, 2)
  for (let i = 0; i < 3; i++) {
    r(sun, 8 - i * 2, 12 + i * 4, 2, 2)
    r(sun, 19 + i * 2, 12 + i * 4, 2, 2)
  }
  ctx.restore()
}

export function backdrop(
  ctx: Ctx,
  view: View,
  season: number,
  night = false,
  wall = 0,
  customPost = false,
) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const garden = ["garden", "balcony", "river", "meadow", "hill", "party"].includes(view)
  const leaves = ["#faa7a6", "#84bd66", "#e88340", "#c4e4e7"][season]
  const lawn = ["#a4cc76", "#86be6d", "#e7b264", "#dcebf3"][season]
  const horizon = night ? "#555784" : season === 3 ? "#a0c9e8" : "#87cfdf"
  function tree(x: number, y: number) {
    r(wood, x - 4, y - 6, 8, 48)
    r(oak, x - 3, y, 3, 40)
    for (const [dx, dy, a] of [
      [0, -15, 20],
      [-15, 1, 17],
      [14, 2, 15],
      [0, 4, 19],
    ]) {
      e(season === 3 ? "#83aec8" : pine, x + dx, y + dy + 2, a, a - 3)
      e(leaves, x + dx, y + dy, a, a - 3)
    }
    for (let j = 0; j < 22; j++) {
      const dx = ((j * 41) % 43) - 21,
        dy = ((j * 23) % 31) - 15
      r(j % 2 ? paper : sun, x + dx, y + dy, 3, 2)
    }
  }
  function fence(y: number) {
    r(wood, 0, y + 10, 240, 4)
    r(sand, 0, y + 10, 240, 2)
    for (let i = 0; i < 240; i += 16) {
      r(wood, i, y, 9, 25)
      r(sun, i + 1, y, 6, 22)
      r(sun, i + 3, y - 2, 2, 2)
    }
  }
  function outdoor() {
    r(horizon, 0, 0, 240, 144)
    e(night ? paper : sun, 178, 25, 14, 14)
    if (night) {
      e(horizon, 183, 21, 12, 12)
      for (let i = 0; i < 34; i++) r(paper, (i * 53) % 240, (i * 23) % 52, 2, 2)
    } else
      for (const x of [22, 97, 207]) {
        e(paper, x, 24, 22, 4)
        e(paper, x - 6, 20, 10, 8)
        e(paper, x + 6, 21, 8, 5)
      }
    e("#65948a", 165, 90, 116, 44)
    e("#779f72", 54, 78, 84, 38)
    r(lawn, 0, 75, 240, 69)
    if (view === "balcony" || view === "garden") fence(60)
    if (view === "river") {
      p("#589bb5", [
        [0, 71],
        [240, 71],
        [240, 126],
        [0, 94],
      ])
      for (let i = 0; i < 25; i++) r(sky, (i * 87) % 238, 73 + (i % 16), 11, 2)
    }
    tree(24, 36)
    tree(220, 47)
    for (let i = 0; i < 88; i++) {
      const a = (i * 37) % 240,
        b = 96 + ((i * 97) % 48)
      r(i % 3 ? leaves : paper, a, b, 3, 2)
      if (i % 3 === 0) r(yellow, a + 2, b - 2, 2, 2)
    }
    if (view === "party") {
      for (let i = 0; i < 12; i++) r(ink, i * 20, 5 + Math.floor(10 * Math.sin(i * 0.3)), 20, 2)
      for (let i = 0; i < 6; i++)
        prop(
          ctx,
          (["flower", "kite", "light", "snow"] as const)[season],
          i * 40 + 10,
          7 + Math.floor(10 * Math.sin(i * 0.6)),
          0.58,
        )
    }
  }
  if (garden) {
    outdoor()
    if (view !== "balcony") return
  } else {
    const walls = {
      hall: ["#e6a196", "#83bfae", "#a3b7dc", "#ebbf74"][wall],
      bed: "#8983af",
      kitchen: "#a5d2b1",
      bath: "#a3d6e0",
    }
    r(walls[view as keyof typeof walls], 0, 0, 240, 102)
    if (view === "bath" || view === "kitchen") {
      for (let x = 0; x < 240; x += 18) r(paper, x, 0, 1, 100)
      for (let y = 0; y < 101; y += 18) r(paper, 0, y, 240, 1)
    } else
      for (let i = 0; i < 240; i += 16) {
        r("#f8d6c342", i, 0, 7, 102)
        for (let j = 0; j < 4; j++) r("#ffdfbd", i + 3, j * 30 + (i % 32), 2, 2)
      }
    r(wood, 13, 11, 61, 56)
    r(paper, 15, 13, 57, 52)
    r(horizon, 18, 16, 51, 46)
    e(night ? paper : sun, 54, 30, 8, 8)
    e(leaves, 28, 57, 10, 12)
    e(green, 49, 61, 21, 11)
    r(paper, 18, 60, 51, 3)
    r(paper, 41, 15, 3, 47)
    r(paper, 17, 37, 52, 3)
    r(sun, 9, 65, 69, 5)
    r(wood, 9, 70, 69, 2)
    if (view === "bed") {
      r("#65547f", 11, 10, 16, 55)
      r("#65547f", 60, 10, 16, 55)
      r(yellow, 9, 41, 20, 5)
      r(yellow, 58, 41, 20, 5)
    }
    r(wood, 163, 49, 64, 5)
    prop(ctx, "plant", 194, 20, 0.85)
    for (let i = 0; i < 4; i++) {
      r([blue, sun, red, pine][i], 167 + i * 6, 31 + (i % 3) * 4, 5, 18 - (i % 3) * 4)
      r(paper, 168 + i * 6, 38 + (i % 3) * 4, 3, 2)
    }
    r(sun, 0, 97, 240, 6)
  }
  for (let i = 0; i < 4; i++) {
    const y = 101 + i * 12
    r(wood, 0, y, 240, 12)
    r(sand, 0, y, 240, 10)
    for (let j = (i % 2) * 27; j < 240; j += 52) {
      r(oak, j, y, 2, 11)
      r("#d19357", j + 6, y + 4, 13, 2)
      r(sun, j + 35, y + 7, 12, 1)
    }
  }
  if (view === "hall") {
    r(wood, 8, 82, 72, 24)
    r(red, 10, 74, 68, 29)
    r("#f28170", 13, 76, 62, 18)
    r(pink, 10, 91, 68, 6)
    for (const x of [5, 72]) {
      r(wood, x, 85, 10, 19)
      r(red, x, 86, 9, 14)
    }
    prop(ctx, "pillow", 18, 70, 0.8)
    if (!customPost) prop(ctx, "rope", 175, 54, 1.5)
  } else if (view === "bed") {
    r(wood, 7, 74, 100, 34)
    r(sun, 11, 76, 96, 21)
    r("#6791bf", 12, 86, 94, 16)
    r(paper, 30, 86, 4, 16)
    prop(ctx, "pillow", 12, 64, 0.94)
    for (const x of [96, 117, 138]) {
      r(ink, x, 0, 1, 10 + (x % 9))
      prop(ctx, "star", x - 7, 9 + (x % 9), 0.45)
    }
  } else if (view === "kitchen") {
    for (const x of [0, 169]) {
      r(wood, x, 72, 71, 31)
      r(paper, x, 70, 71, 5)
      for (let i = 0; i < 2; i++) {
        r(oak, x + i * 33 + 4, 79, 29, 20)
        r(sun, x + i * 33 + 8, 83, 9, 2)
      }
    }
    prop(ctx, "pot", 20, 46, 0.85)
    prop(ctx, "cup", 172, 52, 0.7)
  } else if (view === "bath") {
    e(blue, 45, 90, 42, 18)
    e(paper, 45, 87, 42, 18)
    e(sky, 45, 81, 39, 9)
    for (let i = 0; i < 7; i++) e(paper, 18 + i * 9, 77 - (i % 3) * 3, 5, 5)
    prop(ctx, "towel", 172, 62, 1.16)
  } else {
    prop(ctx, "plant", 8, 57, 1.4)
    prop(ctx, "plant", 181, 42, 1.8)
  }
  e("#73444c", 120, 121, 77, 19)
  e(view === "bed" ? blue : pine, 120, 119, 77, 19)
  e(sun, 120, 118, 71, 16)
  e(view === "bed" ? "#828fc5" : "#65a8a0", 120, 118, 68, 14)
}

export function saveCamp(c: Cat) {
  const out = document.createElement("canvas")
  out.width = 1440
  out.height = 1008
  const ctx = out.getContext("2d")!
  ctx.scale(6, 6)
  ctx.imageSmoothingEnabled = false
  backdrop(ctx, "bed", 0, true)
  prop(ctx, "tent", 51, 0, 3.9)
  // drawCat clears its own canvas each frame. Composite the transparent sprite over the tent.
  const sprite = document.createElement("canvas")
  sprite.width = sprite.height = 112
  const brush = sprite.getContext("2d")!
  for (const i of [0, 1]) {
    drawCat(
      brush,
      i ? "calico" : coatOf(c),
      "happy",
      catFrame("happy", 0),
      undefined,
      i ? "muc" : c.house?.look,
    )
    ctx.save()
    if (i) {
      ctx.translate(196, 0)
      ctx.scale(-1, 1)
    }
    ctx.drawImage(sprite, i ? 0 : 44, 49, 74, 74)
    ctx.restore()
  }
  prop(ctx, c.house?.camp?.choices[4] ? "ribbon" : "light", 105, 16, 0.83)
  ctx.fillStyle = paper
  ctx.fillRect(0, 144, 240, 24)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.textAlign = "center"
  ctx.fillStyle = ink
  ctx.font = "68px VT323"
  ctx.fillText(c.name + " và Mực • Ngày " + c.house!.camp!.days[4] + " • Căn cứ bí mật", 720, 957, 1330)
  const link = document.createElement("a")
  link.download = "meo-oi-can-cu.png"
  link.href = out.toDataURL()
  link.click()
}
