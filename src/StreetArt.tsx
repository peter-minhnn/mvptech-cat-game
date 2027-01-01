import { useState, useLayoutEffect, useRef } from "react"
import { drawCat, catFrame, ink, paper, pixels, modelSprite } from "./pixels"
import { coatOf } from "./coats"
import { prop, backdrop } from "./houseArt"
import { growth, type Snapshot } from "./houseState"
import { occasion } from "./porch"
import type { Cat } from "./game"
import { useSets } from "./shared"

export type Scenery = "porch" | "alley" | "park" | "fishery" | "festival"
export function landscape(ctx: CanvasRenderingContext2D, place: Scenery, s: number, evening = false) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const wood = "#773e3c",
    oak = "#be6943",
    light = "#f7be77",
    red = "#bc4540",
    honey = "#ffe082",
    mint = "#74c7b6",
    sea = "#347b85"
  const sky = evening ? "#524776" : "#8ed6ed"
  const leaves = ["#fc999d", "#63a55a", "#d87839", "#bce4ec"][s]
  if (place === "festival" || place === "park") {
    backdrop(ctx, place === "festival" ? "party" : "meadow", s, evening)
    if (place === "festival") return
    e(sea, 117, 88, 81, 10)
    e(mint, 117, 87, 80, 8)
    for (let i = 0; i < 16; i++) r(paper, 58 + ((i * 29) % 115), 83 + ((i * 7) % 9), 7, 1)
    p(wood, [
      [79, 87],
      [86, 80],
      [97, 75],
      [110, 73],
      [123, 73],
      [136, 76],
      [146, 82],
      [151, 88],
      [143, 88],
      [133, 83],
      [119, 81],
      [100, 82],
      [88, 87],
    ])
    for (let i = 0; i < 8; i++) {
      const x = i * 10 + 80,
        y = 72 - Math.round(12 * Math.sin((i * Math.PI) / 7))
      r(red, x, y, 4, 14)
      r(honey, x, y, 4, 3)
      if (i < 7) r(red, x, y + 3, 11, 3)
    }
    prop(ctx, "kite", 166, 5, 0.84)
    for (let i = 0; i < 6; i++) prop(ctx, "flower", i * 43, 94 + (i % 2) * 16, 0.42)
    return
  }
  r(sky, 0, 0, 240, 144)
  e(evening ? paper : honey, 135, 21, 13, 13)
  if (evening) {
    e(sky, 140, 17, 11, 11)
    for (let i = 0; i < 32; i++) r(paper, (i * 71) % 225, (i * 29) % 62, 1 + (i % 2), 2 - (i % 2))
  } else
    for (const x of [13, 92, 180]) {
      e(paper, x, 22, 13, 4)
      e(paper, x + 9, 19, 9, 7)
      e(paper, x + 19, 23, 10, 4)
    }
  for (let i = 0; i < 10; i++) {
    const x = i * 27 - 5,
      y = 44 + ((i * 11) % 22)
    r(evening ? "#756284" : "#add6b8", x, y, 26, 56)
    p(evening ? "#3d4259" : "#618c92", [
      [x - 3, y + 1],
      [x + 12, y - 12],
      [x + 28, y + 1],
    ])
    for (const dx of [4, 15]) r(evening ? honey : paper, x + dx, y + 6, 6, 8)
  }
  const floor = place === "alley" ? 76 : 85
  r("#ad7159", 0, floor, 240, 144 - floor)
  for (let i = 0; i < 7; i++)
    for (let x = -25 * (i % 2); x < 240; x += 53) {
      r((i + x) % 3 ? light : "#e7a56c", x, floor + 10 * i, 52, 9)
      r("#fadc94", x + 3, floor + i * 10, 39, 1)
      r("#cd8655", x + 16, floor + i * 10 + 5, 13, 1)
    }
  if (place === "porch") {
    r(wood, 0, 72, 240, 5)
    for (let x = 2; x < 240; x += 13) r(wood, x, 77, 4, 11)
    for (const x of [8, 216]) {
      r(wood, x, 0, 16, 102)
      r(oak, x + 3, 0, 8, 101)
      r(wood, x - 3, 92, 22, 12)
    }
    for (let i = 0; i < 20; i++) {
      r(ink, i * 12, 0, 12, 9)
      e(wood, i * 12 + 6, 9, 6, 4)
      r(oak, i * 12 + 2, 1, 7, 8)
    }
    for (const x of [36, 175]) {
      r(wood, x + 15, 10, 2, 11)
      prop(ctx, "light", x, 15, 0.9)
    }
    for (let i = 0; i < 8; i++) {
      const x = i * 11
      e(leaves, x, 10 + ((i * 7) % 16), 10, 7)
      e("#ffd294", x - 2, 9 + ((i * 7) % 16), 4, 3)
    }
    e(sea, 121, 119, 76, 17)
    e(mint, 121, 118, 71, 15)
    e(paper, 121, 118, 64, 12)
    e(mint, 121, 118, 61, 11)
    prop(ctx, "plant", 18, 65, 1.1)
    prop(ctx, "basket", 174, 69, 1.2)
  } else {
    const fish = place === "fishery"
    for (const x of [-8, 166]) {
      const y = x < 0 ? 9 : 18
      r(wood, x, y, 84, 95 - y)
      r(x < 0 ? "#ffca90" : "#f6a382", x + 4, y + 5, 76, 85 - y)
      r(wood, x + 12, y + 25, 51, 65 - y)
      r(fish ? sea : "#564561", x + 15, y + 28, 45, 62 - y)
      for (let i = 0; i < 4; i++) r(oak, x + 19 + i * 11, y + 28, 2, 62 - y)
      for (let i = 0; i < 8; i++) {
        r(wood, x - 3 + i * 11, y, 11, 17)
        r(i % 2 ? (fish ? sea : red) : paper, x - 3 + i * 11, y, 11, 14)
        e(i % 2 ? (fish ? sea : red) : paper, x + 2 + i * 11, y + 12, 5, 5)
      }
      r(wood, x + 6, 73, 67, 20)
      r(oak, x + 9, 76, 61, 14)
      r(honey, x + 6, 71, 67, 4)
      if (fish) {
        for (const dx of [9, 37]) prop(ctx, "fish", x + dx, 52, 0.78)
        prop(ctx, "fish", x + 25, y - 5, 0.72)
      } else {
        prop(ctx, "plant", x + 23, 47, 0.76)
        prop(ctx, "light", x + 56, y + 18, 0.65)
      }
    }
    if (!fish)
      for (let i = 0; i < 6; i++) {
        const x = i * 19 + 63,
          y = 12 + Math.round(8 * Math.sin(i * 0.6))
        r(wood, x, y, 19, 1)
        p(i % 2 ? mint : honey, [
          [x + 2, y + 1],
          [x + 16, y + 1],
          [x + 8, y + 12],
        ])
      }
  }
}
export function Place({ place, s, dark }: { place: Scenery; s: number; dark: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const sets = useSets()
  const scale = sets ? 3 : 1
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    const draw = sets?.street ?? landscape
    draw(ctx, place, s, dark)
  }, [s, place, dark, sets, scale])
  return <canvas ref={ref} width={240 * scale} height={144 * scale} className="porch-view" aria-hidden />
}
function drawMoment(
  canvas: HTMLCanvasElement,
  c: Cat,
  photo: Snapshot,
  sets: ReturnType<typeof useSets>,
) {
  const { day, look } = photo,
    m = occasion(day)

  canvas.width = 1440
  canvas.height = 1032
  const ctx = canvas.getContext("2d")!
  ctx.imageSmoothingEnabled = !!modelSprite
  ctx.scale(6, 6)
  const draw = sets?.street ?? landscape
  draw(ctx, "festival", Math.floor(day / 30) % 4, true)
  const face = document.createElement("canvas")
  const detail = modelSprite ? 2 : 1
  face.width = face.height = 112 * detail
  const pen = face.getContext("2d")!
  pen.scale(detail, detail)
  for (const buddy of [false, true]) {
    drawCat(
      pen,
      buddy ? "calico" : coatOf(c),
      "happy",
      catFrame("happy", 0),
      undefined,
      buddy ? "muc" : look,
      buddy ? 1 : growth(day),
    )
    const size = buddy ? 70 : day < 30 ? 66 : 80
    ctx.drawImage(face, buddy ? 133 : 38, 126 - size, size, size)
  }
  prop(ctx, m.item, 95, 89, 1.4)
  ctx.fillStyle = paper
  ctx.fillRect(0, 144, 240, 28)
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.textAlign = "center"
  ctx.fillStyle = ink
  ctx.font = "68px VT323"
  ctx.fillText(c.name + " • Ngày " + day + " • " + m.title, 720, 970, 1320)
}

export function KeepsakePhotos({ cat }: { cat: Cat }) {
  const photos = cat.house!.parties!
  const [index, select] = useState(0)
  const ref = useRef<HTMLCanvasElement>(null)
  const photo = photos[photos.length - 1 - index] ?? photos.at(-1)!
  const sets = useSets()
  useLayoutEffect(() => drawMoment(ref.current!, cat, photo, sets), [cat, photo, sets])
  return (
    <section aria-label="Ảnh ngày đáng nhớ" className="center">
      <canvas
        ref={ref}
        style={{ width: "100%", height: "auto" }}
        role="img"
        aria-label={cat.name + " • " + occasion(photo.day).title}
      />
      <div className="moment-controls">
        <button className="soft" disabled={index >= photos.length - 1} onClick={() => select(index + 1)}>
          Ảnh trước
        </button>
        <button className="gold" onClick={() => saveMoment(cat, photo, sets)}>
          Lưu ảnh
        </button>
        <button className="soft" disabled={!index} onClick={() => select(index - 1)}>
          Ảnh sau
        </button>
      </div>
    </section>
  )
}
export function saveMoment(c: Cat, photo: Snapshot, sets: ReturnType<typeof useSets>) {
  const canvas = document.createElement("canvas")
  drawMoment(canvas, c, photo, sets)
  const link = document.createElement("a")
  link.download = "meo-oi-ngay-" + photo.day + ".png"
  link.href = canvas.toDataURL()
  link.click()
}
