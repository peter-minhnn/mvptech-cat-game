import type { Coat } from "./coats"
import { ink, modelSprite, pixels } from "./pixels"
import { woolColors } from "./wool"

// Clear only dedicated toy canvases. Album art already has a painted background.
export function paintBall(canvas: HTMLCanvasElement, scale: number, coat?: Coat) {
  const ctx = canvas.getContext("2d")!
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, 25, 25)
  drawWool(ctx, coat)
}

export function drawWool(ctx: CanvasRenderingContext2D, coat?: Coat) {
  const sprite = modelSprite?.(coat ? "wool-" + coat : "ball")
  if (sprite) {
    ctx.drawImage(sprite, 0, 0, 25, 25)
    return
  }
  const [dark, light, mid] = coat ? woolColors[coat] : ["#634181", "#e9bffa", "#905ab1"]
  const { ellipse, rect } = pixels(ctx)
  ellipse(ink, 12, 12, 12, 12)
  ellipse(dark, 12, 12, 11, 11)
  ellipse(mid, 11, 11, 10, 9)
  for (let i = 0; i < 8; i++) {
    rect(light, i + 3, 14 - i, 3, 2)
    rect(coat ? light : "#b887da", i + 10, 19 - i, 3, 2)
    rect(coat ? dark : "#5f4485", i + 12, i + 4, 2, 2)
    rect(coat ? light : "#d69de9", i + 13, i + 3, 2, 2)
  }
  rect("#fff0fb", 5, 5, 4, 2)
  rect(light, 4, 7, 2, 2)
}
