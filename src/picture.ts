import type { Coat } from "./coats"
import { drawCat, catFrame, ink, paper, pixels, modelSprite, type Point, type Pose } from "./pixels"
import { plant } from "./scenes"
import type { Moment } from "./room"

// The same 192×100 illustration is used for play, the album and the wall.
const clues: Record<Moment, Point[]> = {
  butterfly: [
    [34, 36],
    [99, 20],
    [61, 54],
  ],
  bird: [
    [88, 51],
    [30, 36],
    [65, 21],
  ],
  rain: [
    [68, 49],
    [32, 24],
    [94, 29],
  ],
  visitor: [
    [29, 50],
    [93, 24],
    [72, 47],
  ],
  sock: [
    [41, 23],
    [82, 72],
    [22, 48],
  ],
  snack: [
    [30, 70],
    [76, 24],
    [51, 48],
  ],
  leaf: [
    [99, 84],
    [61, 68],
    [24, 84],
  ],
  dream: [
    [35, 48],
    [71, 22],
    [105, 45],
  ],
  ball: [
    [32, 77],
    [108, 76],
    [66, 74],
  ],
  scratch: [
    [64, 25],
    [64, 48],
    [64, 70],
  ],
}
const modelTargets: Partial<Record<Moment, Point[]>> = {
  leaf: [
    [99, 84],
    [61, 79],
    [24, 84],
  ],
  snack: [
    [37, 61],
    [72, 18],
    [54, 39],
  ],
  sock: [
    [46, 18],
    [72, 61],
    [33, 39],
  ],
}
export function target(moment: Moment, step: number, modeled = false) {
  if (modeled && modelTargets[moment]) return modelTargets[moment][step]
  return clues[moment][step]
}

export function motif(ctx: CanvasRenderingContext2D, moment: Moment, x: number, y: number) {
  ctx.save()
  ctx.translate(x, y)
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  switch (moment) {
    case "butterfly":
      for (const s of [-1, 1]) {
        e(ink, s * 6, -3, 6, 7)
        e("#e85762", s * 6, -3, 5, 6)
        e(ink, s * 5, 5, 4, 5)
        e("#ffac46", s * 5, 5, 3, 4)
        r("#ffe46d", s * 6 - 1, -6, 3, 4)
        r(ink, s * 3, -11, 2, 4)
      }
      r(ink, -1, -7, 3, 15)
      break
    case "bird":
      r(ink, -13, -1, 11, 5)
      e(ink, 0, 1, 10, 8)
      e("#ffce51", 0, 1, 9, 7)
      e(ink, 4, -5, 6, 6)
      e("#ffe386", 4, -5, 5, 5)
      e("#e68242", -4, 1, 5, 4)
      r(ink, 5, -7, 2, 3)
      r("#d85a3b", 10, -4, 4, 3)
      r(ink, 0, 9, 2, 3)
      r(ink, 5, 9, 2, 3)
      break
    case "rain":
      p(ink, [
        [0, -13],
        [-8, 0],
        [8, 0],
      ])
      e(ink, 0, 3, 8, 8)
      p("#58b1ee", [
        [0, -10],
        [-7, 1],
        [7, 1],
      ])
      e("#58b1ee", 0, 3, 7, 7)
      r(paper, -4, 0, 3, 5)
      break
    case "visitor":
    case "scratch":
    case "leaf":
      for (const [dx, dy] of [
        [-8, -2],
        [-3, -7],
        [3, -7],
        [8, -2],
        [0, 5],
      ]) {
        const large = dy === 5
        e(ink, dx, dy, large ? 7 : 3, large ? 5 : 4)
        e(moment === "leaf" ? "#935133" : "#f68b8a", dx, dy, large ? 6 : 2, large ? 4 : 3)
      }
      break
    case "sock":
      r(ink, -5, -8, 12, 14)
      r(ink, -11, 2, 18, 8)
      r("#d94549", -4, -7, 10, 14)
      r("#d94549", -10, 3, 16, 6)
      r(paper, -4, -6, 10, 3)
      r(paper, -10, 3, 5, 6)
      break
    case "snack":
      e(ink, 2, 0, 10, 7)
      e("#ffc550", 2, 0, 9, 6)
      p(ink, [
        [-6, 0],
        [-13, -6],
        [-13, 7],
      ])
      r(ink, 6, -3, 2, 3)
      break
    case "dream":
      for (const [color, radius] of [
        [ink, 12],
        ["#ffe25f", 10],
      ] as const) {
        const points: Point[] = []
        for (let i = 0; i < 10; i++) {
          const rad = i % 2 ? radius * 0.52 : radius
          points.push([
            Math.round(Math.sin((i * Math.PI) / 5) * rad),
            Math.round(-Math.cos((i * Math.PI) / 5) * rad),
          ])
        }
        p(color, points)
      }
      r(paper, -3, -3, 4, 3)
      break
    case "ball": {
      const ball = modelSprite?.("ball")
      if (ball) {
        ctx.drawImage(ball, -12, -12, 25, 25)
        break
      }
      e(ink, 0, 0, 12, 12)
      e("#634181", 0, 0, 11, 11)
      e("#905ab1", -1, -1, 10, 9)
      for (let i = 0; i < 8; i++) {
        r("#e9bffa", i - 9, 2 - i, 3, 2)
        r("#b887da", i - 2, 7 - i, 3, 2)
        r("#5f4485", i, i - 8, 2, 2)
        r("#d69de9", i + 1, i - 9, 2, 2)
      }
      r("#fff0fb", -7, -7, 4, 2)
      r("#e9bffa", -8, -5, 2, 2)
    }
  }
  ctx.restore()
}

// One scratch surface per destination. Copy each subject before drawing the
// next one. Closing an album releases the owner and its temporary surface.
const layers = new WeakMap<HTMLCanvasElement, CanvasRenderingContext2D>()
export function photoLayer(owner: HTMLCanvasElement, detail: number) {
  let pen = layers.get(owner)
  if (!pen) {
    pen = document.createElement("canvas").getContext("2d")!
    pen.canvas.dataset.photoLayer = ""
    layers.set(owner, pen)
  }
  const size = 112 * detail
  if (pen.canvas.width !== size) pen.canvas.width = pen.canvas.height = size
  pen.setTransform(detail, 0, 0, detail, 0, 0)
  return pen
}

export function kitten(
  ctx: CanvasRenderingContext2D,
  coat: Coat,
  pose: Pose,
  x: number,
  y: number,
  size: number,
  look = 0,
) {
  const scale = modelSprite && size > 60 && ctx.canvas.width > 288 ? 2 : 1
  const pen = photoLayer(ctx.canvas, scale)
  drawCat(pen, coat, pose, { ...catFrame(pose, 600), look })
  ctx.drawImage(pen.canvas, x, y, size, size)
}

// Downsample the same artwork onto the pixel grid of the room window.
export function windowGuest(ctx: CanvasRenderingContext2D, moment: Moment, x: number, y: number) {
  ctx.save()
  ctx.imageSmoothingEnabled = false
  if (moment === "visitor") kitten(ctx, "grey", "normal", x - 13, y - 12, 28)
  else {
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 30
    motif(canvas.getContext("2d")!, moment, 15, 15)
    ctx.drawImage(canvas, x - 7, y - 7, 15, 15)
  }
  ctx.restore()
}

export function drawBackdrop(ctx: CanvasRenderingContext2D, moment: Moment, step: number) {
  const { rect: r, ellipse: e } = pixels(ctx)
  ctx.imageSmoothingEnabled = false
  const end = step === 3
  const dream = moment === "dream"
  const wood = moment === "snack" || moment === "sock"
  const outdoors = ["rain", "visitor", "bird", "butterfly"].includes(moment)
  r(dream ? "#434578" : "#eda798", 0, 0, 192, 100)
  for (let x = 2; x < 192; x += 14) {
    r(dream ? "#535987" : "#e29b92", x, 0, 6, 72)
    for (let y = 6 + (x % 4) * 3; y < 70; y += 19) r(dream ? "#ffedac" : "#ffd1bf", x + 2, y, 2, 2)
  }
  for (let y = 71; y < 100; y += 10) {
    r(dream ? "#806179" : "#e8b071", 0, y, 192, 9)
    r(dream ? "#ad7a87" : "#ffe2a9", 0, y, 192, 1)
    for (let x = 0; x < 192; x += 49) r(dream ? "#483552" : "#b07c50", x + (y % 3) * 10, y, 1, 10)
  }
  if (outdoors) {
    const rain = moment === "rain"
    r("#a25641", 5, 4, 117, 69)
    r(paper, 7, 6, 113, 65)
    r(rain ? "#727eac" : "#8bd8ed", 11, 9, 105, 59)
    if (!rain) e("#ffea91", 26, 21, 8, 8)
    e(rain ? "#56648a" : "#84bc7a", 47, 67, 36, 11)
    r(rain ? "#4a5c7e" : "#528960", 11, 62, 105, 7)
    if (rain) for (let i = 0; i < 23; i++) r("#b7deff", 14 + ((i * 23) % 98), 11 + ((i * 13) % 46), 1, 6)
    if (moment === "visitor") kitten(ctx, "grey", "normal", 29, 19, 60)
    r(paper, 61, 8, 4, 62)
    r(paper, 10, 38, 108, 4)
    r("#8c4b38", 1, 71, 125, 6)
    r(paper, 2, 70, 123, 4)
  } else if (wood) {
    r("#7e422f", 6, 9, 99, 78)
    r("#ffda87", 3, 7, 105, 5)
    for (let i = 0; i < 3; i++) {
      const y = 14 + i * 24
      r("#c97e51", 10, y, 91, 20)
      r("#f8c77d", 10, y, 91, 2)
      r("#66353a", 48, y + 8, 14, 4)
    }
  } else if (moment === "scratch") {
    r(ink, 24, 81, 80, 8)
    r("#a66356", 26, 83, 76, 4)
    r(ink, 48, 12, 32, 70)
    r("#f6cf98", 50, 13, 28, 68)
    for (let i = 0; i < 10; i++) r("#b67554", 50, 16 + i * 7, 28, 2)
    r(ink, 35, 6, 58, 11)
    r("#e87f69", 37, 8, 54, 7)
    for (let i = 0; i < step; i++)
      for (let j = 0; j < 3; j++) r("#a6533c", 55 + j * 8, 20 + i * 22, 2, 14)
  } else if (moment === "leaf") {
    plant(ctx, 44, 62, 1.9)
    plant(ctx, 83, 63, 1.2)
    if (!end) for (let i = step; i < 3; i++) motif(ctx, "leaf", ...clues.leaf[i])
  } else if (dream) {
    e("#ffe49a", 29, 24, 15, 15)
    e("#434578", 36, 19, 14, 14)
    for (let i = 0; i < 5; i++) e("#b99fc9", 21 + i * 38, 90, 36, 12 + (i % 2) * 7)
  } else {
    e("#40567c", 95, 81, 87, 14)
    e("#7f9ac6", 95, 79, 84, 12)
    e(paper, 95, 79, 70, 10)
    e("#6590c4", 95, 79, 65, 8)
  }
  return { end, dream, wood }
}

export function drawPicture(ctx: CanvasRenderingContext2D, coat: Coat, moment: Moment, step = 3) {
  const { end, dream, wood } = drawBackdrop(ctx, moment, step)
  const { rect: r, ellipse: e } = pixels(ctx)
  const nap = dream || (end && moment === "sock")
  kitten(
    ctx,
    coat,
    nap ? "sleeping" : end ? "happy" : "normal",
    109,
    11,
    86,
    end ? 0 : Math.round(target(moment, step)[0] / 40) - 3,
  )
  if (dream) {
    r("#76453c", 106, 81, 81, 14)
    r("#dd9c66", 108, 83, 77, 10)
    r("#ea7676", 127, 82, 31, 14)
    r(paper, 127, 91, 31, 2)
  }
  if (!end) {
    const [x, y] = target(moment, step)
    if (wood) r("#562d35", x - 14, y - 9, 28, 17)
    if (moment !== "leaf") motif(ctx, moment, x, y)
  } else if (moment === "leaf") {
    e("#488243", 128, 50, 6, 3)
    r("#94c561", 124, 48, 6)
    motif(ctx, "leaf", 68, 80)
  } else {
    if (moment === "butterfly") motif(ctx, moment, 126, 42)
    else motif(ctx, moment, ...clues[moment][2])
    if (dream) motif(ctx, moment, 83, 24)
  }
}
