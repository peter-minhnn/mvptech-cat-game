import * as T from "three"
import type { Sky } from "../room"
import { Art } from "./art"
import { plant } from "./room"
import { bay, passage } from "./walk"

const cream = "#fff0cb", oak = "#c67d50", dark = "#78413a", peach = "#db6668"
const sides = [-1, 1]
export function floorShadow(a: Art, parent: T.Object3D, x: number, z: number, w: number, d: number) {
  const mesh = a.shadow(parent, x, 0.046, z, w, d)
  mesh.rotation.x = -Math.PI / 2
  return mesh
}

// One draw per primitive across all static furniture. Exclude the cat, props
// and transparent shadows, which need independent transforms or hit testing.
function batchFurniture(a: Art, shell: T.Group) {
  const groups = new Map<T.BufferGeometry, T.Mesh<T.BufferGeometry,T.MeshLambertMaterial>[]>()
  shell.updateMatrixWorld()
  shell.traverse(m => {
    if (!(m instanceof T.Mesh) || !(m.material instanceof T.MeshLambertMaterial) || m.material.map) return
    if (!groups.has(m.geometry)) groups.set(m.geometry, [])
    groups.get(m.geometry)!.push(m)
  })
  for (const [geometry, parts] of groups) {
    if (parts.length < 3) continue
    const batch = a.batch(shell, geometry, parts.length)
    parts.forEach((part, i) => {
      batch.setMatrixAt(i, part.matrixWorld)
      batch.setColorAt(i, part.material.color)
      part.removeFromParent()
    })
  }
}

function windowSeat(a: Art, wall: T.Group, sky: Sky) {
  const night = sky.light === "night"
  const pane = a.group(wall, 0, 1.89, 0.08)
  a.box(pane, oak, 0, 0, 0, 2.54, 1.86, 0.1)
  a.box(pane, cream, 0, 0, 0.06, 2.43, 1.76, 0.07)
  a.box(pane, night ? "#343867" : sky.rain ? "#769ec3" : sky.light === "day" ? "#90d8ed" : "#ffae87",
    0, 0, 0.1, 2.27, 1.6, 0.04)
  a.oval(pane, "#fff4ab", -0.56, 0.37, 0.14, 0.21, 0.21, 0.035, 32)
  if (night) {
    for (let i = 0; i < 15; i++)
      a.oval(pane, cream, Math.sin(i * 8) * 1.05, Math.cos(i * 5) * 0.48 + 0.19, 0.14, 0.021, 0.021, 0.02)
  } else {
    for (const i of [-1, 0, 1])
      a.oval(pane, "#fffbf0", 0.55 + i * 0.19, 0.28, 0.14, 0.21, i ? 0.1 : 0.19, 0.03)
  }
  for (const side of sides) {
    a.oval(pane, night ? "#465881" : side > 0 ? "#87bb62" : "#639978",
      side * 0.52, -0.59, 0.16, 0.68, side > 0 ? 0.28 : 0.32, 0.05, 26)
    for (let i = 0; i < 3; i++)
      a.oval(pane, i % 2 ? "#df6061" : "#f58279", side * (1.12 + 0.11 * i), 0, 0.25, 0.16, 1.09, 0.14)
    a.pot(pane, "#ffc865", side * 1.22, -0.26, 0.26, 0.27, 0.27, 0.11).scale.z = 0.16
  }
  a.box(pane, cream, 0, 0, 0.223, 0.075, 1.73, 0.05)
  a.box(pane, cream, 0, -0.05, 0.223, 2.24, 0.072, 0.05)
  a.box(pane, cream, 0, -0.86, 0.21, 2.78, 0.12, 0.49)
  a.box(pane, dark, 0, 1, 0.23, 3.04, 0.07, 0.08)
}

export function cottage(a: Art, scene: T.Scene, sky: Sky) {
  const shell = a.group(scene)
  const box = a.box.bind(a, shell)
  const oval = a.oval.bind(a, shell)
  // Floor boards and staggered seams.
  box("#935b44", 0, -0.08, 1.2, 16, 0.12, 8.8)
  for (let j = 0; j < 23; j++) {
    const z = -2.9 + j * 0.38
    box(["#e4a166", "#ebb27e", "#eeb586", "#e6a570"][j % 4], 0, -0.04, z, 16, 0.08, 0.374)
    for (let i = 0; i < 6; i++)
      box("#bf8059", -7.8 + (j % 3) * 0.87 + 2.64 * i, 0, z, 0.012, 0.002, 0.37)
  }
  box("#ffefd8", 0, 3.48, 1.2, 16, 0.12, 8.8)
  for (const i of [-1, 0, 1]) {
    const x = bay * i
    const wall = a.group(shell, x, 0, -3)
    const paint = ["#a0d8c8", "#f5b6aa", "#c3b9e0"][i + 1]
    box(paint, x, 1.7, -3.08, bay, 3.5, 0.16)
    for (let j = -10; j <= 10; j++)
      a.box(wall, ["#96cebd", "#efa598", "#bbafda"][i + 1], j * 0.25, 1.7, 0, 0.116, 3.4, 0.01)
    for (const y of [0.1, 3.31]) a.box(wall, cream, 0, y, 0.04, bay, 0.18, 0.08)
    windowSeat(a, wall, sky)
    if (i) box(paint, x, 1.7, 3.42, bay, 3.5, 0.16)
    // Pendant and a braided oval rug.
    box(dark, x, 3.15, -0.15, 0.024, 0.57, 0.024)
    a.pot(shell, "#ffc461", x, 2.79, -0.15, 0.12, 0.36, 0.24)
    oval("#fff7c2", x, 2.67, -0.15, 0.14, 0.1, 0.14)
    const rugZ = i ? -0.99 : -0.32
    for (const [k, color] of [dark, cream, i ? "#629b96" : "#729bd0", cream, i ? "#73b6aa" : "#85aedd"].entries())
      oval(color, x, 0.006 + 0.006 * k, rugZ, 1.79 - k * 0.055, 0.012, 1.14 - k * 0.046, 56)
  }
  for (const s of sides) {
    const edge = s * bay / 2
    // Wainscoting along the hall, including the walls behind the player.
    box(cream, s * bay, 0.09, 3.31, bay, 0.18, 0.1)
    box(cream, s * 7.9, 0.09, 0.16, 0.12, 0.18, 6.36)
    box(cream, s * 1.88, 0.09, 3.31, 1.56, 0.18, 0.1)
    box(cream, s * 1.1, 0.09, 4.4, 0.1, 0.18, 2.05)
    box("#f2ccac", s * 8, 1.7, 0.15, 0.14, 3.5, 6.7)
    for (const [z, d] of [[-1.4, 3.2], [2.95, 0.9]]) {
      box("#f5baaa", edge, 1.7, z, 0.18, 3.5, d)
      box(cream, edge, 0.09, z, 0.24, 0.18, d)
    }
    box("#f5baaa", edge, 2.97, passage, 0.18, 0.96, 2.32)
    for (const z of [0.2, 2.5]) box(cream, edge, 1.27, z, 0.27, 2.55, 0.14)
    box(cream, edge, 2.52, passage, 0.27, 0.16, 2.54)
    box("#f4b3a0", s * 1.9, 1.7, 3.42, 1.53, 3.5, 0.16)
    box("#f5d1ac", s * 1.21, 1.7, 4.43, 0.14, 3.5, 2.1)
    box(cream, s * 1.14, 1.36, 3.38, 0.15, 2.72, 0.22)
    box(oak, s * 1.96, 1.95, -2.83, 1.01, 0.09, 0.32)
    for (let j = 0; j < 4; j++) {
      const h = 0.24 + (j % 3) * 0.08
      box(["#467baa", "#ed7a52", cream, "#60996f"][j], s * (1.89 + j * 0.117), 1.99 + h / 2, -2.81, 0.1, h, 0.2)
    }
    plant(a, shell, s * 1.66, 2, -2.81).scale.setScalar(0.019)
    // Small framed landscapes on both sides of the entrance.
    box(oak, s * 1.86, 1.57, 3.29, 0.84, 0.94, 0.09)
    box(cream, s * 1.86, 1.57, 3.23, 0.72, 0.82, 0.04)
    oval("#efa364", s * 1.86, 1.59, 3.18, 0.24, 0.22, 0.035)
    for (const side of sides) {
      oval("#673e3c", s * 1.86 + side * 0.09, 1.61, 3.13, 0.024, 0.04, 0.01)
      oval("#efa364", s * 1.86 + side * 0.15, 1.77, 3.18, 0.07, 0.12, 0.03).rotation.z = side * 0.45
    }
  }
  box(cream, 0, 3, 3.38, 2.4, 0.65, 0.2)
  box("#f2c69e", 0, 1.7, 5.5, 2.5, 3.5, 0.18)
  box("#844737", 0, 1.29, 5.38, 1.48, 2.58, 0.16)
  box("#a95d43", 0, 1.24, 5.27, 1.31, 2.48, 0.1)
  oval("#ffc05a", -0.47, 1.15, 5.16, 0.08, 0.08, 0.08)
  // Upholstered sofa, sideboard and potted plant.
  floorShadow(a, shell, 0, -2.19, 4.2, 2)
  for (const s of sides) {
    box(dark, s * 1.04, 0.18, -1.92, 0.12, 0.36, 0.13)
    oval(peach, s * 1.16, 0.54, -2.19, 0.201, 0.35, 0.56)
    oval("#ffa68a", s * 0.51, 0.49, -2.13, 0.59, 0.16, 0.52)
    oval(s < 0 ? "#ffe18e" : "#9cdac4", s * 0.79, 0.83, -2.25, 0.3, 0.29, 0.15, 24).rotation.z = s * 0.38
  }
  box(peach, 0, 0.35, -2.21, 2.3, 0.32, 0.89)
  box("#f87e74", 0, 0.82, -2.55, 2.32, 0.78, 0.27)
  box(oak, -1.99, 0.4, -2.35, 0.91, 0.8, 0.68)
  for (const y of [0.24, 0.58]) {
    box("#eca565", -1.99, y, -2, 0.82, 0.29, 0.07)
    oval(dark, -1.99, y, -1.93, 0.047, 0.046, 0.048)
  }
  plant(a, shell, -1.96, 0.8, -2.29).scale.setScalar(0.037)
  plant(a, shell, 1.91, 0, -2.23).scale.setScalar(0.065)
  // Kitchen cabinets, enamel fridge and stove.
  box("#59a599", -5.78, 0.5, -2.52, 4.06, 1, 0.89)
  box(cream, -5.78, 1, -2.52, 4.1, 0.1, 0.95)
  for (let j = 0; j < 5; j++) {
    const x = -7.38 + j * 0.8
    box("#96d5bd", x, 0.51, -2.064, 0.74, 0.82, 0.062)
    box(dark, x, 0.79, -2.02, 0.26, 0.045, 0.04)
  }
  for (const y of [0.66, 1.78]) {
    box("#fa8880", -3.33, y, -2.47, 0.98, y > 1 ? 0.9 : 1.3, 0.99)
    box(cream, -3.65, y, -1.94, 0.07, 0.41, 0.08)
  }
  a.pot(shell, peach, -5.62, 1.24, -2.36, 0.29, 0.25, 0.37)
  oval(cream, -5.62, 1.42, -2.36, 0.31, 0.068, 0.31)
  oval(dark, -5.62, 1.51, -2.36, 0.08, 0.06, 0.08)
  plant(a, shell, -4.25, 1.05, -2.55).scale.setScalar(0.032)
  // Bedroom and cat tree.
  floorShadow(a, shell, bay + 0.94, -1.1, 1.82, 1.31)
  floorShadow(a, shell, 4.7, -1.76, 3.4, 3.2)
  box(oak, 4.7, 0.23, -1.92, 2.05, 0.44, 1.93)
  box(oak, 4.7, 0.61, -2.84, 2.05, 1.21, 0.13)
  box(cream, 4.7, 0.51, -1.89, 2.04, 0.27, 1.89)
  box("#ab88c6", 4.7, 0.66, -1.56, 2.09, 0.18, 1.31)
  for (const x of [4.24,5.16]) oval("#fff6ee", x, 0.75, -2.46, 0.49, 0.17, 0.31)
  for (const y of [0.1, 1.1, 1.95]) a.pot(shell, "#d49465", 7.1, y, -2.4, 0.49, 0.49, 0.16)
  a.pot(shell, cream, 7.1, 1.03, -2.4, 0.125, 0.125, 1.85)
  batchFurniture(a, shell)
  // Furniture never moves. Bake the remaining transforms once after batching.
  shell.updateMatrixWorld(true)
  shell.traverse(node => {
    node.matrixAutoUpdate = false
    node.matrixWorldAutoUpdate = false
  })
}
