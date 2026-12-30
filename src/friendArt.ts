import type { Coat } from "./coats"
import type { Trait } from "./game"
import type { replyFromMuc } from "./events"
import { gamesWithMuc, pairSteps } from "./friend"
import { kitten, motif } from "./picture"
import { drawHeart, ink, paper, pixels, type Pose } from "./pixels"
import { plant } from "./scenes"

type ReplyScene = NonNullable<ReturnType<typeof replyFromMuc>>["scene"]
export type Scene = Trait | ReplyScene
const spots = [42, 108, 174]

// Three columns on the same pixel grid as the tap targets.
export function drawPostcard(ctx: CanvasRenderingContext2D, coat: Coat, scene: Scene, step = pairSteps) {
  const brush = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = brush
  ctx.imageSmoothingEnabled = false
  const night = scene === "close"
  const pink = "#e55556"
  function heart(x: number, y: number) {
    drawHeart(brush, x, y - 2, pink)
    r("#ffb4a0", x - 4, y, 2, 2)
  }
  function shine(x: number, y: number) {
    r(paper, x - 3, y, 7)
    r(paper, x, y - 4, 1, 9)
    r("#ffea83", x - 1, y - 1, 3, 3)
  }
  // A warm windowsill and a woven mat, with enough contrast for dark and light coats.
  r(night ? "#69628a" : "#efafa0", 0, 0, 216, 120)
  for (let i = 0; i < 216; i += 16) {
    r(night ? "#5c557d" : "#e79d92", i, 0, 8, 77)
    for (let y = 6 + (i % 32); y < 72; y += 32) r(night ? "#b495b1" : "#ffcfad", i + 3, y, 2, 2)
  }
  r("#944d43", 72, 6, 72, 58)
  r(paper, 73, 7, 70, 56)
  r(night ? "#383766" : "#8fcde0", 76, 10, 64, 50)
  e("#ffe384", 123, 21, 7, 7)
  if (night) {
    e("#383766", 120, 18, 6, 6)
    shine(87, 21)
    shine(133, 34)
  } else {
    r(paper, 80, 22, 19, 3)
    r(paper, 85, 19, 8, 3)
  }
  for (const [x, y] of [
    [76, 42],
    [98, 38],
    [122, 45],
  ])
    r(night ? "#494676" : "#81b879", x, y, x === 122 ? 18 : 24, 60 - y)
  r(paper, 106, 10, 4, 50)
  r(paper, 76, 32, 64, 3)
  r("#ac6252", 68, 63, 80, 4)
  r("#ffda99", 68, 60, 80, 4)
  r("#ffe0b5", 0, 72, 216, 5)
  for (let i = 0; i < 4; i++) {
    const y = 77 + i * 12
    r("#dc9c66", 0, y, 216, 12)
    r("#ffcd8b", 0, y, 216)
    r("#b97651", 0, y + 11, 216)
    for (let x = (i % 2) * 32; x < 216; x += 64) {
      r("#b97651", x, y, 1, 11)
      r("#c88559", x + 6, y + 6, 15)
    }
  }
  plant(ctx, 17, 78, 1.2, night)
  plant(ctx, 201, 78, 0.9, night)
  e("#975646", 108, 99, 99, 20)
  e("#357075", 108, 97, 99, 20)
  e(paper, 108, 96, 95, 18)
  e("#77b9a2", 108, 96, 92, 16)
  for (let i = 0; i < 13; i++) {
    const x = i * 18
    const y = Math.round(6 * Math.sin((Math.PI * i) / 12)) - 3
    r("#763d43", x - 9, y, 18, 1)
    p([pink, "#ffda79", "#509299"][i % 3], [
      [x - 5, y + 1],
      [x + 6, y + 1],
      [x, y + 11],
    ])
  }
  function cat(x: number, y: number, friend: boolean, pose: Pose, size = 80) {
    kitten(
      ctx,
      friend ? "calico" : coat,
      pose,
      x - Math.round((size * 49) / 112),
      y,
      size,
      friend ? -2 : 2,
    )
    if (friend) {
      const b = y + Math.round(size * (pose === "sleeping" ? 0.47 : 0.6))
      if (pose === "sleeping") x += 11
      for (const dx of [-5, 5]) {
        e(ink, x + dx, b, 5, 4)
        e(pink, x + dx, b, 4, 3)
        r("#ffb4a0", x + dx - 1, b - 2, 2)
      }
      e(ink, x, b, 3, 3)
      e("#ffda65", x, b, 2, 2)
    }
  }

  if (scene === "light" || scene === "bell" || scene === "mail") {
    e("#418484", 87, 104, 33, 6)
    cat(87, 18, true, scene === "mail" ? "happy" : "bat", 89)
    if (scene === "light") {
      r(ink, 142, 0, 2, 31)
      e(ink, 143, 34, 8, 8)
      e("#13909e", 143, 34, 7, 7)
      e("#64f5f0", 143, 33, 6, 5)
      r(paper, 139, 30, 4, 3)
      p("#b8fffd61", [
        [141, 40],
        [147, 40],
        [130, 98],
        [108, 98],
      ])
      e("#37b1c1", 119, 98, 13, 5)
      e("#71faff", 119, 97, 9, 4)
      e(paper, 118, 97, 5, 2)
      shine(128, 88)
      shine(152, 42)
    } else if (scene === "bell") {
      r(ink, 130, 0, 2, 73)
      e(ink, 131, 79, 10, 10)
      e("#ffb435", 131, 79, 9, 9)
      e("#ffe362", 130, 77, 8, 7)
      r(paper, 125, 73, 5, 3)
      r(ink, 122, 79, 19, 2)
      r(ink, 130, 80, 3, 9)
      e(ink, 131, 85, 2, 2)
      for (const dx of [0, 5]) {
        r(ink, 144 + dx, 75, 2, 8)
        r(ink, 143 + dx, 73, 2, 2)
        r(ink, 143 + dx, 83, 2, 2)
      }
      heart(158, 56)
    } else {
      r(ink, 121, 76, 40, 27)
      r(paper, 123, 78, 36, 23)
      p("#daa47c", [
        [122, 78],
        [160, 78],
        [141, 94],
      ])
      p("#ffe8b8", [
        [124, 78],
        [158, 78],
        [141, 91],
      ])
      heart(141, 87)
      r("#77b9a2", 156, 98, 6, 6)
      r("#77b9a2", 153, 101, 4, 3)
    }
    shine(45, 43)
    shine(162, 33)
    return
  }

  const end = step === pairSteps
  const slot = gamesWithMuc[scene].slots[step]
  if (scene === "timid") {
    const x = spots[slot] ?? 108
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, 216, 69)
    ctx.clip()
    if (end || step === 2) {
      cat(x - 18, end ? 34 : 55, false, "normal", 54)
      cat(x + 18, end ? 34 : 55, true, "normal", 54)
    } else cat(x, 53, step === 0, "normal", 64)
    ctx.restore()
    if (end) {
      e(ink, 158, 91, 10, 13)
      e("#504350", 158, 91, 8, 11)
      e(paper, 160, 84, 6, 5)
    }
    for (const a of end ? [108] : spots) {
      const w = end ? 46 : 26
      r(ink, a - w, 68, 2 * w, 36)
      r("#d39356", a - w + 2, 70, 2 * w - 4, 32)
      r("#ae603f", a - w + 2, 97, w * 2 - 4, 5)
      r("#ffcf87", a - 5, 71, 10, 31)
      r(ink, a - w - 2, 67, 2 * w + 4, 7)
      r("#fbbb6a", a - w, 68, 2 * w, 4)
      heart(a, 84)
    }
  } else if (end && scene === "close") {
    e("#418484", 108, 97, 67, 8)
    cat(139, 9, true, "sleeping", 90)
    ctx.save()
    ctx.translate(216, 0)
    ctx.scale(-1, 1)
    cat(139, 9, false, "sleeping", 90)
    ctx.restore()
    shine(76, 28)
    shine(144, 35)
  } else {
    const left = end ? 83 : 53
    const right = 216 - left
    for (const a of [left, right]) e("#418484", a, 95, 29, 5)
    let pose: Pose = "normal"
    if (end) pose = scene === "foodie" ? "nibble" : "happy"
    else if (scene === "close" && step > 1) pose = "happy"
    else if (scene === "playful" && step === 0) pose = "bat"
    cat(left, 24, false, pose, 74)
    if (end && scene === "playful") {
      ctx.save()
      ctx.translate(216, 0)
      ctx.scale(-1, 1)
      cat(left, 24, true, "happy", 74)
      ctx.restore()
      const x = 108
      for (let i = 0; i < 35; i++) r("#633f79", x + i, 106 + Math.sin(i / 4) * 2, 2, 2)
      motif(ctx, "ball", x, 98)
    } else {
      const blink = scene === "close" && step > 0
      cat(right, 24, true, end ? "bat" : blink ? "happy" : "normal", 74)
    }
    if (scene === "foodie") {
      for (const [i, a] of spots.entries()) {
        if (end && i !== 1) continue
        e(ink, a, 100, 25, 8)
        e("#6c86c6", a, 100, 24, 7)
        e(paper, a, 98, 23, 6)
        const order = gamesWithMuc.foodie.slots.findIndex((s) => s === i)
        if (!end && order < step) continue
        const count = end ? 1 : order + 1
        for (let j = 0; j < count; j++) {
          ctx.save()
          ctx.translate(a + (j - (count - 1) / 2) * 14, 97)
          ctx.scale(0.54, 0.54)
          motif(ctx, "snack", 0, 0)
          ctx.restore()
        }
      }
    }
    if (scene === "close" && !end) heart(spots[slot], slot === 1 ? 42 : 16)
  }
  if (end) {
    heart(108, 18)
    shine(49, 40)
    shine(169, 32)
  }
}
