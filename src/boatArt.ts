import { ink, paper, pixels, modelSprite, drawProp } from "./pixels"
import { kitten } from "./picture"
import { drawMuc } from "./mucArt"
import type { Cat } from "./game"
import type { Drawing } from "./boatState"

type Brush = CanvasRenderingContext2D

function lamp(ctx: Brush, x: number, y: number, gold: boolean) {
  const { ellipse: e, rect: r } = pixels(ctx)
  r("#793348", x - 4, y - 8, 9, 17)
  e("#793348", x, y, 7, 6)
  e(gold ? "#f99e45" : "#e35952", x, y, 6, 5)
  e(gold ? "#ffe27e" : "#ff9d5d", x, y, 4, 5)
  r("#fff0aa", x - 2, y - 4, 2, 8)
  r("#ffca56", x - 1, y + 8, 2, 5)
}

// A 224 × 144 terrace, with a separate waterline for the tiny race course.
export function waterside(ctx: Brush, scene: "pond" | "race" | "night" | "photo", wet = false) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const night = scene === "night" || scene === "photo",
    race = scene === "race",
    pool = !race && scene !== "photo"
  const bank = race ? 61 : 86
  const sky = night
    ? ["#292950", "#444377", "#745d93", "#eb9282"]
    : wet
      ? ["#7694b6", "#92b1c7", "#b8cfda", "#ffdebc"]
      : ["#78cce8", "#90ddef", "#b4e7ee", "#ffe8b9"]
  for (let i = 0; i < 4; i++) r(sky[i], 0, i * 16, 224, 20)
  if (night) {
    for (let i = 1; i <= 34; i++) {
      const x = (i * 53) % 223,
        y = 6 + ((i * i * 17) % 36)
      r("#ffeeb6", x, y, 1 + (i % 2), 1 + (i % 2))
      if (i % 5 === 0) {
        r(paper, x - 1, y, 4, 1)
        r(paper, x, y - 1, 1, 4)
      }
    }
    e("#ffdf8b", 111, 23, 12, 12)
    e("#ffefab", 111, 22, 11, 11)
    e("#444377", 115, 19, 10, 10)
    for (const side of [0, 1]) {
      for (let i = 0; i < 83; i++) {
        r("#242343", side ? 223 - i : i, 5 + 8 * Math.sin((i / 81) * Math.PI) - i * 0.1, 1, 2)
      }
      for (const [x, y] of [
        [16, 19],
        [41, 25],
        [69, 13],
      ]) {
        const cx = side ? 223 - x : x
        r("#422943", cx, y - 14, 1, 10)
        lamp(ctx, cx, y, !side)
      }
    }
  } else {
    if (!wet) {
      e("#fff2b3", 112, 25, 13, 13)
      e("#ffcf52", 112, 25, 10, 10)
    }
    for (const [x, y] of [
      [43, 25],
      [88, 14],
      [153, 21],
      [190, 30],
    ]) {
      const tone = wet ? "#c8d9e2" : paper
      e(tone, x, y, 11, 4)
      e(tone, x + 9, y - 4, 8, 6)
      e(tone, x + 17, y, 8, 4)
      r(tone, x - 10, y, 35, 4)
    }
  }
  for (let x = -12; x < 250; x += 28) {
    e(night ? "#584f80" : wet ? "#6a99a1" : "#85c296", x, 64, 30, 15 + (((x + 28) * 7) % 19))
    e(night ? "#393e6a" : wet ? "#477b81" : "#4b976d", x + 8, 69, 22, 12 + (((x + 45) * 13) % 17))
  }
  for (const [x, y] of [
    [11, 45],
    [46, 48],
    [126, 47],
    [196, 42],
  ]) {
    r(night ? "#79517a" : "#ffe5b9", x - 11, y, 22, 17)
    p(night ? "#3b294f" : "#b95343", [
      [x - 16, y],
      [x, y - 12],
      [x + 16, y],
      [x + 16, y + 3],
      [x - 16, y + 3],
    ])
    r(night ? "#ad5569" : "#ea8157", x - 13, y - 1, 26, 2)
    for (const dx of [-8, 3]) r(night || wet ? "#ffcf71" : "#835856", x + dx, y + 5, 5, 6)
  }
  const water = night
    ? ["#4d538b", "#454379", "#363561"]
    : wet
      ? ["#81c3cf", "#61a6bd", "#4183a6"]
      : ["#7bdadd", "#59bfcb", "#3a9db6"]
  r(water[0], 0, 60, 224, 84)
  r(water[1], 0, bank + 14, 224, 70)
  r(water[2], 0, bank + 45, 224, 47)
  for (let i = 0; i < 68; i++) {
    const y = 63 + ((i * 17) % 80)
    r(i % 2 ? water[0] : water[2], (i * 49) % 225, y, (i % 11) + 2, 1)
  }
  for (let i = 0; i < 6; i++) r(night ? "#e9a375" : "#ffe4a1", 104 + (i % 3) * 4, 62 + i * 3, 15 - i, 1)
  r(night ? "#523248" : "#804234", 0, bank - 5, 224, 7)
  r(night ? "#bd6e5b" : "#edac6d", 0, bank - 5, 224, 3)
  if (!night)
    for (let i = 0; i < 13; i++) {
      const x = i * 19
      r("#72443c", x, 0, 1, 6 + (i % 3))
      p(["#f36f56", "#fff3c9", "#ffbd50", "#5086b5"][i % 4], [
        [x - 8, 0],
        [x + 8, 0],
        [x, 8 + (i % 4)],
      ])
    }
  if (pool) {
    r(night ? "#7d4350" : "#d18a53", 0, bank, 224, 65)
    for (let y = bank + 2; y < 144; y += 13) {
      r(night ? "#e1956c" : "#ffcb88", 0, y, 224, 2)
      r(night ? "#543447" : "#995235", 0, y + 12, 224, 1)
    }
    // A round wooden wash tub, with the whole top available as a drop target.
    r("#643742", 9, 104, 206, 21)
    e("#603542", 112, 122, 102, 19)
    for (let x = 11; x < 215; x += 12) {
      const d = Math.sqrt(1 - ((x + 5 - 112) / 104) ** 2)
      r(night ? "#ad5b4f" : "#c67d43", x, 103, 10, 18 + 17 * d)
      r(night ? "#c77557" : "#efac5b", x, 103, 2, 17 + 17 * d)
    }
    e(ink, 112, 103, 106, 25)
    e("#faba70", 112, 102, 104, 24)
    e("#ffdf9d", 112, 100, 103, 22)
    e("#904338", 112, 100, 100, 20)
    e(water[2], 112, 102, 99, 19)
    e(water[1], 112, 104, 96, 17)
    for (let x = 49; x < 180; x += 13) r(water[0], x, 93 + (x % 23), 10, 2)
    for (const x of [22, 197]) {
      r("#5d3743", x, 75, 5, 12)
      e(night ? "#25605e" : "#4e9563", x + 6, 68, 8, 10)
      e(night ? "#407674" : "#95be56", x - 2, 73, 7, 6)
    }
    r("#643336", 12, 66, 50, 13)
    r("#be6c48", 14, 68, 46, 8)
    r("#ffd998", 11, 65, 52, 3)
    r("#653739", 15, 78, 6, 11)
    r("#653739", 52, 78, 6, 11)
  } else if (race) {
    for (let x = 0; x < 220; x += 12) r("#ffecaf", x, 103, 6, 2)
    for (let i = 0; i < 16; i++) {
      r(i % 2 ? ink : paper, 202, 62 + i * 5, 4, 5)
      r(i % 2 ? paper : ink, 206, 62 + i * 5, 4, 5)
    }
  } else {
    for (const x of [18, 205, 111]) {
      for (let i = 0; i < 5; i++)
        r(i % 2 ? "#e28467" : "#ffcb77", x - 10 + (i % 2) * 6, 105 + i * 6, 17 - i, 2)
    }
    for (let x = 0; x < 225; x += 14) e("#242444", x, 148, 10, 7 + (x % 8))
  }
}

export function emblem(ctx: Brush, x: number, y: number, id: Drawing) {
  const { poly: p, ellipse: e, rect: r } = pixels(ctx)
  if (id === "star") {
    p("#ffc747", [
      [x, y - 8],
      [x + 3, y - 3],
      [x + 9, y - 2],
      [x + 5, y + 2],
      [x + 6, y + 8],
      [x, y + 5],
      [x - 6, y + 8],
      [x - 5, y + 2],
      [x - 9, y - 2],
      [x - 3, y - 3],
    ])
    r("#fff7c0", x - 2, y - 2, 3, 3)
  } else {
    p("#f28546", [
      [x - 9, y - 5],
      [x, y],
      [x - 9, y + 5],
    ])
    e("#f49241", x + 2, y, 7, 5)
    r("#ffcd60", x, y - 4, 4, 2)
    r(ink, x + 5, y - 2, 2, 2)
  }
}

// Each sprite is drawn once on transparent pixels. Its parent handles the motion.
export function vessel(ctx: Brush, drawing?: Drawing, rival = false) {
  const k = ctx.canvas.width / 48
  ctx.setTransform(k, 0, 0, k, 0, 0)
  if (drawProp(ctx, rival ? "rival-boat" : drawing ? "race-boat" : "letter-boat", 48, 40)) {
    const badge = (rival || drawing) && modelSprite?.(rival ? "gold" : drawing!)
    if (badge) ctx.drawImage(badge, 23, 3, 15, 15)
    return
  }
  const { rect: r, poly: p } = pixels(ctx)
  ctx.clearRect(0, 0, 48, 40)
  if (drawing || rival) {
    r(ink, 21, 2, 2, 27)
    r("#8a5241", 22, 3, 1, 26)
    r(ink, 23, 2, 22, 19)
    r(rival ? "#e35255" : "#457cc4", 23, 4, 20, 15)
    if (drawing) emblem(ctx, 33, 11, drawing)
    else {
      r(paper, 29, 10, 8, 6)
      for (const x of [27, 32, 37]) r(paper, x, 6, 3, 3)
    }
  } else {
    r(ink, 9, 6, 30, 21)
    r(paper, 11, 8, 26, 16)
    for (let i = 0; i < 11; i++) {
      r("#cb6751", 11 + i, 9 + i, 2, 1)
      r("#cb6751", 35 - i, 9 + i, 2, 1)
    }
    r("#bf3d3d", 21, 16, 6, 5)
  }
  p(ink, [
    [0, 19],
    [15, 22],
    [24, 13],
    [33, 22],
    [48, 19],
    [38, 38],
    [10, 38],
  ])
  p("#ffdd92", [
    [16, 24],
    [24, 16],
    [32, 24],
  ])
  p(rival ? "#ee837a" : "#fff9df", [
    [3, 22],
    [39, 27],
    [36, 36],
    [11, 36],
  ])
  p(rival ? "#ffb084" : "#ffbf66", [
    [6, 36],
    [45, 22],
    [37, 36],
  ])
  p(rival ? "#be4249" : "#568baf", [
    [9, 33],
    [39, 33],
    [37, 36],
    [11, 36],
  ])
}
export function lotus(ctx: Brush, x: number, y: number, warm: boolean) {
  const candle = modelSprite?.(warm ? "lotus-peach" : "lotus-lilac")
  if (candle) {
    ctx.drawImage(candle, x - 24, y - 30, 48, 48)
    return
  }
  const { rect: r, poly: p, ellipse: e } = pixels(ctx)
  const petal = warm ? "#ff9775" : "#b596ec",
    shade = warm ? "#d54b65" : "#8451ad"
  e("#402c57", x, y + 3, 21, 5)
  r("#fff6c9", x - 5, y - 15, 11, 14)
  r("#fbc768", x + 3, y - 15, 3, 14)
  p("#ffbc44", [
    [x - 3, y - 16],
    [x - 4, y - 20],
    [x + 1, y - 27],
    [x + 4, y - 20],
    [x + 3, y - 16],
  ])
  r("#fff5a5", x - 1, y - 22, 3, 5)
  for (const side of [-1, 1]) {
    p(shade, [
      [x, y + 6],
      [x + side * 16, y + 5],
      [x + side * 23, y - 10],
      [x + side * 10, y - 8],
    ])
    p(petal, [
      [x, y + 4],
      [x + side * 14, y + 3],
      [x + side * 20, y - 8],
      [x + side * 10, y - 6],
    ])
  }
  p(shade, [
    [x, y - 15],
    [x + 12, y],
    [x, y + 8],
    [x - 12, y],
  ])
  p(petal, [
    [x, y - 12],
    [x + 9, y],
    [x, y + 5],
    [x - 9, y],
  ])
  r(paper, x - 2, y - 6, 4, 4)
}

export function nightPicture(ctx: Brush, cat: Cat) {
  const { photo, reply } = cat.boat!
  if (!photo || !reply) return
  const scale = ctx.canvas.width / 224
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.imageSmoothingEnabled = !!modelSprite
  waterside(ctx, "photo")
  kitten(ctx, photo.coat, "happy", 25, 16, 70, 2)
  drawMuc(ctx, 167, 16, "happy", 70)
  lotus(ctx, 68, 115, photo.wish === "home")
  lotus(ctx, 157, 115, photo.wish !== "home")
  emblem(ctx, 112, 98, reply)
}
