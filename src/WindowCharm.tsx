import { useLayoutEffect, useRef } from "react"
import { windowCharm } from "./events"
import { ink, paper, pixels } from "./pixels"

type Charm = NonNullable<ReturnType<typeof windowCharm>>

export function drawCharm(ctx: CanvasRenderingContext2D, { shape, ribbon, pendant }: Charm) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  r(ink, 11, 0, 2, pendant === undefined ? 15 : 29)
  r("#ffe18c", 11, 1, 1, 11)
  if (shape === 0) {
    p(ink, [
      [1, 12],
      [7, 15],
      [12, 11],
      [19, 11],
      [24, 17],
      [19, 23],
      [12, 23],
      [7, 19],
      [1, 22],
    ])
    p("#ea643f", [
      [2, 14],
      [8, 16],
      [14, 12],
      [18, 12],
      [22, 17],
      [18, 22],
      [12, 21],
      [7, 18],
      [2, 20],
    ])
    p("#ffb941", [
      [7, 17],
      [14, 12],
      [17, 12],
      [13, 21],
    ])
    r(paper, 15, 14, 4, 4)
    r(ink, 17, 15, 2, 2)
    r("#ffd08a", 13, 19, 6, 1)
  } else {
    p(ink, [
      [12, 7],
      [16, 13],
      [23, 14],
      [18, 19],
      [19, 26],
      [12, 23],
      [5, 26],
      [6, 19],
      [1, 14],
      [8, 13],
    ])
    p("#ffa641", [
      [12, 9],
      [15, 14],
      [21, 15],
      [16, 18],
      [17, 24],
      [12, 21],
      [7, 24],
      [8, 18],
      [3, 15],
      [9, 14],
    ])
    p("#ffe668", [
      [12, 9],
      [15, 14],
      [21, 15],
      [12, 19],
      [7, 24],
      [8, 18],
      [3, 15],
      [9, 14],
    ])
    r(paper, 11, 13, 2, 2)
    r(ink, 9, 16, 1, 2)
    r(ink, 14, 16, 1, 2)
  }
  if (ribbon !== undefined) {
    const base = ribbon === 0 ? "#e54856" : "#259e9a"
    for (const x of [8, 16]) {
      e(ink, x, 6, 4, 3)
      e(base, x, 6, 3, 2)
      r(paper, x - 1, 5, 2)
    }
    e(ink, 12, 6, 2, 2)
    e("#ffba60", 12, 6, 1, 1)
  }
  if (pendant === 0) {
    e(ink, 12, 30, 4, 4)
    e("#ffbc42", 12, 30, 3, 3)
    r(paper, 11, 28, 2, 2)
    r(ink, 9, 31, 7)
    r(ink, 11, 31, 2, 2)
  } else if (pendant === 1) {
    p(ink, [
      [12, 24],
      [17, 30],
      [12, 36],
      [7, 30],
    ])
    p("#37abdd", [
      [12, 26],
      [16, 30],
      [12, 34],
      [9, 30],
    ])
    r("#b8fbff", 11, 28, 2, 3)
  }
}

export function WindowCharm({ shape, ribbon, pendant }: Charm) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.clearRect(0, 0, 24, 36)
    drawCharm(ctx, { shape, ribbon, pendant })
  }, [shape, ribbon, pendant])
  const label = [
    shape === 0 ? "Cá giấy" : "Sao giấy",
    ribbon === undefined ? null : ribbon === 0 ? "nơ đỏ" : "nơ xanh",
    pendant === undefined ? null : pendant === 0 ? "chuông nhỏ" : "hạt thủy tinh",
  ]
    .filter(Boolean)
    .join(", ")
  return (
    <canvas className="paper-charm" ref={ref} width={24} height={36} role="img" aria-label={label} />
  )
}
