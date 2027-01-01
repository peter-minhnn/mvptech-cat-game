import { ink, paper, pixels, type Point } from "./pixels"
import type { Dream } from "./dream"
import type { Target } from "./dreamGame"
import type { Coat } from "./coats"
import { drawGift } from "./TrailGift"

const gold = "#ffcf54",
  cream = "#fff4b0",
  pink = "#ff8da8"
type Brush = ReturnType<typeof pixels>

function glint({ rect: r }: Brush, x: number, y: number, n: number, color: string) {
  r(color, x - n, y, n * 2 + 1)
  r(color, x, y - n, 1, n * 2 + 1)
  if (n >= 3) r(color, x - 1, y - 1, 3, 3)
  if (n > 1) r(paper, x, y)
}

// Draw a cloud in layers, with a bright rim and a band of cooler shadow underneath.
function bank({ ellipse: e, rect: r }: Brush, x: number, y: number, k: number, colors: string[]) {
  for (const [i, color] of colors.entries()) {
    const top = y - i * Math.max(1, Math.round(k / 6))
    e(color, x, top, k * 3, k)
    e(color, x - k * 2, top - 2, k, Math.round(0.83 * k))
    e(color, x - k, top - Math.round(k * 0.5), k, Math.round(0.94 * k))
    e(color, x + k, top - Math.round(k * 0.4), k, Math.round(1.2 * k))
  }
  r(colors[0], x - k * 2, y + k + 2, k, 1)
  r(colors[1], x + k * 0.6, y + k + 1, k * 1.5, 1)
}

// The foreground uses a 240-pixel sky. Match the positions of the interactive sprites in dream.css.
export function paintSky(ctx: CanvasRenderingContext2D, d: Dream, w = ctx.canvas.width, smooth = false) {
  const mid = Math.round(w / 2),
    lane = Math.round(Math.min(w * 0.27, 240 * 0.34))
  const b = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = b
  const rose = d.ink === "red"
  const shades = rose
    ? [
        "#241b50",
        "#30235c",
        "#402865",
        "#50316e",
        "#633978",
        "#794588",
        "#955395",
        "#b96699",
        "#e689a2",
        "#ffc0a9",
      ]
    : [
        "#151e49",
        "#1b2456",
        "#202d65",
        "#293877",
        "#374787",
        "#4e559d",
        "#6566b1",
        "#8582c6",
        "#b594d7",
        "#f3aed1",
      ]
  if (smooth) {
    const sky = ctx.createLinearGradient(0, 0, 0, 194)
    shades.forEach((color, i) => sky.addColorStop(i / (shades.length - 1), color))
    ctx.fillStyle = sky
    ctx.fillRect(0, 0, w, 194)
  } else
    shades.forEach((color, i) => {
      const y = i * 20
      r(color, 0, y, w, 21)
      if (i > 0) for (let x = 0; x < w; x += 2) r(color, x, y - 1 - (x % 4 === 0 ? 1 : 0), 1)
    })
  // Tiny dotted lights stay put when a clue is tapped.
  for (let i = 0; i < w * 0.68; i++) {
    const x = Math.floor(((i * 0.618034 + 0.12) % 1) * w),
      y = (i * i * 43 + i * 9 + 11) % 168
    glint(b, x, y, i % 18 === 0 ? 2 : i % 7 === 0 ? 1 : 0, [cream, "#b2beed", paper, "#919ddd"][i % 4])
  }
  for (const side of [-1, 1]) {
    const edge = side < 0 ? 0 : w
    bank(b, edge - side * 5, side === 1 ? 62 : 42, 8, [shades[3], shades[4], shades[5]])
    bank(b, edge - side * 11, side === 1 ? 134 : 147, 12, [shades[6], shades[7], shades[8]])
    bank(b, mid + side * (lane + 35), 163, 17, [shades[7], shades[8], shades[9]])
    glint(b, mid + side * lane * 0.62, 46, 3, cream)
    glint(b, mid + side * lane * 1.23, 114, 2, pink)
  }
  // Tiled rooftops and the last few lit windows of the neighborhood.
  r("#484277", 0, 192, w, 48)
  for (let i = 0; i < w / 16; i++) {
    const x = i * 16,
      y = 163 + ((i * 13) % 27)
    r("#554e89", x, y, 17, 36)
    r("#554e89", x + 2, y - 4, 3, 5)
    for (let j = 0; j < 3; j++) r((i + j) % 3 ? "#ab8dbf" : cream, x + 2 + j * 4, y + 3, 2, 3)
  }
  for (let i = 0; i < w / 34; i++) {
    const x = i * 34,
      y = 188 + ((i * 17) % 24)
    r("#27244c", x, y, 34, 60)
    r("#27244c", x + 4, y - 15, 5, 13)
    p("#27244c", [
      [x - 4, y],
      [x + 8, y - 12],
      [x + 26, y - 12],
      [x + 38, y],
    ])
    p("#494276", [
      [x - 2, y - 1],
      [x + 8, y - 11],
      [x + 24, y - 11],
      [x + 14, y - 1],
    ])
    for (let j = 0; j < 3; j++) {
      r(j === i % 3 ? "#ffc270" : "#655b90", x + 4 + j * 9, y + 5, 5, 7)
      r("#382a55", x + 4 + j * 9, y + 8, 5)
    }
  }
  // A floating bed of clouds for the sleeping cat.
  const k = Math.round(Math.min(w * 0.143, 28))
  bank(b, mid, 222, k, ["#7873b1", "#a9a0da", "#d3c6ed", "#ffe5ed"])
  e("#e3c3db", mid, 214, Math.round(k * 1.65), 4)
  for (const side of [-1, 1]) {
    bank(b, mid + side * 2 * k, 233, Math.round(k * 0.66), ["#816ab2", "#ae94d4", "#d8bdec"])
    glint(b, mid + side * 2 * k, 213, 3, cream)
  }
  if (rose) {
    // The two paw prints are joined by a heart-shaped constellation.
    const points: Point[] = [
      [-1, 85],
      [-0.89, 55],
      [-0.53, 46],
      [0, 64],
      [0.53, 46],
      [0.89, 55],
      [1, 85],
      [0.75, 110],
      [0, 137],
      [-0.75, 110],
      [-1, 85],
    ]
    const stars = points.map(([x, y]) => [mid + x * lane, y] as Point)
    for (let i = 1; i < stars.length; i++) {
      const [x, y] = stars[i - 1],
        [u, v] = stars[i]
      const lit =
        d.step === 3 || (i < 4 || i === 10 ? d.step >= 2 || d.first === 0 : d.step >= 2 || d.first === 1)
      const steps = Math.ceil(Math.hypot(u - x, v - y))
      for (let j = 0; j < steps; j++)
        if (j % 5 < 3 || d.step === 3)
          r(lit ? cream : "#ad80c0", x + ((u - x) * j) / steps, y + ((v - y) * j) / steps)
      glint(b, u, v, lit ? 3 : 1, lit ? gold : "#d694cb")
    }
  } else {
    for (let i = 0; i < 26; i++) {
      const t = i / 25
      const x = mid + (d.first === 1 ? 1 : -1) * lane * Math.sin(t * Math.PI) * 0.82
      const y = 119 - 79 * t
      if (d.step > 0) glint(b, x, y, i % 4 === 0 ? 2 : 0, d.first === 1 ? "#ffc7dc" : gold)
    }
  }
  if (d.step === 3) {
    for (let i = 0; i < 16; i++) {
      const angle = (Math.PI * i) / 8
      glint(
        b,
        mid + Math.cos(angle) * (lane + 10),
        82 + Math.sin(angle) * 65,
        2 + (i % 2),
        i % 2 ? paper : gold,
      )
    }
  }
}

// Sprites are small integer canvases so the outlines stay crisp when enlarged.
export function paintSymbol(ctx: CanvasRenderingContext2D, target: Target, coat: Coat) {
  const b = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = b
  ctx.clearRect(0, 0, 56, 56)
  if (target === "fish" || target === "heart") {
    ctx.save()
    ctx.translate(0, 8)
    drawGift(ctx, target === "fish" ? "blue" : "red", coat, false, false)
    ctx.restore()
    return
  }
  const face = (x: number, y: number) => {
    for (const s of [-1, 1]) {
      r(ink, x + s * 6 - 1, y - 2, 3, 5)
      r("#f07b70", x + s * 9 - 2, y + 3, 5, 2)
    }
    r(ink, x - 2, y + 3, 5)
    r(ink, x - 3, y + 2)
    r(ink, x + 3, y + 2)
  }
  if (target === "moon") {
    // Carve a crescent without erasing the sky behind the sprite.
    for (const [i, color] of [ink, "#e98a4d", gold, cream].entries()) {
      for (let y = 4; y <= 52; y++)
        for (let x = 3; x <= 53; x++) {
          if (Math.hypot(x - 27, y - 27) < 24 - i && Math.hypot(x - 37, y - 17) > 19 + i) r(color, x, y)
        }
    }
    r(ink, 10, 30, 2, 3)
    r(ink, 12, 32, 4)
    r(ink, 16, 30, 2, 3)
    r("#ff8d74", 10, 35, 6, 2)
    glint(b, 35, 15, 6, gold)
    glint(b, 45, 24, 3, cream)
  } else if (target === "star") {
    for (const [i, color] of [ink, "#e48a40", gold].entries()) {
      const k = i * 2
      p(color, [
        [28, 3 + k],
        [36, 19 + k],
        [54 - k, 22],
        [41 - k, 34],
        [44 - k, 51 - k],
        [28, 43 - k],
        [12 + k, 51 - k],
        [15 + k, 34],
        [2 + k, 22],
        [20, 19 + k],
      ])
    }
    r(cream, 13, 24, 10, 2)
    r(cream, 25, 16, 3, 6)
    face(28, 30)
  } else if (target === "cloud") {
    for (const [i, color] of [ink, "#c95c92", pink, "#ffc2cd"].entries()) {
      for (const [x, y, radius] of [
        [14, 33, 12],
        [26, 25, 16],
        [40, 32, 13],
        [28, 37, 9],
      ])
        e(color, x, y - i, radius - i, radius - i)
      r(color, 14, 32, 26, 14 - i * 2)
    }
    r(paper, 21, 14, 8, 2)
    face(28, 29)
  } else {
    const red = target === "pink"
    for (const [i, color] of [ink, red ? "#c14e83" : "#da7d38", red ? pink : gold].entries()) {
      for (const side of [-1, 1]) {
        e(color, 28 + side * 8, 38, 12 - 2 * i, 10 - 2 * i)
        e(color, 28 + side * 19, 22, 7 - i, 8 - i)
        e(color, 28 + side * 7, 12, 7 - i, 9 - i)
      }
      e(color, 28, 33, 13 - 2 * i, 12 - 2 * i)
    }
    for (const x of [7, 19, 33, 45]) r(paper, x, x === 7 || x === 45 ? 18 : 8, 3, 3)
    r(paper, 21, 31, 5, 2)
  }
}
