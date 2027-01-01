import { useLayoutEffect, useRef } from "react"
import { ink, paper, pixels, type Point } from "./pixels"
import type { Flower, Pot } from "./garden"
import type { Plot, Stage } from "./gardenGame"
import { useSets } from "./shared"

const ceramic = {
  peach: ["#a8444e", "#ed776a", "#ffb68b"],
  sea: ["#306482", "#4da8b4", "#98e1d7"],
  honey: ["#af5c39", "#eda337", "#ffe182"],
}
const petals = {
  sun: ["#d47736", "#ffcc36", "#ffef8d"],
  cloud: ["#ac619a", "#fb9ac3", "#ffdaed"],
  heart: ["#b83858", "#fa5968", "#ffa588"],
  paw: ["#c66b40", "#ffae4c", "#ffdd85"],
}
type Pen = ReturnType<typeof pixels>
function star({ poly: p }: Pen, x: number, y: number, scale: number, colors: string[]) {
  for (const [i, color] of [ink, ...colors].entries()) {
    const k = scale * (1 - i * 0.095)
    const points: Point[] = Array.from({ length: 10 }, (_, n) => {
      const t = (n * Math.PI) / 5,
        r = n % 2 === 0 ? k : k * 0.55
      return [Math.round(x + r * Math.sin(t)), Math.round(y - r * Math.cos(t))]
    })
    p(color, points)
  }
}
function face({ rect: r }: Pen, x: number, y: number) {
  for (const s of [-1, 1]) {
    r(ink, x + s * 6 - 1, y - 2, 3, 5)
    r(paper, x + s * 6, y - 2)
    r("#ea7760", x + s * 9 - 2, y + 3, 5, 2)
  }
  r(ink, x - 2, y + 3, 5)
  r(ink, x - 3, y + 2)
  r(ink, x + 3, y + 2)
}
function pot(b: Pen, id: Pot) {
  const { rect: r, ellipse: e, poly: p } = b
  const [dark, main, light] = ceramic[id]
  for (const [i, color] of [ink, dark, main].entries()) {
    const n = i * 2
    p(color, [
      [12 + n, 70],
      [68 - n, 70],
      [62 - n, 98 - n],
      [57 - n, 102 - n],
      [23 + n, 102 - n],
      [18 + n, 98 - n],
    ])
  }
  r(light, 20, 79, 4, 9)
  r(light, 22, 88, 3, 4)
  r(ink, 9, 66, 62, 12)
  r(dark, 11, 68, 58, 8)
  r(main, 11, 68, 54, 6)
  r(light, 13, 69, 12, 3)
  e(ink, 40, 66, 31, 6)
  e(light, 40, 66, 29, 5)
  e("#6d3e3c", 40, 66, 26, 3)
  for (let x = 20; x < 61; x += 5) r("#bd7552", x, 64 + (x % 3), 3, 2)
  if (id === "peach") {
    for (const x of [37, 43]) e(paper, x, 85, 4, 4)
    p(paper, [
      [33, 86],
      [47, 86],
      [40, 94],
    ])
  } else if (id === "sea") {
    e(paper, 41, 87, 8, 5)
    p(paper, [
      [30, 81],
      [38, 87],
      [30, 93],
    ])
    r(ink, 44, 85, 2, 2)
  } else star(b, 40, 87, 8, [paper])
  for (const x of [28, 51]) r(light, x, 86, 2, 2)
}
function stem({ rect: r, poly: p }: Pen, stage: Stage) {
  const small = stage === "sprout"
  const top = small ? 49 : 33
  r(ink, 37, top, 6, 68 - top)
  r("#509854", 39, top, 3, 67 - top)
  for (const s of [-1, 1]) {
    const y = (small ? 61 : 56) + (s === 1 ? 2 : -5)
    const x = (i: number) => 40 + s * i
    p(ink, [
      [x(0), y],
      [x(4), y - 10],
      [x(14), y - 15],
      [x(26), y - 15],
      [x(24), y - 4],
      [x(17), y + 2],
      [x(7), y + 2],
    ])
    p("#44946b", [
      [x(2), y - 1],
      [x(6), y - 9],
      [x(15), y - 13],
      [x(23), y - 13],
      [x(21), y - 5],
      [x(16), y],
      [x(9), y],
    ])
    p("#96cf61", [
      [x(3), y - 2],
      [x(7), y - 9],
      [x(15), y - 13],
      [x(23), y - 13],
      [x(16), y - 10],
    ])
    for (let j = 0; j < 8; j++) r("#bce77c", x(j * 2 + 4), y - j - 2, 2)
  }
}
function blossom(b: Pen, kind: Flower) {
  const { rect: r, ellipse: e, poly: p } = b
  const [shade, color, light] = petals[kind]
  if (kind === "sun") {
    star(b, 40, 25, 26, [shade, color])
    e(light, 40, 27, 12, 10)
    face(b, 40, 26)
  } else if (kind === "heart") {
    for (const [i, col] of [ink, shade, color].entries()) {
      const k = i * 2
      for (const x of [30, 50]) e(col, x, 19, 14 - k, 14 - k)
      p(col, [
        [16 + k, 19],
        [64 - k, 19],
        [60 - k, 29],
        [40, 46 - k],
        [20 + k, 29],
      ])
    }
    for (const x of [26, 46]) r(light, x, 11, 7, 3)
    face(b, 40, 23)
  } else if (kind === "cloud") {
    for (const [i, col] of [ink, shade, color, light].entries()) {
      for (const [x, y, radius] of [
        [25, 27, 12],
        [39, 17, 15],
        [54, 27, 12],
        [41, 34, 11],
      ])
        e(col, x, y - i, radius - i, radius - i)
      r(col, 26, 21, 28, 15 - i)
    }
    r(paper, 33, 8, 8, 2)
    face(b, 40, 23)
  } else {
    for (const [i, col] of [ink, shade, color].entries()) {
      for (const s of [-1, 1]) {
        e(col, 40 + s * 7, 34, 11 - i, 9 - i)
        e(col, 40 + s * 18, 19, 7 - i, 8 - i)
        e(col, 40 + s * 7, 10, 7 - i, 8 - i)
      }
      e(col, 40, 30, 12 - i, 11 - i)
    }
    for (const x of [20, 31, 45, 56]) r(light, x, x === 20 || x === 56 ? 16 : 7, 4, 2)
    face(b, 40, 31)
  }
}
export function paintPlant(
  ctx: CanvasRenderingContext2D,
  stage: Stage,
  flower: Flower,
  id: Pot,
  small = false,
) {
  ctx.clearRect(0, 0, 80, 104)
  const b = pixels(ctx)
  const { ellipse: e, rect: r } = b
  if (stage === "seed" && small) {
    star(b, 40, 61, 40, petals.sun)
    return
  }
  pot(b, id)
  if (stage === "seed") {
    star(b, 40, 36, 22, petals.sun)
    face(b, 40, 36)
    for (const [x, y] of [
      [19, 17],
      [62, 47],
      [58, 9],
    ]) {
      r("#fff6a4", x - 3, y, 7, 2)
      r(paper, x, y - 3, 2, 8)
    }
  } else if (stage === "soil") {
    e(ink, 40, 63, 8, 4)
    e("#ffcf4a", 40, 63, 6, 3)
    r(paper, 38, 61, 3)
  } else {
    stem(b, stage)
    if (stage === "bud") {
      e(ink, 40, 32, 11, 14)
      e(petals[flower][0], 40, 32, 9, 12)
      e(petals[flower][1], 39, 30, 7, 10)
      r(petals[flower][2], 35, 24, 3, 6)
      b.poly("#579550", [
        [30, 33],
        [40, 40],
        [50, 33],
        [45, 45],
        [35, 45],
      ])
    }
    if (stage === "bloom") blossom(b, flower)
  }
}
export default function GardenPlant({
  plot,
  preview = "peach",
  small = false,
}: {
  plot: Plot
  preview?: Pot
  small?: boolean
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { flower, stage, plant } = plot
  const id = plant?.pot ?? preview
  const sets = useSets()
  useLayoutEffect(
    () => (sets?.gardenPlant ?? paintPlant)(ref.current!.getContext("2d")!, stage, flower, id, small),
    [stage, flower, id, small, sets],
  )
  return (
    <canvas
      className="garden-pot"
      aria-hidden
      ref={ref}
      width={sets ? 240 : 80}
      height={sets ? 312 : 104}
    />
  )
}
