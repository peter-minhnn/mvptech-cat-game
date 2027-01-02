import { drawCharm } from "./WindowCharm"
import { drawPostcard } from "./friendArt"
import type { HomePhoto } from "./homeMail"
import { drawPicture, motif } from "./picture"
import { catFrame, drawCat, drawHeart, drawTreasure, ink, paper, pixels, type Pose } from "./pixels"
import { isPair } from "./room"
import { floor, plant } from "./scenes"

const wood = "#87463e"
const gold = "#ffdc73"
const red = "#d8564d"
const homes = [
  ["#97c3b2", "#86b9a9", "#cc665e", "#e98a6b", "#724b77", "#b9889b"],
  ["#9eb8e0", "#91aad5", "#507596", "#6395bb", "#3e608e", "#75acc3"],
  ["#efb098", "#e6a18e", "#ad5052", "#da6959", "#3e797f", "#7bb2a2"],
]

function photoFrame(ctx: CanvasRenderingContext2D, photo: HomePhoto) {
  const { rect: r } = pixels(ctx)
  const { frame, coat, clip } = photo
  r("#aa6756", 176, 15, 52, 32)
  r(wood, 175, 13, 52, 32)
  r(paper, 177, 15, 48, 28)
  if (frame) {
    const image = document.createElement("canvas")
    const pair = isPair(frame)
    image.width = pair ? 216 : 192
    image.height = pair ? 120 : 100
    const surface = image.getContext("2d")!
    if (pair) drawPostcard(surface, coat, frame)
    else drawPicture(surface, coat, frame, undefined, photo.matching)
    ctx.drawImage(image, 179, 17, 44, 24)
  } else {
    r("#ffdf9c", 179, 17, 44, 24)
    motif(ctx, "visitor", 201, 29)
  }
  if (clip === 1) drawHeart(pixels(ctx), 224, 8, red)
  if (clip === 0) {
    ctx.save()
    ctx.translate(223, 13)
    ctx.scale(0.66, 0.66)
    motif(ctx, "dream", 0, 0)
    ctx.restore()
  }
}

function interior(ctx: CanvasRenderingContext2D, photo: HomePhoto) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const night = photo.hour === "night",
    dusk = photo.hour === "sunset"
  const [wall, stripe, trim, fabric, rim, rug] = homes[photo.owner] ?? homes[2]
  r(wall, 0, 0, 240, 94)
  for (let x = 0; x < 240; x += 15) {
    r(stripe, x, 0, 8, 94)
    for (let y = (x % 2) * 10 + 3; y < 92; y += 20) r("#ffffff73", x + 3, y, 2, 2)
  }
  floor(ctx, 240, 93, night)
  r("#ffe3b3", 0, 88, 240, 5)
  // A view of the neighbourhood through the new family's window.
  r(wood, 15, 0, 138, 75)
  r(paper, 17, 0, 134, 73)
  const sky = night ? "#363769" : dusk ? "#ffad89" : "#99d8f2"
  r(sky, 20, 0, 128, 70)
  e("#fff69e", 73, dusk ? 40 : 19, 10, 10)
  if (night) {
    e(sky, 69, 15, 9, 9)
    for (let i = 0; i < 17; i++) r(paper, 28 + i * 7, 5 + ((i * 17) % 31), 1, 2)
  } else {
    for (const [x, y] of [
      [91, 15],
      [52, 33],
    ]) {
      r(paper, x, y, 25, 4)
      r(paper, x + 8, y - 4, 10, 5)
    }
  }
  for (let i = 0; i < 8; i++) {
    const x = 20 + i * 16,
      y = 44 + (((i + photo.week) * 13) % 14)
    r(night ? "#505083" : dusk ? "#bd6a69" : "#79ac8d", x, y, 16, 70 - y)
    r(night ? "#414372" : dusk ? "#ac5e67" : "#609880", x + 3, y - 3, 10, 3)
    for (let j = 0; j < 3; j++) r(night ? gold : paper, x + 3 + j * 4, y + 4, 2, 4)
  }
  r(paper, 84, 0, 4, 70)
  r(paper, 20, 38, 128, 3)
  r(wood, 10, 75, 149, 4)
  r("#ffd298", 10, 71, 149, 5)
  for (const edge of [0, 1]) {
    ctx.save()
    if (edge) {
      ctx.translate(168, 0)
      ctx.scale(-1, 1)
    }
    p(trim, [
      [7, 0],
      [44, 0],
      [36, 19],
      [26, 37],
      [33, 69],
      [7, 69],
    ])
    p(fabric, [
      [9, 0],
      [39, 0],
      [24, 37],
      [28, 65],
      [9, 65],
    ])
    p("#ffffff3d", [
      [19, 0],
      [25, 0],
      [20, 37],
      [22, 66],
      [18, 66],
    ])
    r(gold, 6, 36, 23, 4)
    r("#aa663a", 6, 40, 23, 2)
    ctx.restore()
  }
  if (photo.charm) {
    ctx.save()
    ctx.translate(35, 0)
    drawCharm(ctx, photo.charm)
    ctx.restore()
  }
  if (photo.scene === "window") motif(ctx, "bird", 55, 60)
  else if (!night) plant(ctx, 38, 71, 0.76)
  photoFrame(ctx, photo)
  // A low cabinet with books and a plant.
  r(wood, 171, 69, 61, 27)
  r("#cc7d53", 173, 72, 57, 20)
  r(wood, 173, 81, 57, 2)
  for (const y of [75, 86]) r(wood, 198, y, 8, 2)
  r("#ffcf8c", 169, 67, 65, 4)
  plant(ctx, 218, 67, 0.8)
  for (let i = 0; i < 4; i++) {
    const y = [54, 51, 55, 53][i]
    r([red, gold, "#518a95", "#9a6993"][i], 176 + i * 6, y, 5, 67 - y)
    r(paper, 177 + i * 6, y + 2, 3, 1)
  }
  plant(ctx, 18, 99, 1.2, night)
  if (!night)
    p("#fff6b748", [
      [27, 93],
      [75, 93],
      [127, 136],
      [65, 136],
    ])
  e("#693848", 121, 115, 104, 21)
  e(rim, 121, 112, 104, 21)
  e(paper, 121, 111, 98, 18)
  e(rug, 121, 111, 95, 16)
  if (photo.box && photo.scene !== "box") {
    e("#4e344866", 202, 110, 23, 4)
    r(ink, 181, 84, 42, 27)
    r(wood, 183, 86, 38, 6)
    r("#ffe1af", 185, 88, 34, 4)
    r("#cf8c59", 183, 93, 38, 16)
    r("#a25b40", 183, 106, 38, 3)
    r("#f7c780", 199, 104, 7, 5)
    r("#f7c780", 177, 84, 50, 3)
    drawHeart(pixels(ctx), 202, 94, wood)
  }
  if (photo.striped || photo.scene === "nap") {
    r(wood, 65, 98, 113, 25)
    r("#ffc877", 66, 98, 111, 23)
    for (let x = 70; x < 174; x += 11) r(paper, x, 98, 5, 23)
    for (let y = 98; y < 122; y += 4) for (const x of [63, 177]) r(paper, x, y, 4, 2)
  }
  if (night) r("#27215b55", 0, 0, 240, 136)
  if (photo.gift) {
    ctx.save()
    ctx.translate(82, 14)
    drawTreasure(pixels(ctx), photo.gift, rug)
    ctx.restore()
  }
}

const poses: Record<HomePhoto["scene"], Pose> = {
  box: "peeking",
  window: "normal",
  nap: "sleeping",
  sun: "belly",
  night: "sleeping",
  ball: "bat",
  welcome: "happy",
  dinner: "content",
}

export function drawHomePhoto(ctx: CanvasRenderingContext2D, photo: HomePhoto) {
  const scale = ctx.canvas.width / 240
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.imageSmoothingEnabled = scale > 1
  interior(ctx, photo)
  const { rect: r, ellipse: e } = pixels(ctx)
  const { scene, cheek, coat } = photo
  const pose = poses[scene]
  const sprite = document.createElement("canvas")
  const detail = scale > 1 ? 2 : 1
  sprite.width = sprite.height = 112 * detail
  const pen = sprite.getContext("2d")!
  pen.scale(detail, detail)
  const frame = catFrame(pose, 500, -1, scene === "nap" ? cheek : undefined)
  if (scene === "window") {
    frame.look = -3
    frame.lookY = 1
    frame.ear = 4
  }
  if (scene === "ball") {
    frame.reach = 8
    frame.look = 2
    frame.lookY = 2
  }
  if (scene === "dinner") frame.lookY = 2
  if (scene === "box") frame.duck = 0
  drawCat(pen, coat, pose, frame)
  const x = scene === "box" ? 63 : scene === "ball" ? 57 : 71
  e("#4e344866", 118, 120, 47, 6)
  if (scene === "nap" && cheek === "right") {
    ctx.save()
    ctx.translate(240, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(sprite, x, 13, 112, 112)
    ctx.restore()
  } else ctx.drawImage(sprite, x, 13, 112, 112)
  if (scene === "night") {
    r(ink, 64, 119, 127, 16)
    r("#7786be", 66, 120, 123, 14)
    for (let x = 69; x < 185; x += 12) r("#9eaee2", x, 120, 6, 14)
    r("#c6ddf6", 65, 120, 125, 4)
  }
  if (scene === "dinner") {
    e(ink, 122, 123, 31, 11)
    e(paper, 122, 122, 29, 9)
    e("#de895d", 122, 122, 24, 6)
    motif(ctx, "snack", 122, 118)
  }
  if (scene === "ball") {
    for (let i = 0; i < 58; i++) r("#793c67", 149 + i, 118 + Math.round(4 * Math.sin(i / 6)), 2, 2)
    motif(ctx, "ball", 148, 111)
  }
  if (scene === "welcome" || scene === "nap" || scene === "night") {
    drawHeart(pixels(ctx), scene === "welcome" ? 74 : 110, scene === "welcome" ? 39 : 29, red)
  }
  if (scene === "sun" || scene === "window") {
    for (const [x, y] of [
      [77, 29],
      [165, 50],
      [68, 72],
    ]) {
      r(paper, x - 4, y, 9, 1)
      r(paper, x, y - 5, 1, 11)
      r(gold, x - 1, y - 1, 3, 3)
    }
  }
}
