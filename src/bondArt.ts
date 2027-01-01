import { drawCat, catFrame, drawHeart, pixels, ink, paper, type Pose } from "./pixels"
import { floor, plant } from "./scenes"
import type { Coat } from "./coats"
import type { Encounter } from "./trust"

const rose = "#d95652",
  gold = "#ffde68",
  wood = "#8c4a3e"

function shine(ctx: CanvasRenderingContext2D, x: number, y: number, white = false) {
  const { rect: r } = pixels(ctx)
  r(paper, x - 3, y, 7)
  r(paper, x, y - 4, 1, 9)
  r(white ? paper : gold, x - 1, y - 1, 3, 3)
}

// Backdrops are painted once per interaction. Only the cat and foreground move.
function backdrop(ctx: CanvasRenderingContext2D, { at, step }: Encounter) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const night = at === 100
  const before = at === 14 && step === 0
  const wall =
    night || before
      ? ["#74668b", "#665d83", "#a69ab0"]
      : at === 3
        ? ["#e6aa98", "#df9f91", "#ffceb3"]
        : at === 14
          ? ["#acd6b5", "#9ecdb0", "#d5ebbb"]
          : ["#efb39e", "#e9a590", "#ffdbb2"]
  r(wall[0], 0, 0, 224, 85)
  for (let x = 0; x < 224; x += 16) {
    r(wall[1], x, 0, 8, 85)
    for (let y = x % 32 ? 7 : 19; y < 80; y += 24) r(wall[2], x + 3, y, 2, 2)
  }
  floor(ctx, 224, 85, night || before)
  r(night || before ? "#bf8794" : "#ffe4ad", 0, 81, 224, 4)
  if (at === 30) {
    // The hallway is visible through the opening before the cat runs out.
    r(wood, 56, -2, 111, 90)
    r("#ffcf93", 58, 0, 107, 86)
    r("#452d43", 62, 0, 99, 86)
    r("#765064", 62, 0, 99, 59)
    r("#a97664", 62, 59, 99, 6)
    r("#85536b", 62, 72, 99, 3)
    for (const x of [16, 184]) {
      r(wood, x, 26, 26, 26)
      r(paper, x + 2, 28, 22, 22)
      drawHeart(pixels(ctx), x + 12, 33, x === 16 ? rose : "#599c8e")
      plant(ctx, x + 11, 92, 1.13)
    }
    return
  }
  const sky = night ? "#373564" : before ? "#596386" : at === 3 ? "#ffb888" : "#86cbe7"
  r(wood, 38, -3, 148, 68)
  r(paper, 41, 0, 142, 62)
  r(sky, 44, 0, 136, 59)
  if (before) {
    for (let i = 0; i < 40; i++) r("#acc3eb", 45 + ((i * 47) % 133), (i * 13) % 51, 1, 6)
  } else {
    e("#fff39e", night ? 147 : 73, 17, 10, 10)
    if (night) {
      e(sky, 144, 13, 9, 9)
      for (const [x, y] of [
        [55, 9],
        [83, 23],
        [95, 8],
        [129, 33],
        [168, 16],
      ])
        shine(ctx, x, y, true)
    } else {
      r(paper, 130, 16, 33, 5)
      r(paper, 137, 12, 15, 4)
      r(paper, 52, 29, 28, 4)
    }
    for (let i = 0; i < 6; i++) {
      const x = 44 + i * 23,
        y = 43 + ((i * 9) % 13)
      r(night ? "#555382" : "#99c776", x, y, Math.min(23, 180 - x), 59 - y)
      r(night ? "#494273" : "#78ab60", x + 5, y - 4, 13, 63 - y)
    }
  }
  r(paper, 109, 0, 5, 62)
  r(paper, 44, 35, 136, 3)
  r(wood, 33, 65, 158, 3)
  r(night ? "#c498a5" : "#ffe39b", 33, 61, 158, 5)
  for (const side of [0, 1]) {
    ctx.save()
    if (side) {
      ctx.translate(224, 0)
      ctx.scale(-1, 1)
    }
    const curtain = night ? ["#49466e", "#565782", "#777ba0"] : ["#ac4e52", "#c95854", "#ef8370"]
    p(curtain[0], [
      [21, 0],
      [64, 0],
      [57, 20],
      [44, 36],
      [51, 71],
      [21, 71],
    ])
    p(curtain[1], [
      [23, 0],
      [56, 0],
      [51, 18],
      [40, 38],
      [46, 68],
      [23, 68],
    ])
    p(curtain[2], [
      [33, 0],
      [40, 0],
      [36, 36],
      [39, 68],
      [33, 68],
    ])
    r(gold, 19, 36, 27, 5)
    r("#d39452", 19, 41, 27, 2)
    ctx.restore()
  }
  if (!night) {
    plant(ctx, 24, 93, 1.28, before)
    plant(ctx, 199, 89, 0.95, before)
    if (!before)
      p("#fff6b65c", [
        [46, 85],
        [96, 85],
        [140, 128],
        [72, 128],
      ])
  } else {
    // Bedside table and a lamp with a pull cord.
    r("#4b334c", 178, 78, 46, 34)
    r("#955765", 181, 81, 43, 28)
    r("#ffbb83", 174, 75, 50, 5)
    r("#f6bb8e", 194, 88, 10, 3)
    r("#ffcf82", 194, 54, 4, 18)
    r("#a65a60", 185, 71, 22, 4)
    r(ink, 208, 57, 1, 10)
    r(gold, 207, 65, 3, 4)
    p(ink, [
      [182, 33],
      [209, 33],
      [218, 59],
      [173, 59],
    ])
    p(step === 2 ? "#b67881" : "#ffcc76", [
      [184, 35],
      [207, 35],
      [215, 57],
      [176, 57],
    ])
    r(step === 2 ? "#825170" : "#fff197", 179, 52, 34, 4)
    if (step !== 2)
      p("#ffe88840", [
        [175, 59],
        [217, 59],
        [224, 91],
        [149, 91],
      ])
    else r("#21205057", 0, 0, 224, 95)
    for (const x of [0, 82]) {
      r("#914f6c", x, 67, 85, 42)
      r("#e99c99", x + 2, 69, 81, 39)
      r("#ffc8ae", x + 5, 72, 75, 2)
    }
    r("#b46c7a", 0, 101, 224, 27)
    for (let x = 0; x < 224; x += 26) r("#db8788", x, 102, 12, 26)
  }
}

function door(ctx: CanvasRenderingContext2D, width: number) {
  const { rect: r, ellipse: e } = pixels(ctx)
  const x = 161 - width
  r(ink, x, -3, width, 91)
  r("#38706b", x + 2, 0, width - 4, 86)
  r("#62a58b", x + 3, 0, width - 6, 82)
  if (width > 26) {
    for (const y of [1, 48]) {
      r("#38706b", x + 10, y, width - 20, 31)
      r("#b8d698", x + 12, y + 2, width - 24, 28)
      r("#589682", x + 12, y + 4, width - 25, 27)
    }
    drawHeart(pixels(ctx), x + Math.round(width / 2), 12, paper)
  }
  e(ink, x + 9, 40, 6, 6)
  e("#d18240", x + 9, 40, 5, 5)
  e(gold, x + 8, 39, 4, 4)
  r(paper, x + 6, 37, 3, 2)
}

function hand(ctx: CanvasRenderingContext2D, x: number, y: number, right: boolean) {
  // Fingertip at the origin. The wrist enters from the bottom corner.
  ctx.save()
  ctx.translate(x, y)
  if (right) ctx.scale(-1, 1)
  const { rect: r, poly: p, ellipse: e } = pixels(ctx)
  const skin = "#ffce99",
    shadow = "#ed956f"
  p(ink, [
    [-10, -4],
    [0, -4],
    [3, -1],
    [3, 3],
    [-20, 16],
    [-12, 15],
    [-9, 19],
    [-11, 25],
    [-24, 37],
    [-39, 41],
    [-53, 55],
    [-73, 31],
    [-43, 14],
    [-34, 10],
  ])
  p(skin, [
    [-9, -2],
    [-1, -2],
    [1, 0],
    [1, 2],
    [-26, 18],
    [-13, 17],
    [-11, 20],
    [-13, 24],
    [-25, 35],
    [-40, 39],
    [-52, 50],
    [-68, 31],
    [-42, 16],
  ])
  r("#fff0c3", -10, 0, 7, 2)
  for (let i = 0; i < 3; i++) {
    const a = -17 - 5 * i,
      b = 22 + 5 * i
    e(ink, a, b, 6, 5)
    e(shadow, a, b, 5, 4)
    r(skin, a - 3, b - 3, 7, 4)
  }
  p(ink, [
    [-62, 20],
    [-36, 43],
    [-102, 109],
    [-160, 86],
  ])
  p("#4474aa", [
    [-63, 23],
    [-39, 43],
    [-101, 106],
    [-155, 86],
  ])
  p("#96cfe0", [
    [-63, 23],
    [-39, 43],
    [-46, 50],
    [-71, 29],
  ])
  p("#72a8cd", [
    [-80, 36],
    [-56, 56],
    [-64, 63],
    [-89, 42],
  ])
  ctx.restore()
}

function brush(ctx: CanvasRenderingContext2D, x: number, y: number) {
  const { rect: r } = pixels(ctx)
  r(ink, x, y, 37, 7)
  r(rose, x + 1, y + 1, 35, 5)
  r("#ffb087", x + 2, y + 1, 31, 2)
  for (let i = 0; i < 6; i++) {
    r(ink, x + i * 4, y + 6, 3, 8)
    r("#ffde9a", x + i * 4 + 1, y + 6, 1, 7)
  }
}

function blanket(ctx: CanvasRenderingContext2D, y: number) {
  const { rect: r } = pixels(ctx)
  r(ink, 0, y, 224, 40)
  r("#6371a8", 0, y + 2, 224, 40)
  for (let x = 0; x < 224; x += 24) {
    r("#7c89c1", x, y + 2, 12, 40)
    drawHeart(pixels(ctx), x + 6, y + 13, "#ffe0ac")
  }
  r("#c3d9ed", 0, y + 2, 224, 7)
  r("#879cd2", 0, y + 8, 224, 3)
}

export function makeScene(ctx: CanvasRenderingContext2D, coat: Coat, e: Encounter) {
  const { at, step, right } = e
  const layer = document.createElement("canvas")
  layer.width = 224
  layer.height = 128
  const base = layer.getContext("2d")!
  backdrop(base, e)
  const { ellipse: oval, rect: r } = pixels(base)
  if (at !== 100) {
    oval("#954f4b", 112, 109, 96, 18)
    oval("#418180", 112, 106, 96, 18)
    oval(paper, 112, 106, 90, 16)
    oval("#7ac1ad", 112, 106, 87, 14)
  }
  if (at === 14 && step) {
    r(wood, 151, 78, 53, 31)
    r("#d58d59", 153, 80, 49, 27)
    r("#ffda90", 172, 79, 8, 29)
    r("#754038", 148, 75, 59, 6)
    r("#ffbc77", 151, 76, 53, 2)
  }
  const sprite = document.createElement("canvas")
  const density = ctx.canvas.width / 224
  ctx.setTransform(density, 0, 0, density, 0, 0)
  sprite.width = sprite.height = density > 1 ? 224 : 112
  const pet = sprite.getContext("2d")!
  pet.scale(sprite.width / 112, sprite.height / 112)
  const { ellipse: shadow, rect } = pixels(ctx)
  ctx.imageSmoothingEnabled = false
  return (ms: number, now?: number) => {
    ctx.drawImage(layer, 0, 0)
    const t = Math.min(1, ms / 750)
    const u = 1 - (1 - t) ** 2
    const lift = Math.round(Math.sin(t * Math.PI) * 4)
    const final = step === 2
    let x = 112,
      y = 116,
      size = 104,
      pose: Pose = "normal"
    if (at === 3) {
      size = 84
      x = final ? 155 - 42 * u : 155
      if (final && t < 1) pose = "walking"
    } else if (at === 14) {
      if (step === 0) {
        size = 82
        pose = "shy"
      } else {
        x = 97
        size = 108
      }
    } else if (at === 30) {
      if (!final) {
        x = 86
        size = 58
        y = 84
      } else if (t < 1) {
        x = 86 + 26 * u
        size = 58 + 46 * u
        y = 84 + 32 * u - lift
        pose = "walking"
      } else pose = "happy"
    } else if (at === 100) {
      x = 96
      if (step) {
        pose = "sleeping"
        y = 104
      }
    }
    if (at === 30 && step === 0) door(ctx, 99)
    else {
      if (at === 30 && step === 2) door(ctx, Math.round(65 - 41 * u))
      const f = catFrame(pose, ms)
      if (at === 3) {
        f.look = -2
        f.lookY = 1
        if (final && t === 1) {
          f.lean = -3
          if (ms < 1400) f.breath += Math.round(Math.sin(ms / 80))
        }
      }
      if (at === 10 && step) {
        f.lean = (right ? 1 : -1) * Math.round(6 * (final ? 1 - u : u))
        if (final) f.breath += Math.round(4 * u)
        f.blink = true
      }
      if (at === 14 && final) f.blink = t < 1
      if (at === 30 && step === 1) {
        f.look = -2
        f.ear = lift
      }
      if (at === 100 && !step) f.look = 2
      if (at !== 100 && density === 1) shadow("#5a426852", x, y - 2, Math.round(size * 0.37), 5)
      drawCat(pet, coat, pose, f, undefined, undefined, 1, now)
      ctx.save()
      ctx.imageSmoothingEnabled = density > 1
      ctx.translate(Math.round(x), Math.round(y))
      if (at === 3 && pose === "walking") ctx.scale(-1, 1)
      const center = pose === "shy" ? 56 : pose === "walking" ? 67 : 49
      ctx.drawImage(
        sprite,
        -Math.round((center * size) / 112),
        -Math.round(size * 0.96),
        Math.round(size),
        Math.round(size),
      )
      ctx.restore()
      if (at === 30 && step === 1) door(ctx, Math.round(99 - 34 * u))
    }
    if (at === 3) {
      const reach = final ? 1 : step * u
      hand(ctx, 50 + 51 * reach, 94 - 22 * reach, false)
    }
    if (at === 10 && step) {
      const tip = final ? 81 + 28 * u : 46 + 35 * u
      hand(ctx, right ? 224 - tip : tip, final ? 60 + 10 * u : 80 - 20 * u, !!right)
    }
    if (at === 14 && step) {
      brush(
        ctx,
        final ? 154 - 49 * Math.sin(t * Math.PI) : 154,
        final ? 102 - 74 * Math.sin(t * Math.PI) : 102,
      )
      if (final) {
        for (const [a, b] of [
          [42, 49],
          [55, 22],
          [141, 32],
          [151, 58],
        ])
          shine(ctx, a, b + Math.round(2 * Math.sin(ms / 500 + a)))
        shadow("#fff3cc", 165, 114, 6, 2)
      }
    }
    if (at === 100) {
      // A sleeve under the cat's chin, then the quilt.
      rect("#48538a", 0, 109, 99, 19)
      rect("#869ece", 0, 110, 97, 18)
      rect("#c5deea", 78, 110, 6, 18)
      blanket(ctx, step === 0 ? 121 : final ? 101 : 121 - 20 * u)
      if (final) {
        rect("#26255644", 0, 0, 224, 128)
        shine(ctx, 161, 41 + Math.round(2 * Math.sin(ms / 500)), true)
      }
    }
    if (final) {
      const hx = at === 100 ? 64 : at === 14 ? 148 : 163
      const hy = (at === 100 ? 39 : 18) - lift
      drawHeart(pixels(ctx), hx, hy, rose)
      rect("#ffac8c", hx - 4, hy + 2, 3, 2)
    }
  }
}
