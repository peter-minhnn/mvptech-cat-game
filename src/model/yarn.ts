import { Color, Object3D, TorusGeometry } from "three"
import type { Art } from "./art"
import type { Coat } from "../coats"
import { woolColors } from "../wool.ts"

const strands = ["#a666be", "#c379da", "#b567cc"]

export function yarn(a: Art, parent: Object3D, coat?: Coat) {
  const ball = a.group(parent)
  const core = a.oval(ball, "#864497", 0, 0, 0, 0.98, 0.98, 0.98, 24)
  // Wind the strands once in ball space. Rolling only changes the parent.
  const loop = a.shape("yarn-loop", () => new TorusGeometry(1, 0.082, 7, 28))
  const winding = a.batch(ball, loop, strands.length * 5)
  const axis = new Object3D()
  const ring = new Object3D()
  ring.rotation.x = Math.PI / 2
  let index = 0
  for (let i = 0; i < strands.length; i++) {
    axis.rotation.set(i * 0.9, i * 0.6, 0.8 + i * 1.65)
    axis.updateMatrix()
    for (let j = -2; j <= 2; j++) {
      const y = j * 0.156
      const r = Math.sqrt(1 - y * y) + i * 0.028
      ring.position.y = y
      ring.scale.set(r, r, 1)
      ring.updateMatrix()
      winding.setMatrixAt(index++, ring.matrix.premultiply(axis.matrix))
    }
  }
  function dye(match?: Coat) {
    const colors = match ? woolColors[match] : strands
    core.material = a.pigment(match ? colors[0] : "#864497")
    for (const [i, shade] of colors.entries()) {
      const color = new Color(shade)
      for (let j = 0; j < 5; j++) winding.setColorAt(i * 5 + j, color)
    }
    winding.instanceColor!.needsUpdate = true
  }
  dye(coat)
  return Object.assign(ball, { dye })
}
