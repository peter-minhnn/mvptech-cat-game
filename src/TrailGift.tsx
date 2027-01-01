import { useLayoutEffect, useRef } from "react"
import { coatOf, type Coat } from "./coats"
import type { Cat } from "./game"
import { drawHeart, ink, palettes, paper, pixels, modelSprite, drawProp } from "./pixels"
import { CatImage } from "./shared"
import type { PawInk } from "./postcard"
import { gifts } from "./trail"

// The paws overlap the sides of the toy, matching the coat on the room sprite.
export function drawGift(
  ctx: CanvasRenderingContext2D,
  color: PawInk,
  coat: Coat,
  wrapped: boolean,
  held = true,
) {
  const pen = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = pen
  const red = color === "red"
  const main = red ? "#ed5d65" : "#4986ce",
    edge = red ? "#b53755" : "#354986"
  const light = red ? "#ff9990" : "#8fdaef",
    yellow = "#ffcf50"
  if (wrapped) {
    r(ink, 8, 15, 40, 25)
    r(edge, 10, 15, 36, 23)
    r(main, 10, 23, 34, 13)
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) r(light, 12 + i * 6, 25 + j * 6, 2, 2)
    r(ink, 5, 10, 46, 11)
    r(main, 7, 12, 42, 7)
    r(light, 7, 12, 42, 2)
    r("#d47630", 23, 12, 10, 26)
    r(yellow, 24, 12, 7, 26)
    r(paper, 25, 13, 2, 23)
    for (const s of [-1, 1]) {
      const x = 28 + s * 8
      e(ink, x, 6, 8, 6)
      e(yellow, x, 6, 6, 4)
      e("#d47630", x, 7, 4, 2)
      r(paper, x - 2, 2, 4)
    }
    e(ink, 28, 9, 5, 4)
    e(yellow, 28, 9, 4, 3)
    drawHeart(pen, 38, 21, paper)
    return
  }
  if (red) {
    for (const [c, d] of [
      [ink, 0],
      [edge, 2],
      [main, 4],
    ] as const) {
      for (const x of [18, 38]) e(c, x, 14, 13 - d, 12 - d)
      p(c, [
        [5 + d, 15],
        [51 - d, 15],
        [49 - d, 23],
        [28, 40 - d],
        [7 + d, 23],
      ])
    }
    for (const x of [12, 33]) r(light, x, 7, 8, 3)
    for (const x of [19, 36]) {
      e("#fff1c7", x, 20, 4, 3)
      for (const dx of [-4, 0, 4]) e("#fff1c7", x + dx, 14 + Math.abs(dx) / 2, 1, 1)
    }
    for (let i = 0; i < 5; i++) r(light, 18 + i * 4, 26 + Math.min(i, 4 - i) * 3, 2, 2)
  } else {
    for (const [c, d] of [
      [ink, 0],
      [yellow, 2],
    ] as const) {
      p(c, [
        [14, 20],
        [1 + d, 6 + d],
        [1 + d, 35 - d],
      ])
      p(c, [
        [19, 10],
        [28, 1 + d],
        [36, 10],
      ])
    }
    r("#e97e38", 5, 16, 2, 9)
    e(ink, 31, 21, 22, 16)
    e(edge, 31, 21, 20, 14)
    e(main, 31, 19, 20, 12)
    for (const x of [18, 25]) for (let y = 10; y <= 26; y++) r(light, x + Math.floor((y - 10) / 4), y, 3)
    e(paper, 41, 24, 9, 6)
    e(ink, 40, 17, 4, 4)
    r("#fff", 39, 14, 2, 2)
    r("#f58374", 34, 22, 4, 2)
    r(ink, 44, 25, 4)
    r(ink, 43, 23, 1, 2)
    for (const x of [24, 29, 34]) r(light, x, 31, 2)
  }
  if (!held) return
  const [, cream, shade] = palettes[coat]
  for (const x of [8, 47]) {
    e(ink, x, 27, 7, 6)
    e(shade, x, 27, 6, 5)
    e(cream, x, 26, 6, 4)
    for (const i of [-2, 2]) r("#c88271", x + i, 27, 1, 4)
  }
}

export default function TrailGift({
  color,
  coat,
  wrapped = false,
}: {
  color: PawInk
  coat: Coat
  wrapped?: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const scale = modelSprite ? 2 : 1
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    const name = wrapped ? "gift-" + color : color === "red" ? "heart" : "fishspotblue"
    if (drawProp(ctx, name, 56, 40, wrapped || color === "red" ? 0.86 : 1)) return
    ctx.clearRect(0, 0, 56, 40)
    drawGift(ctx, color, coat, wrapped)
  }, [color, coat, wrapped, scale])
  return <canvas ref={ref} aria-hidden width={56 * scale} height={40 * scale} />
}

export function GiftMemory({ cat, color, day }: { cat: Cat; color: PawInk; day: number }) {
  const coat = coatOf(cat)
  return (
    <section className="trail-memory center" aria-label="Quà của Mực">
      <div>
        <CatImage pose="content" coat={coat} />
        <TrailGift coat={coat} color={color} />
      </div>
      <div>
        <h3>{gifts[color].name}</h3>
        <small>Mực tặng ngày {day}</small>
      </div>
    </section>
  )
}
