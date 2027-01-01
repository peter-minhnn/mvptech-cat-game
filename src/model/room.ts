import { TorusGeometry, type Object3D } from "three"
import { furniture } from "../furniture"
import type { Sky } from "../room"
import { Art } from "./art"

const sides = [-1, 1]
const cream = "#fff1d0",
  wood = "#b9683d",
  edge = "#864731"
export function plant(a: Art, parent: Object3D, x: number, y: number, z: number) {
  const p = a.group(parent, x, y, z)
  a.pot(p, "#6599cd", 0, 4, 0, 6, 4, 8)
  a.pot(p, "#8eb9de", 0, 8, 0, 6.6, 6.6, 2)
  for (let i = -2; i <= 2; i++) {
    const leaf = a.oval(
      p,
      i % 2 ? "#69933c" : "#87b53b",
      i * 3,
      16 - Math.abs(i) * 1.55,
      0,
      3.4,
      7,
      3.6,
    )
    leaf.rotation.z = -i * 0.47
  }
}

export function dresser(a: Art, chest: Object3D, compact = false) {
  chest.rotation.set(0.095, 0.2, 0)
  a.shadow(chest, 0, 0, -22, 72, 12)
  for (const x of [-20, 20]) a.pot(chest, wood, x, 0, -4, 2.6, 2, 7)
  a.box(chest, edge, 0, 17, -13, 50, 32, 16)
  for (const y of [9, 23]) {
    a.box(chest, "#d58952", 0, y, -4, 47, 13, 5)
    a.box(chest, "#ffbd77", 0, y + 5.9, -1, 46, 0.85, 1)
    a.oval(chest, edge, 0, y - 0.6, -1, 2.8, 2.6, 1)
    a.oval(chest, "#ffb667", 0, y, 0, 2.6, 2.4, 2.7)
  }
  a.box(chest, "#ffba70", 0, 33, -4, 54, 4, 8)
  if (!compact) plant(a, chest, -12, 35, 1)
}

export function room(a: Art, parent: Object3D, w: number, weather: Sky, bell?: string) {
  const { win, windowY, drawer, scale, basket, shelf, frameX, frameY, compact } = furniture(w)
  const night = weather.light === "night"
  const glass = a.group(parent, win + 24, -windowY - 27, -25)
  if (night) {
    a.oval(glass, cream, 11, 16, 0, 5, 5, 1)
    for (let i = 0; i < 11; i++)
      a.oval(glass, cream, i * 4 - 20, 7 + Math.sin(i * 4) * 12, 0, 0.46, 0.46, 0.42, 8)
  } else {
    const cloud = weather.rain ? "#9dadc7" : "#fffafb"
    for (const s of sides) {
      const x = s * 12,
        y = 10 - s * 7
      a.oval(glass, cloud, x, y, 0, 8, 2.5, 2)
      a.oval(glass, cloud, x - 2, y + 1.5, 0, 3.5, 3.6, 3)
      a.oval(glass, cloud, x + 2, y + 1, 0, 3.3, 2.7, 2)
    }
  }
  for (const x of [-10, 10]) a.oval(glass, x < 0 ? "#a8cd63" : "#73ae65", x, -21, 0, 13, 8, 1.1)
  for (const s of [-1, 1]) {
    a.box(glass, cream, s * 23, 0, 2, 3, 57, 5)
    a.box(glass, cream, 0, s * 27, 2, 48, 3.5, 5)
  }
  a.box(glass, cream, 0, 0, 2, 2.6, 54, 4)
  a.box(glass, cream, 0, 1, 2, 47, 2.4, 5)
  a.box(glass, "#ffe0ac", 0, -29, 4, 53, 4, 8)
  plant(a, glass, -9, -28, 9)
  if (bell?.length === 3) {
    a.box(glass, "#9b453e", 14, 20, 5, 0.8, 12, 1)
    a.pot(glass, "#ffc94d", 14, 12, 6, 2, 4, 5)
    a.oval(glass, "#c54947", 14, 9, 6, 1.25, 1.25, 1.25)
    if (bell[2] === "1") {
      for (const s of sides)
        a.oval(glass, "#d85462", 14 + 2 * s, 15, 7, 2.45, 1.6, 1).rotation.z = s * 0.45
    } else {
      a.box(glass, "#9b453e", 8, 21, 5, 0.8, 10, 1)
      a.pot(glass, "#f69a44", 8, 14, 5, 1.6, 3, 4)
      a.oval(glass, "#c54947", 8, 11.5, 6, 1, 1, 1)
    }
  }
  const chest = a.group(parent, drawer + 25 * scale, -173, 0)
  chest.scale.setScalar(scale * 1.08)
  dresser(a, chest, compact)
  const shelfTop = 120
  a.box(parent, wood, shelf + 19, -shelfTop, -21, 46, 4, 6)
  a.box(parent, "#f6ac68", shelf + 19, -shelfTop + 1, -18, 46, 1.8, 4)
  for (const x of [-16, 16])
    a.box(parent, wood, shelf + 19 + x, -shelfTop - 3, -23, 4, 9, 3).rotation.z = x * 0.014
  for (let i = 0; i < 4; i++) {
    const h = [17, 13, 16, 14][i]
    a.box(
      parent,
      ["#749fcf", "#ffe09b", "#e77563", "#af83ad"][i],
      shelf + 2 + 5 * i,
      -shelfTop + h / 2 + 1,
      -16,
      4.8,
      h,
      6,
    ).rotation.z = i === 0 ? 0.12 : 0
    for (const dy of [4, 6])
      a.box(parent, cream, shelf + 2 + 5 * i, -shelfTop + dy, -12, 4.6, 0.6, 1)
  }
  plant(a, parent, shelf + 32, -shelfTop + 1, -10)
  const fw = compact ? 12 : 17
  const photo = a.group(parent, frameX + fw, -frameY - 11, -14)
  photo.rotation.z = -0.065
  const fw2 = compact ? 9 : fw
  a.box(photo, wood, 0, 0, -3, fw2 * 2, 20, 3)
  a.box(photo, cream, 0, 0, -1, fw2 * 2 - 2, 18, 1)
  a.box(photo, "#8ed7df", 0, 0, 0, fw2 * 2 - 4, 16, 1)
  a.oval(photo, cream, 4, 4, 1, 2.4, 2.4, 1)
  a.oval(photo, "#66975a", 0, -4, 1, fw2 - 2, 4, 1)
  const bed = a.group(parent, basket, -168, 0)
  bed.scale.setScalar(scale)
  a.shadow(bed, 1, -5, -23, 69, 14)
  bed.rotation.x = 0.32
  a.pot(bed, "#af5d32", 0, 2, 0, 26, 21, 17).scale.z = 15
  for (let i = 0; i < 36; i++) {
    const angle = (Math.PI * 2 * i) / 36
    const x = Math.sin(angle),
      z = Math.cos(angle)
    a.oval(bed, i % 2 ? "#cb7a3f" : "#ed9955", x * 23, 2, z * 13, 2.35, 8.7, 1.8).rotation.z =
      -x * 0.2
  }
  for (const y of [-4, 1, 6, 10]) {
    const r = 23 + y * 0.28
    a.oval(bed, "#e89b54", 0, y, 0, r + 1.4, 1.8, 15 + y * 0.12, 36)
  }
  a.oval(bed, "#a85534", 0, 10.7, 0, 24, 2, 14.5, 32)
  for (const x of [-9, 9]) a.oval(bed, "#ff9380", x, 11, 0, 13, 4.1, 12.5, 26)
}

export function mat(a: Art, parent: Object3D, x: number, y: number, size: number) {
  const rug = a.group(parent, x, y, 0)
  rug.scale.setScalar(size / 100)
  a.shadow(rug, 0, 3, -7, 137, 34)
  for (const [r, z, c] of [
    [55, 0, "#445e92"],
    [54, 1, "#81a5df"],
    [49, 2, cream],
    [47, 3, "#7397cf"],
  ] as const)
    a.oval(rug, c, 0, 7 + z * 0.8, z * 2, r, r * 0.29, 1, 40)
}

export function dish(a: Art, parent: Object3D, water: boolean, fed: boolean, amount = 1) {
  const bowl = a.group(parent)
  a.shadow(bowl, 0, 1, -18, 36, 7)
  const cup = a.group(bowl, 0, 6, 0)
  cup.rotation.x = 0.34
  a.pot(cup, water ? "#3986ca" : "#db473b", 0, 0, 0, 9, 12, 9)
  a.pot(cup, water ? "#9fdafa" : "#ff7663", 0, 4.4, 0, 9.4, 9.6, 1.2)
  a.pot(cup, water ? "#28558c" : "#842f26", 0, 5, 0, 8, 8, 0.3)
  if (water && amount > 0) {
    const radius = 5.2 + 2.8 * amount
    a.pot(cup, "#72cef5", 0, 5.2, 0, radius, radius, 0.25)
    a.oval(cup, "#defaff", -radius * 0.45, 5.36, 1, 1.4, 0.08, 0.55)
  }
  for (const s of [-1, 1])
    a.oval(cup, cream, s * 0.94, 1, 10.6, 1.4, 2.5, 0.55).rotation.z = -s * 0.61
  if (fed && !water)
    for (let i = 0; i < Math.round(17 * amount); i++)
      a.oval(
        cup,
        i % 2 ? wood : edge,
        Math.sin(i * 2.4) * Math.sqrt(i) * 1.46,
        6 - i * 0.05,
        Math.cos(i * 2.4) * Math.sqrt(i) * 1.46,
        1.65,
        1.42,
        1.65,
        10,
      )
  return bowl
}

export function yarn(a: Art, parent: Object3D) {
  const ball = a.group(parent)
  a.oval(ball, "#864497", 0, 0, 0, 0.98, 0.98, 0.98, 24)
  // All fifteen strands are circles. Share one closed loop and vary the
  // radius and height of each winding instead of tessellating fifteen paths.
  const loop = a.shape("yarn-loop", () => new TorusGeometry(1, 0.082, 7, 28))
  for (let i = 0; i < 3; i++) {
    const group = a.group(ball)
    group.rotation.set(i * 0.9, i * 0.6, 0.8 + i * 1.65)
    const color = ["#a666be", "#c379da", "#b567cc"][i]
    for (let j = -2; j <= 2; j++) {
      const y = j * 0.156
      const r = Math.sqrt(1 - y * y) + i * 0.028
      a.solid(group, loop, color, 0, y, 0, r, r, 1).rotation.x = Math.PI / 2
    }
  }
  return ball
}
