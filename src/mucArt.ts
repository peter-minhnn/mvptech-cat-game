import { kitten } from "./picture"
import { ink, pixels, type Pose } from "./pixels"

// Mực wears the same red bow in the games and on the postcard.
export function drawMuc(ctx: CanvasRenderingContext2D, x: number, y: number, pose: Pose, size: number) {
  kitten(ctx, "calico", pose, x - Math.round((size * 49) / 112), y, size, -2)
  const { rect: r, ellipse: e } = pixels(ctx)
  const b = y + Math.round(size * (pose === "sleeping" ? 0.47 : 0.6))
  if (pose === "sleeping") x += 11
  for (const dx of [-5, 5]) {
    e(ink, x + dx, b, 5, 4)
    e("#e55556", x + dx, b, 4, 3)
    r("#ffb4a0", x + dx - 1, b - 2, 2)
  }
  e(ink, x, b, 3, 3)
  e("#ffda65", x, b, 2, 2)
}
