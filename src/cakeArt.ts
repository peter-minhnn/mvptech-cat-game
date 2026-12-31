import { ink, paper, pixels, type Point } from "./pixels"

type Surface = CanvasRenderingContext2D
export type Finish = "iron" | "raw" | "golden" | "burnt"
const crust = {
  iron: [ink, "#514361", "#867698", "#5f526c"],
  raw: ["#a56840", "#ebba74", "#fff3cd", "#efcc8d"],
  golden: ["#8f3e26", "#cf632f", "#ffbe4d", "#f59636"],
  burnt: ["#321e32", "#532937", "#814335", "#613133"],
}

// Draw the same silhouette on the ticket, in the pan and on the serving tray.
export function drawCake(ctx: Surface, shape: number, finish: Finish) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const [edge, shade, light, detail] = crust[finish]
  ctx.clearRect(0, 0, 48, 40)
  ctx.save()
  ctx.translate(24, 19)
  function layer(c: string, inset: number, y: number) {
    if (shape === 0) {
      const w = 21 - inset
      p(c, [
        [-w, y - 13 + inset],
        [-6, y],
        [-w, y + 13 - inset],
      ])
      p(c, [
        [-4, y - 9],
        [-2, y - 16 + inset],
        [8, y - 9],
        [7, y + 9],
        [-3, y + 16 - inset],
        [-5, y + 8],
      ])
      e(c, 5, y, 16 - inset, 12 - inset)
    } else if (shape === 1) {
      const a: Point[] = []
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5 - Math.PI / 2
        const radius = (i % 2 ? 11 : 19) - inset
        a.push([Math.round(Math.cos(angle) * radius), y + Math.round(Math.sin(angle) * radius)])
      }
      p(c, a)
    } else {
      for (const dir of [-1, 1]) e(c, dir * 8, y - 5, 10 - inset, 10 - inset)
      p(c, [
        [-18 + inset, y - 4],
        [18 - inset, y - 4],
        [0, y + 18 - inset],
      ])
    }
  }
  layer(edge, 0, 2)
  layer(shade, 1, 1)
  layer(light, 2, 0)
  if (shape === 0) {
    for (const x of [-3, 2]) {
      r(detail, x, -5, 2, 3)
      r(detail, x + 2, -2, 2, 5)
      r(detail, x, 3, 2, 3)
    }
    e(edge, 12, -2, 2, 2)
    r(detail, -16, -1, 4, 2)
  } else {
    for (const d of [-1, 1]) r(edge, 5 * d - 1, -3, 2, 4)
    r(edge, -2, 3, 5)
    r(edge, -3, 2)
    r(edge, 3, 2)
  }
  if (finish !== "burnt") r(paper, shape === 2 ? -10 : 1, shape === 2 ? -11 : -8, 4, 2)
  if (finish === "raw")
    for (const [x, y] of [
      [5, -6],
      [-5, 4],
      [4, 5],
    ])
      e(detail, x, y, 1, 1)
  ctx.restore()
}
