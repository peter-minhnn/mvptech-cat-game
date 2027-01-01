import { useLayoutEffect, useRef, type CSSProperties } from "react"
import { ink, paper, pixels, drawHeart } from "./pixels"
import { isBasket, type Basket, type Item, type Rug } from "./decor"
import { useSets } from "./shared"

type Brush = ReturnType<typeof pixels>
function star({ rect: r }: Brush, x: number, y: number, color = "#ffdc6a") {
  r(color, x, y - 3, 2, 8)
  r(color, x - 3, y, 8, 2)
  r(color, x - 1, y - 1, 4, 4)
  r(paper, x, y, 2, 2)
}

function flower({ rect: r }: Brush, x: number, y: number) {
  r("#397860", x - 4, y, 10, 5)
  r(paper, x - 2, y - 5, 4, 10)
  r(paper, x - 5, y - 2, 10, 4)
  r("#e48834", x - 2, y - 1, 4, 4)
  r("#ffdb53", x - 2, y - 2, 4, 3)
}

function fish({ rect: r, ellipse: e }: Brush, x: number, y: number) {
  r("#c34c31", x - 10, y - 3, 3, 7)
  r("#ffad57", x - 9, y - 2, 5, 5)
  r("#f27845", x - 2, y - 4, 5, 9)
  e(paper, x, y, 7, 3)
  r("#ef6038", x - 5, y - 2, 3, 5)
  r("#fc833a", x + 1, y - 2, 4, 4)
  r(ink, x + 4, y - 1, 2, 2)
}

// Leave the centre quiet and put the patterns beyond the paws.
function rug(ctx: CanvasRenderingContext2D, id: Rug, sample: boolean) {
  const brush = pixels(ctx)
  const { rect: r, ellipse: e } = brush
  const [edge, base, trim] = {
    blue: ["#3f4c81", "#6484c5", paper],
    daisy: ["#376556", "#78b67f", "#ffdd73"],
    koi: ["#27536a", "#56b2bd", "#aff0da"],
    stars: ["#372959", "#7664a9", "#fbbb89"],
  }[id]
  if (sample) {
    e(ink, 28, 20, 26, 13)
    e(edge, 28, 19, 25, 13)
    e(base, 28, 18, 24, 12)
    e(trim, 28, 18, 21, 10)
    e(base, 28, 18, 19, 9)
    if (id === "daisy") flower(brush, 28, 18)
    if (id === "koi") fish(brush, 29, 18)
    if (id === "stars") {
      star(brush, 21, 20)
      star(brush, 33, 15)
    }
    return
  }
  e(ink, 78, 17, 77, 14)
  e(edge, 78, 16, 76, 14)
  e(base, 78, 14, 74, 13)
  e(trim, 78, 14, 70, 12)
  e(base, 78, 14, 67, 11)
  if (id === "blue") return
  for (const sign of [1, -1]) {
    ctx.save()
    ctx.translate(sign > 0 ? 0 : 156, 0)
    ctx.scale(sign, 1)
    if (id === "daisy") {
      for (const [x, y] of [
        [14, 13],
        [36, 16],
        [54, 7],
        [62, 22],
      ]) {
        r(edge, x, y, 4, 2)
        r("#badd80", x + 2, y - 2, 3, 2)
      }
      flower(brush, 25, 14)
      flower(brush, 45, 10)
      star(brush, 35, 20)
    } else if (id === "koi") {
      e(trim, 29, 14, 17, 6)
      e(base, 29, 14, 16, 5)
      fish(brush, 30, 14)
      for (const [x, y] of [
        [47, 11],
        [54, 18],
        [63, 7],
        [37, 21],
      ])
        r(paper, x, y, 4, 1)
      r("#299198", 46, 14, 10, 2)
    } else {
      for (const [x, y] of [
        [22, 14],
        [38, 9],
        [49, 18],
        [69, 8],
      ])
        star(brush, x, y)
      for (let i = 0; i < 4; i++) r("#ffb2a8", 26 + i * 3, 15 + i, 4, 2)
      for (const [x, y] of [
        [18, 10],
        [36, 15],
        [42, 19],
        [55, 9],
        [63, 21],
      ])
        r(paper, x, y, 2, 2)
    }
    ctx.restore()
  }
}

// The same 56 × 36 sprite is used for the shelf, fitting room and home.
// Redraw just the lip above the cat once it has climbed in.
function bed(ctx: CanvasRenderingContext2D, id: Basket, front: boolean) {
  const brush = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = brush
  const [dark, side, trim, lining] = {
    wicker: ["#78433a", "#bd7a47", "#f0ac63", "#f5d2a0"],
    berry: ["#812e49", "#df4c5d", "#ff9291", "#ffe2bc"],
    whale: ["#274472", "#478ace", "#85d5ee", "#c3eced"],
    moon: ["#36274d", "#70519e", "#b195dc", "#f6d6eb"],
  }[id]
  if (!front) {
    e("#995245", 28, 28, 24, 6)
    e(ink, 28, 22, 25, 11)
    e(side, 28, 22, 24, 10)
    e(trim, 28, 20, 24, 9)
    e(dark, 28, 20, 22, 7)
    e(lining, 28, 21, 20, 6)
    if (id === "berry") {
      for (const s of [1, -1]) {
        const x = 28 + s * 17
        e("#365447", x, 11, 4, 6)
        e("#6bad61", x, 11, 3, 5)
        e("#365447", x + s * 5, 13, 5, 3)
        e("#9aca6d", x + s * 5, 13, 4, 2)
        r("#518155", x + s * 2, 14, 2, 4)
      }
    } else if (id === "whale") {
      p(dark, [
        [43, 19],
        [41, 9],
        [38, 3],
        [45, 4],
        [49, 9],
        [54, 6],
        [55, 12],
        [49, 16],
        [49, 20],
      ])
      p(side, [
        [45, 19],
        [43, 9],
        [40, 5],
        [45, 6],
        [48, 12],
        [54, 8],
        [53, 12],
        [47, 16],
        [47, 19],
      ])
      r(trim, 42, 6, 3, 2)
    } else if (id === "moon") {
      e(dark, 12, 12, 10, 10)
      e("#ffca59", 12, 12, 9, 9)
      e("#fff1ac", 13, 11, 8, 8)
      ctx.clearRect(13, 1, 11, 10)
      ctx.save()
      ctx.globalCompositeOperation = "destination-out"
      e(ink, 16, 9, 7, 7)
      ctx.restore()
      star(brush, 22, 8)
      star(brush, 44, 12)
    }
  }
  for (let i = 0; i <= 10; i++) {
    const half = Math.round(Math.sqrt(1 - (i / 11) ** 2) * 24)
    const y = 21 + i
    r(ink, 27 - half, y, half * 2 + 3)
    r(i >= 8 ? dark : side, 28 - half, y, half * 2 + 1)
    if (i < 4) r(trim, 28 - half, y, half * 2 + 1)
  }
  e(dark, 28, 31, 12, 2)
  for (let i = 0; i < 6; i++) {
    const half = Math.round(22 * Math.sqrt(1 - (i / 6) ** 2))
    if (!front) r(lining, 28 - half, 20 + i, 2 * half + 1)
    else ctx.clearRect(28 - half, 20 + i, 2 * half + 1, 1)
  }
  if (id === "wicker") {
    r("#de826c", 28, 20, 18, 12)
    r(paper, 28, 29, 18, 2)
  } else if (id === "berry") {
    for (const [x, y] of [
      [7, 23],
      [11, 26],
      [16, 28],
      [21, 27],
      [25, 30],
      [30, 28],
      [36, 29],
      [41, 26],
      [47, 23],
    ])
      r("#ffdf87", x, y, 2, 2)
    e("#365447", 28, 25, 7, 2)
    e("#8abe59", 28, 24, 6, 2)
    r("#457b51", 27, 24, 3, 4)
  } else if (id === "whale") {
    e(lining, 28, 30, 14, 2)
    for (const x of [10, 42]) {
      r(ink, x, 24, 3, 3)
      r(paper, x, 24)
      r("#ff9b8d", x - 1, 27, 4, 1)
    }
    r(dark, 25, 26, 1, 2)
    r(dark, 31, 26, 1, 2)
    r(dark, 26, 28, 5, 1)
  } else {
    star(brush, 13, 25)
    star(brush, 28, 28)
    star(brush, 42, 25)
    r(paper, 20, 28, 2, 2)
    r(paper, 36, 27, 2, 2)
  }
}

export function Piece({
  id,
  front = false,
  sample = false,
  className,
  style,
}: {
  id: Item
  front?: boolean
  sample?: boolean
  className?: string
  style?: CSSProperties
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const basket = isBasket(id)
  const sets = useSets()
  const scale = sets ? 3 : 1
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    if (sets) return sets.decor(ctx, id, !!front, !!sample)
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height)
    if (isBasket(id)) bed(ctx, id, front)
    else rug(ctx, id, sample)
  }, [id, front, sample, sets])
  return (
    <canvas
      aria-hidden
      ref={ref}
      data-model-piece={sets ? "" : undefined}
      width={(basket || sample ? 56 : 156) * scale}
      height={(basket || sample ? 36 : 32) * scale}
      className={className}
      style={style}
    />
  )
}

export function Accent({ id }: { id: Item }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    const brush = pixels(ctx)
    ctx.clearRect(0, 0, 24, 20)
    if (id === "whale") {
      for (const [x, y, n] of [
        [7, 13, 5],
        [15, 5, 3],
        [20, 15, 2],
      ]) {
        brush.ellipse("#3973a5", x, y, n, n)
        brush.ellipse("#9ce5f5", x, y, n - 1, n - 1)
        brush.rect(paper, x - 1, y - 1, 2, 2)
      }
    } else if (id === "daisy") flower(brush, 12, 10)
    else if (id === "koi") fish(brush, 12, 10)
    else if (id === "moon" || id === "stars") {
      star(brush, 7, 6)
      star(brush, 17, 14)
    } else drawHeart(brush, 12, 5, "#cf4b55")
  }, [id])
  return <canvas ref={ref} aria-hidden className={"decor-accent " + id} width={24} height={20} />
}
