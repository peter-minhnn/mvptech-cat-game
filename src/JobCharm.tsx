import { useLayoutEffect, useRef } from "react"
import { ink, paper, pixels, drawProp, modelSprite } from "./pixels"
import "./jobCharm.css"

// All six miniatures rest on row 22, with a transparent margin below.
export function paint(ctx: CanvasRenderingContext2D, job: number) {
  const { rect: r, ellipse: e } = pixels(ctx)
  const gold = "#ffd357",
    coral = "#e75753",
    red = "#a33645",
    peach = "#ffad76"
  const mint = "#55c8b3",
    teal = "#287887",
    sky = "#a4f7ed"
  ctx.clearRect(0, 0, 24, 24)
  if (job === 0) {
    // Fish café cup with a hollow handle.
    e(ink, 11, 20, 10, 2)
    e(mint, 11, 20, 9, 1)
    e(ink, 18, 13, 5, 4)
    e(coral, 18, 13, 4, 3)
    ctx.clearRect(18, 11, 3, 4)
    e(ink, 10, 15, 7, 5)
    r(ink, 3, 8, 15, 8)
    e(red, 10, 15, 6, 4)
    r(coral, 4, 9, 13, 8)
    r(peach, 5, 10, 1, 6)
    e(ink, 10, 8, 7, 2)
    e(paper, 10, 8, 6, 1)
    r("#955034", 6, 8, 9, 2)
    r(peach, 7, 8, 4)
    e(gold, 9, 14, 2, 2)
    r(gold, 12, 14)
    r(gold, 13, 13, 1, 3)
    r(gold, 14, 12, 1, 5)
    r(ink, 8, 14)
    for (const x of [8, 12]) {
      r(peach, x - 1, 2, 1, 2)
      r(peach, x, 4, 1, 2)
      r(paper, x, 2, 1, 2)
      r(paper, x + 1, 4, 1, 2)
    }
  } else if (job === 1) {
    // The loose end winds around the bottom of the ball.
    const lilac = "#c992eb",
      plum = "#784ba2"
    r(ink, 14, 18, 7, 3)
    r(ink, 19, 20, 4, 3)
    r(lilac, 15, 19, 5)
    r(lilac, 20, 20, 1, 2)
    r(lilac, 21, 21)
    e(ink, 10, 13, 9, 9)
    e(plum, 10, 13, 8, 8)
    e(lilac, 10, 12, 8, 7)
    for (let i = 0; i < 10; i++) {
      r(plum, 3 + i, 15 - i, 2)
      r(plum, 5 + i, 18 - i, 2)
      if (i < 6) {
        r(plum, 4 + i, 9 + i)
        r(plum, 10 + i, 14 + i)
        r(plum, 13 + i, 12 + i)
      }
    }
    r("#fbd7ff", 7, 7, 3, 2)
    r(paper, 5, 9, 2, 2)
  } else if (job === 2) {
    e(ink, 13, 16, 9, 6)
    e(peach, 13, 16, 8, 5)
    e(gold, 13, 15, 8, 5)
    r(ink, 20, 10, 3, 6)
    r(gold, 20, 11, 2, 6)
    e(ink, 9, 9, 6, 6)
    e(gold, 9, 9, 5, 5)
    r(paper, 7, 5, 3)
    r(ink, 7, 8, 2, 3)
    r(paper, 7, 8)
    r("#ff8b71", 10, 11, 3)
    r(ink, 1, 10, 5, 4)
    r(coral, 2, 11, 4, 2)
    r(teal, 6, 14, 8, 2)
    r(mint, 6, 14, 6)
    e("#e18437", 15, 16, 4, 2)
    e("#ffec85", 15, 15, 4, 2)
    r(paper, 14, 14, 3)
  } else if (job === 3) {
    r(ink, 2, 6, 5, 3)
    r(coral, 3, 7, 3)
    r(ink, 9, 4, 8, 5)
    r(teal, 10, 5, 6, 3)
    r(sky, 11, 6, 4)
    r(ink, 1, 9, 22, 12)
    r(ink, 2, 8, 20, 14)
    r(ink, 4, 21, 16, 2)
    r(mint, 2, 10, 20, 10)
    r(teal, 3, 19, 18, 2)
    r(paper, 3, 9, 18, 3)
    r(red, 4, 10, 2)
    r(ink, 18, 10, 2)
    e(ink, 12, 15, 6, 6)
    e(gold, 12, 15, 5, 5)
    e(ink, 12, 15, 4, 4)
    e("#555282", 12, 15, 3, 3)
    r(paper, 10, 13, 2, 2)
    r(sky, 14, 16, 1, 2)
  } else if (job === 4) {
    r(ink, 1, 6, 13, 14)
    r(coral, 2, 7, 11, 9)
    r(red, 2, 16, 11, 2)
    r(peach, 3, 8, 9)
    r(paper, 4, 11, 7, 2)
    r(paper, 5, 13, 5)
    r(paper, 6, 14, 3)
    r(coral, 6, 11, 3)
    r(ink, 14, 9, 6, 11)
    r(ink, 19, 12, 2, 8)
    r(ink, 20, 14, 3, 6)
    r(mint, 14, 10, 5, 8)
    r(mint, 18, 14, 4, 4)
    r(sky, 15, 11, 3, 3)
    r(paper, 15, 11, 2)
    r(gold, 20, 15, 2, 2)
    for (const x of [6, 17]) {
      e(ink, x, 19, 3, 3)
      e(paper, x, 19, 1, 1)
      r(teal, x, 19)
    }
  } else if (job === 5) {
    // Tép peeks through the door of the little house.
    r(ink, 3, 10, 18, 13)
    r(gold, 4, 10, 16, 12)
    r(peach, 4, 20, 16, 2)
    for (let i = 0; i < 10; i++) r(ink, 10 - i, 2 + i, 4 + i * 2, 2)
    for (let i = 0; i < 9; i++) {
      r(coral, 11 - i, 3 + i, 2 + i * 2)
      r(peach, 11 - i, 3 + i)
      r(red, 12 + i, 3 + i)
    }
    r(paper, 9, 7, 6, 2)
    r(coral, 11, 7, 2)
    r(paper, 10, 9, 4)
    r(paper, 11, 10, 2)
    r(ink, 6, 14, 12, 8)
    r("#f49248", 7, 17, 10, 4)
    for (const x of [7, 14]) {
      r("#f49248", x, 15, 3, 3)
      r(ink, x + 1, 18, 1, 2)
    }
    r(paper, 10, 19, 4, 2)
    r(red, 11, 19, 2)
    r(paper, 8, 21, 3)
    r(paper, 13, 21, 3)
  }
}

export default function JobCharm({ job }: { job: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const size = modelSprite ? 112 : 24
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(size / 24, 0, 0, size / 24, 0, 0)
    const prop = ["cup", "ball", "sponge", "camera", "bike", "basket"][job]
    if (!prop || !drawProp(ctx, prop, 24, 24)) paint(ctx, job)
  }, [job, size])
  return <canvas className="job-charm" aria-hidden ref={ref} width={size} height={size} />
}
