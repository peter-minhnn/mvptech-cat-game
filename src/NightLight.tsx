import { useLayoutEffect, useRef } from "react"
import { ink, paper, pixels, modelSprite } from "./pixels"

export default function NightLight({ fish, star }: { fish: boolean; star?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const scale = modelSprite ? 3 : 1
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    drawLamp(ctx, fish, star)
  }, [fish, star, scale])
  return <canvas className="night-light" aria-hidden ref={ref} width={40 * scale} height={48 * scale} />
}

export function drawLamp(ctx: CanvasRenderingContext2D, fish: boolean, star?: boolean) {
  const lamp = modelSprite?.(fish ? "fishspotred" : "moon")
  if (lamp) {
    ctx.clearRect(0, 0, 40, 48)
    ctx.fillStyle = "#974e36"
    ctx.fillRect(18.5, 26, 3, 16)
    ctx.beginPath()
    ctx.ellipse(20, 42, 14, 3, 0, 0, 2 * Math.PI)
    ctx.fill()
    ctx.fillStyle = "#ffbe70"
    ctx.beginPath()
    ctx.ellipse(20, 40, 13, 2, 0, 0, 2 * Math.PI)
    ctx.fill()
    ctx.drawImage(lamp, 1, 4, 38, 38)
    const charm = star && modelSprite?.("star")
    if (charm) ctx.drawImage(charm, 24, 0, 16, 16)
    return
  }
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  ctx.clearRect(0, 0, 40, 48)
  const red = "#c9463b",
    gold = "#ffcb58"
  e("#593148", 20, 43, 15, 3)
  r(ink, 8, 39, 24, 5)
  r("#cd764d", 10, 40, 20, 2)
  r(ink, 19, 28, 3, 12)
  if (fish) {
    p(ink, [
      [23, 18],
      [38, 11],
      [35, 24],
      [38, 36],
      [24, 27],
    ])
    p(red, [
      [24, 21],
      [35, 15],
      [33, 24],
      [35, 32],
      [24, 26],
    ])
    e(ink, 16, 24, 14, 11)
    e(gold, 16, 24, 12, 9)
    e(red, 20, 20, 7, 5)
    e(ink, 10, 23, 2, 2)
    r(paper, 10, 22)
    p(red, [
      [13, 27],
      [22, 25],
      [20, 31],
    ])
  } else {
    e(ink, 20, 21, 15, 15)
    e(gold, 20, 21, 13, 13)
    ctx.globalCompositeOperation = "destination-out"
    e(ink, 26, 16, 11, 11)
    ctx.globalCompositeOperation = "source-over"
    r("#bf6642", 10, 22, 3, 1)
    r(paper, 10, 15, 2, 3)
  }
  if (star) {
    r(ink, 30, 9, 1, 7)
    p(ink, [
      [30, 0],
      [33, 5],
      [39, 6],
      [35, 10],
      [36, 16],
      [30, 13],
      [24, 16],
      [25, 10],
      [21, 6],
      [27, 5],
    ])
    p(gold, [
      [30, 3],
      [32, 7],
      [35, 7],
      [33, 10],
      [34, 13],
      [30, 11],
      [26, 13],
      [27, 10],
      [25, 7],
      [28, 7],
    ])
    r(paper, 29, 7, 2, 2)
  }
}
