import { useLayoutEffect, useRef } from "react"
import { ink, paper, pixels } from "./pixels"
import "./floorSpot.css"

type Mark = "tray" | "pee" | "poop" | "damp" | "shine"
export function FloorMark({ mark }: { mark: Mark }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    const { ellipse: e, rect: r } = pixels(ctx)
    ctx.clearRect(0, 0, 40, 24)
    if (mark === "shine") {
      for (const [x, y, n] of [
        [8, 14, 3],
        [20, 8, 5],
        [30, 16, 4],
      ]) {
        r("#fffbea", x - n, y, n * 2 + 1, 1)
        r("#fffbea", x, y - n, 1, n * 2 + 1)
        r("#fffbea", x - 1, y - 1, 3, 3)
        r("#ffdf65", x, y)
      }
      return
    }
    if (mark === "tray") {
      r(ink, 4, 3, 32, 19)
      r(ink, 1, 7, 38, 8)
      r("#42688c", 5, 5, 30, 15)
      r("#f7d6a5", 5, 9, 30, 5)
      for (const x of [7, 11, 18, 24, 28, 31]) r("#c38058", x, 9 + (x % 3), 2, 1)
      r("#91e1d2", 3, 12, 34, 2)
      r("#549d9a", 5, 14, 30, 6)
      r("#376485", 5, 18, 30, 2)
      r(paper, 17, 14, 6, 2)
      return
    }
    if (mark === "poop") {
      e("#673c4070", 20, 19, 14, 3)
      for (const [x, y, w] of [
        [20, 15, 11],
        [21, 10, 8],
        [19, 6, 5],
      ]) {
        e("#63383b", x, y, w, 4)
        e("#a25c40", x, y - 1, w - 1, 3)
        r("#e5a465", x - w + 3, y - 2, 3)
      }
      return
    }
    const damp = mark === "damp"
    for (const [x, y, w, h] of [
      [16, 14, 12, 6],
      [26, 12, 10, 5],
      [34, 19, 3, 1],
      [7, 6, 3, 1],
    ]) {
      e(damp ? "#90503855" : "#b47538", x, y, w, h)
      e(damp ? "#ffc47780" : "#f5c860", x, y - 1, w - 1, h - 1)
    }
    r(paper, 8, 12, 5, 1)
    r(paper, 14, 11, 2)
    r(paper, 26, 9, 4)
  }, [mark])
  return <canvas ref={ref} aria-hidden width={40} height={24} />
}
