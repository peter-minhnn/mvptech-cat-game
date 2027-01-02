import type * as T from "three"
import type { Art } from "./art"
import type { Cat } from "../game"
import { prop } from "./props"

const cream = "#fff1d3", teal = "#4daaac", pink = "#ea7771", dark = "#534562"

export function careProp(a: Art, m: T.Group, name: string) {
  if (name === "health") {
    a.tube(m, dark, [[0, 0, 0], [28, 1, 0], [41, -8, 0], [58, -22, 0], [79, -8, 0], [92, 30, 0]], 4)
    a.pot(m, teal, 0, 0, 0, 20, 21, 10).rotation.x = Math.PI / 2
    a.oval(m, cream, 0, 0, 5, 16, 16, 3)
    for (const turn of [0, Math.PI / 2]) a.box(m, pink, 0, 0, 8, 19, 6, 2).rotation.z = turn
  } else if (name === "treat") {
    a.box(m, teal, 39, 0, 0, 73, 10, 7)
    a.oval(m, cream, 0, 0, 0, 23, 15, 8)
    a.oval(m, "#c6654c", -2, 4, 6, 18, 12, 9)
    for (const x of [-9, 1, 10]) a.oval(m, "#ed9c70", x, 7, 14, 3, 2, 1)
  } else if (name === "sleep") {
    a.box(m, teal, 0, 0, 0, 33, 58, 12)
    a.oval(m, cream, 0, 12, 7, 10, 10, 3)
    a.oval(m, pink, 0, 12, 10, 6, 6, 2)
  } else if (name === "pillow" || name === "blanket") {
    const pillow = name === "pillow"
    a.oval(m, pillow ? cream : teal, 0, 0, 0, 55, 26, 24)
    for (const s of [-1, 1]) {
      if (pillow) a.oval(m, pink, s * 38, 0, 0, 17, 23, 21)
      else a.oval(m, cream, s * 29, 0, 0, 5, 23, 21)
    }
  } else if (name === "bag") {
    a.oval(m, teal, 0, -3, 0, 27, 26, 21)
    for (const s of [-1, 1]) a.oval(m, teal, 9 * s, 24, 0, 9, 14, 8).rotation.z = -s * 0.65
    a.box(m, cream, 0, 17, 0, 22, 5, 15)
  } else return false
  return true
}

export function floorTool(c: Cat) {
  const f = c.floor
  if (f?.step === "fresh" && f.kind === "poop") return "litter"
  return f?.step === "bag" ? "bag" : "towel"
}

// The ray, the walking guide and the drawing share these exact world positions.
export function careScene(a: Art, parent: T.Group) {
  const marks = Array.from({ length: 3 }, () => a.group(parent))
  const spill = a.group(parent)
  const models = new Map<string, T.Group>()
  const bedding = a.group(parent, 0, 0.051, -0.4)
  function show(root: T.Group, name?: string) {
    for (const child of root.children) child.visible = false
    if (!name) return
    let m = models.get(name)
    if (!m) {
      m = a.group(root)
      if (root === bedding) {
        careProp(a, m, name)
        m.scale.set(0.011, 0.0013, 0.014)
      } else {
        prop(a, m, name)
        const mesh = m.children[0]
        mesh.position.set(0, 0, 0)
        m.scale.setScalar(0.006)
        if (name === "floor-poop") mesh.position.y = 25
        else m.rotation.x = -Math.PI / 2
      }
      models.set(name, m)
    }
    m.visible = true
  }
  function sync(c: Cat, day: number) {
    const f = c.floor
    const linen = c.rest === "ready" ? undefined : c.rest || c.nap
    show(bedding, linen)
    const drawer = f?.spot === "drawer"
    const x = drawer ? -1.66 : -0.58, z = drawer ? -1.32 : 0.29
    spill.position.set(x, drawer ? 0.008 : 0.05, z)
    spill.visible = !!f && f.step !== "done"
    if (spill.visible) show(spill, "floor-" + (f!.step === "fresh" ? f!.kind : "damp"))
    for (let i = 0; i < marks.length; i++) {
      const m = marks[i]
      m.visible = f?.step === "done" && f.day === day && !!f.prints?.includes(i)
      if (!m.visible) continue
      if (!m.children.length) {
        a.oval(m, "#9c5741", 0, 0, 0, 0.067, 0.006, 0.05)
        for (const s of [-1, 0, 1])
          a.oval(m, "#9c5741", s * 0.05, 0, s ? -0.066 : -0.085, 0.021, 0.006, 0.025)
      }
      m.position.set(x + i * 0.27, drawer ? 0.009 : 0.055, z + (drawer ? (i % 2) * 0.09 : (i % 2) * 0.1))
      m.rotation.y = i === 1 ? -0.7 : -0.35
    }
  }
  return { marks, spill, sync }
}
