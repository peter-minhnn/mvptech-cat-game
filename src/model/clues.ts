import { SphereGeometry, type Object3D } from "three"
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js"
import type { Art } from "./art"
import { bakedSprite } from "./portraits"
import { prop } from "./props"
import { dreamStar } from "./extras"

export const keepsake = (name: string) =>
  bakedSprite(name, (art, scene, id) => {
    if (!clue(art, art.group(scene, 56, 56, 0), id)) prop(art, scene, id)
  })

const cream = "#fff3d2"
const sides = [-1, 1]
export function clue(a: Art, tool: Object3D, name: string) {
  function rounded(
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
    r: number,
  ) {
    const shape = a.shape([w, h, d, r].join("/"), () => new RoundedBoxGeometry(w, h, d, 2, r))
    return a.solid(tool, shape, color, x, y, z, 1, 1, 1)
  }
  switch (name) {
    case "dresser": {
      tool.rotation.x = 0.095
      for (const s of sides) a.pot(tool, "#864631", s * 38, -37, 0, 5, 3, 8)
      rounded("#a95939", 0, 0, 0, 92, 72, 24, 4)
      rounded("#80402e", 0, 0, 12, 86, 68, 3, 1.5)
      rounded("#cf7545", 0, 36, 0, 99, 6, 29, 2.4)
      rounded("#ffbc76", 0, 38, 0, 100, 4, 30, 1.8)
      for (const y of [-22, 0, 22]) {
        rounded("#b8613e", 0, y, 14, 84, 21, 5, 2)
        rounded("#ed995b", 0, y + 1, 16, 83, 19, 5, 2.2)
        rounded("#ffc681", 0, y + 9, 18, 79, 1, 1, 0.45)
        for (const x of [-34, 34]) {
          a.oval(tool, "#af593a", x, y, 19, 3.7, 3.7, 2)
          a.oval(tool, "#fbb65a", x, y + 0.7, 21, 2.85, 2.85, 3)
          a.oval(tool, cream, x - 0.8, y + 1.8, 23.5, 0.7, 0.7, 0.5)
        }
      }
      return true
    }
    case "snack": {
      tool.rotation.z = -0.13
      rounded("#2b8186", 0, 0, 0, 73, 88, 18, 8)
      for (const y of [-43, 43]) rounded("#174763", 0, y, 0, 80, 11, 16, 3)
      a.oval(tool, "#ffeaad", 0, 0, 10, 30, 30, 2)
      a.oval(tool, "#ec693e", 5, 0, 14, 16, 11, 5)
      for (const s of sides) a.oval(tool, "#f17a45", -14, s * 4, 14, 5, 8, 3).rotation.z = s * 0.54
      a.oval(tool, "#4e2533", 12, 2, 19, 2.4, 2.4, 1)
      return true
    }
    case "sock": {
      tool.rotation.z = -0.28
      rounded("#e85357", 9, 0, 0, 42, 84, 22, 10)
      rounded("#e85357", -7, -25, 1, 73, 37, 23, 10)
      rounded(cream, 8, 38, 1, 51, 17, 23, 7)
      for (const y of [12, 24]) rounded("#ffdc93", 9, y, 4, 42, 5, 16, 2)
      a.oval(tool, cream, -34, -25, 3, 14, 18, 12)
      return true
    }
    case "dream": {
      return dreamStar(a, tool)
    }
    case "rain": {
      const drop = a.shape("drop", () => {
        const g = new SphereGeometry(1, 30, 24)
        const p = g.attributes.position
        for (let i = 0; i < p.count; i++) {
          const y = p.getY(i),
            k = 1 - 0.56 * y
          p.setXYZ(i, p.getX(i) * k, y, p.getZ(i) * k)
        }
        g.computeVertexNormals()
        return g
      })
      a.solid(tool, drop, "#38b4ef", 0, 0, 0, 34, 50, 28)
      a.oval(tool, "#dcffff", -15, 5, 25, 6, 11, 4).rotation.z = -0.34
      a.oval(tool, "#ffffff", -8, 19, 22, 3, 3, 3)
      return true
    }
    case "visitor":
    case "scratch":
    case "leaf": {
      const tone = name === "leaf" ? "#894835" : "#ff8191"
      for (const s of sides) {
        a.oval(tool, tone, s * 10, -22, 0, 22, 19, 11)
        a.oval(tool, tone, s * 15, 29, 0, 12, 16, 10).rotation.z = -s * 0.19
        a.oval(tool, tone, s * 39, 9, 0, 10, 14, 9).rotation.z = -s * 0.46
      }
      a.oval(tool, tone, 0, -13, 3, 19, 19, 9)
      return true
    }
    case "butterfly": {
      for (const s of sides) {
        a.oval(tool, "#96518a", s * 26, 17, 0, 21, 31, 7).rotation.z = -s * 0.57
        a.oval(tool, "#f68bad", s * 26, 17, 5, 17, 25, 6).rotation.z = -s * 0.57
        a.oval(tool, cream, s * 32, 25, 11, 5, 6, 2)
        a.oval(tool, "#de6b91", s * 21, -18, 0, 18, 20, 7)
        a.oval(tool, "#ffb859", s * 20, -18, 6, 10, 12, 3)
        a.tube(
          tool,
          "#61376b",
          [
            [0, 13, 5],
            [s * 5, 26, 4],
            [s * 12, 35, 3],
          ],
          1.5,
        )
      }
      a.oval(tool, "#643055", 0, 0, 9, 7, 24, 8)
      return true
    }
    default:
      return false
  }
}
