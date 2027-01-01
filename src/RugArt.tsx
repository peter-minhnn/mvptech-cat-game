import { useLayoutEffect, useRef } from "react"
import { catFrame, drawCat, ink, paper, pixels } from "./pixels"
import { backdrop, prop } from "./houseArt"
import { landscape } from "./StreetArt"
import { useSets } from "./shared"
import { growth, type RugPhoto } from "./houseState"
import type { Cat } from "./game"
import type { Coat } from "./coats"
import { colors } from "./weave"

type Ctx = CanvasRenderingContext2D
const dyes = [
  ["#b04149", "#eb7260"],
  ["#345684", "#5996bf"],
  ["#ac5b30", "#f6ad43"],
]
const thread = "#23799d",
  mint = "#81d4c9"
function patch(ctx: Ctx, x: number, y: number, color: number) {
  const { rect: r, poly: p } = pixels(ctx)
  const [shadow, cloth] = dyes[color]
  p(ink, [
    [x - 16, y - 13],
    [x + 13, y - 13],
    [x + 13, y - 9],
    [x + 16, y - 9],
    [x + 16, y + 14],
    [x - 16, y + 14],
  ])
  r(cloth, x - 14, y - 11, 26, 23)
  r(cloth, x + 11, y - 7, 3, 19)
  for (let i = 0; i < 6; i++) {
    r(shadow, x - 12 + 4 * i, y + 10, 2, 1)
    r(shadow, x - 13, y - 9 + 3 * i, 1, 2)
  }
  // Little house with a crooked chimney. Roof points up when the weave matches.
  r(paper, x - 6, y, 13, 8)
  r(shadow, x + 3, y - 7, 3, 7)
  p(shadow, [
    [x - 10, y + 1],
    [x, y - 9],
    [x + 10, y + 1],
  ])
  r(mint, x - 2, y + 3, 5, 5)
  r(paper, x - 2, y - 3, 4, 3)
}
export type Piece =
  | "ball"
  | "towel"
  | "bowl"
  | "patch"
  | "needle"
  | "brush"
  | "yarn"
  | "paw"
  | "puddle"
  | "mat"
  | "loop"
  | "basket"
  | "bell"
export function PieceArt({ id, color = 0, turn = 0 }: { id: Piece; color?: number; turn?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!,
      { rect: r, ellipse: e, poly: p } = pixels(ctx)
    ctx.clearRect(0, 0, 36, 36)
    switch (id) {
      case "patch":
        patch(ctx, 18, 18, color)
        break
      case "puddle":
        e("#436787", 19, 24, 16, 6)
        e("#8cc9e0", 19, 23, 15, 5)
        e("#8cc9e0", 9, 20, 6, 4)
        r(paper, 6, 20, 6, 1)
        r(paper, 21, 25, 7, 1)
        for (const x of [14, 25]) {
          p(thread, [
            [x - 3, 12],
            [x, 5],
            [x + 3, 12],
          ])
          e(thread, x, 12, 3, 2)
          r(mint, x - 1, 10, 1, 3)
        }
        break
      case "needle":
        for (let i = 0; i < 19; i++) {
          r(ink, 6 + i, 26 - i, 3, 4)
          r("#fff8cd", 6 + i, 27 - i, 2)
        }
        e(ink, 27, 7, 6, 5)
        e(paper, 27, 7, 4, 4)
        e(ink, 27, 7, 2, 2)
        r(thread, 27, 6, 8, 2)
        r(thread, 33, 7, 2, 10)
        r(thread, 30, 16, 4, 2)
        break
      case "loop":
        e(ink, 18, 18, 8, 6)
        e("#f7bc6e", 18, 18, 6, 4)
        e(ink, 18, 18, 4, 3)
        break
      case "yarn":
        e(ink, 18, 18, 15, 15)
        e(thread, 18, 18, 13, 13)
        for (let i = -7; i <= 8; i += 5)
          for (let j = -9; j <= 10; j++) {
            const y = i + Math.round(j * 0.7)
            if (j * j + y * y < 154) r(mint, 18 + j, 18 + y, 2, 2)
          }
        for (let i = 0; i < 14; i++) {
          r("#194967", 14 + i, 24 - i, 4, 4)
          r("#48adbb", 14 + i, 24 - i, 3, 3)
        }
        break
      case "brush":
        r(ink, 5, 14, 27, 15)
        r("#c7663c", 7, 16, 23, 11)
        r("#f5af5c", 7, 16, 23, 5)
        r(ink, 11, 7, 15, 9)
        r("#9d513d", 13, 9, 11, 5)
        for (let i = 0; i < 8; i++) r(paper, 7 + 3 * i, 25, 2, 6)
        break
      case "mat":
        e("#774642", 18, 23, 17, 8)
        e("#ffdda4", 18, 22, 16, 7)
        e("#b65d40", 18, 22, 13, 5)
        r(paper, 12, 21, 13, 2)
        break
      case "paw":
        e(ink, 18, 21, 14, 10)
        e(paper, 18, 21, 12, 8)
        for (let j = 0; j < 3; j++) {
          e(ink, 10 + j * 8, 13, 5, 6)
          e(paper, 10 + j * 8, 13, 4, 5)
          e("#efa18b", 10 + j * 8, 12, 2, 2)
        }
        e("#efa18b", 18, 22, 6, 4)
        break
      default:
        prop(ctx, id)
    }
  }, [id, color])
  return <canvas width={36} height={36} ref={ref} style={{ rotate: turn * 90 + "deg" }} aria-hidden />
}

function rug(ctx: Ctx, color: number, torn = false) {
  const { rect: r, poly: p } = pixels(ctx),
    [dark, bright] = dyes[color]
  for (let i = 0; i < 15; i++) {
    r("#894947", 32 + i * 12, 128, 5, 9)
    r(paper, 32 + i * 12, 128, 4, 7)
  }
  for (const [n, base] of [ink, dark, paper, bright].entries()) {
    p(base, [
      [45 + n * 2, 88 + n * 2],
      [195 - n * 2, 88 + n * 2],
      [216 - n * 3, 131 - n * 2],
      [24 + n * 3, 131 - n * 2],
    ])
  }
  for (const x of [55, 78, 101, 124, 147, 170]) {
    p(dark, [
      [x - 11, 109],
      [x, 98],
      [x + 12, 109],
      [x, 121],
    ])
    p("#ffe2aa", [
      [x - 7, 109],
      [x, 102],
      [x + 7, 109],
      [x, 116],
    ])
    r(bright, x - 2, 107, 5, 5)
  }
  if (torn) {
    r(ink, 104, 96, 32, 28)
    r("#693e42", 106, 98, 28, 24)
    for (let i = 0; i < 5; i++) {
      r(paper, 103 + i * 6, 95, 3, i % 2 ? 5 : 3)
      r(paper, 106 + i * 6, 120, 2, 6)
    }
    p(paper, [
      [115, 106],
      [120, 101],
      [125, 106],
    ])
  } else patch(ctx, 120, 109, color)
}

export type Setting = "studio" | "home" | "porch" | "fishery" | "may"
function world(ctx: Ctx, place: Setting, season: number, sets: ReturnType<typeof useSets>) {
  const outdoors = sets?.street ?? landscape
  if (place === "home") backdrop(ctx, "hall", season)
  else if (place !== "studio")
    outdoors(ctx, place === "may" ? "porch" : place, season, place !== "fishery")
  else {
    backdrop(ctx, "hall", season, false, 2)
    const { rect: r, ellipse: e } = pixels(ctx)
    r("#713d3f", 133, 37, 94, 5)
    r("#efb271", 133, 35, 94, 3)
    for (let i = 0; i < 6; i++) {
      const x = 144 + 14 * i
      r("#884037", x - 6, 20, 12, 15)
      r("#faca83", x - 6, 20, 12, 2)
      r(dyes[i % 3][1], x - 5, 23, 10, 9)
      r(dyes[i % 3][0], x - 5, 26, 10, 2)
    }
    for (let i = 0; i < 4; i++) {
      const y = 81 + 16 * i
      r("#703e39", 0, y, 240, 16)
      r("#c27a4e", 0, y + 1, 240, 15)
      r("#eaa667", 0, y + 1, 240, 4)
      for (let j = 0; j < 6; j++) r("#ad6244", j * 43 + i * 12, y + 9, 16, 1)
    }
    e("#804338", 208, 74, 23, 5)
    prop(ctx, "basket", 184, 37, 1.25)
  }
}
export function ClothBackdrop({
  place,
  season,
  color,
  stitch,
  step,
  corner,
  distance,
}: {
  place: Setting
  season: number
  color: number
  stitch?: number
  step: number
  corner?: number
  distance?: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const sets = useSets()
  const scale = sets ? 3 : 1
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!,
      { rect: r, ellipse: e } = pixels(ctx)
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    world(ctx, place, season, sets)
    if (stitch !== undefined) {
      rug(ctx, color, stitch === 0)
      if (stitch > 1)
        for (let i = 0; i < 6; i++) {
          r(mint, 105 + i * 5, 121, 3, 2)
          r(mint, 105 + i * 5, 96, 3, 2)
        }
      if (stitch === 2) for (let i = 0; i < 3; i++) r(dyes[color][0], 145 + i * 4, 96 + i, 2, 23)
    } else {
      if (step === 0 && place === "may") prop(ctx, "bell", 112, 20, 0.7)
      if (step >= 3) {
        e("#754441", corner ? 144 : 185, 102, 38, 9)
        e("#f9d198", corner ? 144 : 185, 100, 37, 9)
        if (step === 3) prop(ctx, "bowl", 50, 96, 0.96)
        if (step === 4) {
          prop(ctx, "bowl", 81, 85, 0.6)
          prop(ctx, "bowl", distance ? 105 : 138, 85, 0.6)
        }
      }
    }
  }, [place, season, color, stitch, step, corner, distance, sets, scale])
  return <canvas className="house-bg" aria-hidden width={240 * scale} height={144 * scale} ref={ref} />
}
function printPhoto(
  canvas: HTMLCanvasElement,
  name: string,
  pic: RugPhoto,
  sets: ReturnType<typeof useSets>,
) {
  const ctx = canvas.getContext("2d")!
  canvas.width = 1440
  canvas.height = 1032
  ctx.imageSmoothingEnabled = !!sets
  ctx.scale(6, 6)
  world(ctx, pic.spot ? "porch" : "home", Math.floor((pic.day - 1) / 7) % 4, sets)
  rug(ctx, pic.color)
  const sprite = document.createElement("canvas")
  const detail = sets ? 2 : 1
  sprite.width = sprite.height = 112 * detail
  const pen = sprite.getContext("2d")!
  pen.scale(detail, detail)
  function draw(
    coat: Coat,
    x: number,
    y: number,
    size: number,
    accessory?: Parameters<typeof drawCat>[5],
    stage = 1,
  ) {
    const pose = pic.spot ? "happy" : "sleeping"
    drawCat(pen, coat, pose, catFrame(pose, 0), undefined, accessory, stage)
    ctx.drawImage(sprite, x, y, size, size)
  }
  draw(pic.coat, pic.spot ? 24 : 37, 22, 90, pic.look, growth(pic.day))
  draw("blue", pic.spot ? 102 : 112, 41, 71, "va", 0)
  if (pic.spot) draw("grey", 164, 43, 65)
  ctx.fillStyle = paper
  ctx.fillRect(0, 144, 240, 28)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.fillStyle = ink
  ctx.textAlign = "center"
  ctx.font = "66px VT323"
  ctx.fillText(
    name + " và Vá • " + (pic.spot ? "Hiên đón khách" : "Một chỗ trên thảm") + " • Ngày " + pic.day,
    720,
    972,
    1320,
  )
}
export function saveRug(c: Cat, sets: ReturnType<typeof useSets>) {
  const canvas = document.createElement("canvas")
  printPhoto(canvas, c.name, c.house!.va!.photo!, sets)
  const a = document.createElement("a")
  a.href = canvas.toDataURL("image/png")
  a.download = "meo-oi-cung-va.png"
  a.click()
}
export function RugPicture({ cat }: { cat: Cat }) {
  const pic = cat.house!.va!.photo!,
    ref = useRef<HTMLCanvasElement>(null)
  const sets = useSets()
  useLayoutEffect(() => printPhoto(ref.current!, cat.name, pic, sets), [pic, cat.name, sets])
  return (
    <section className="center">
      <canvas
        ref={ref}
        style={{ width: "100%", height: "auto" }}
        role="img"
        aria-label={cat.name + " và Vá • " + colors[pic.color]}
      />
      <button className="gold" onClick={() => saveRug(cat, sets)}>
        Lưu ảnh cùng Vá
      </button>
    </section>
  )
}
