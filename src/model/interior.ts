import type { Object3D } from "three"
import type { Art } from "./art"
import { dresser, plant } from "./room"
import { yarn } from "./yarn"
import type { View } from "../houseArt"

const cream = "#fff1cf",
  wood = "#ac5c3b",
  honey = "#ed995b",
  coral = "#df625c"
const sides = [-1, 1]
const foliage = ["#fa9a9c", "#8cbe56", "#ec9042", "#d6e5ed"]

// Same 240 x 144 stage and drop coordinates as the pixel scenes.
export function interior(
  a: Art,
  set: Object3D,
  view: View | "practice" | "pawprint" | "byDrawer" | "byRug",
  season: number,
  night: boolean,
  wall: number,
  customPost: boolean,
) {
  const sky = night ? "#484878" : "#89d4eb"
  const leaves = foliage[season]
  const balcony = view === "balcony"
  const training = view === "practice" || view === "pawprint"
  const cleanup = view === "byDrawer" || view === "byRug"
  const lavender = view === "bed" || (training && night)
  const yard =
    balcony ||
    view === "garden" ||
    view === "hill" ||
    view === "meadow" ||
    view === "river" ||
    view === "party"
  const tiles = view === "bath" || view === "kitchen"
  const floor = yard && !balcony
  const color = yard
    ? sky
    : lavender
      ? "#998fc5"
      : view === "bath"
        ? "#acdcea"
        : view === "kitchen"
          ? "#b0dcbd"
          : ["#ffa398", "#83c8b6", "#abbdea", "#f3bf71"][wall]
  a.box(set, color, 120, 72, -90, 244, 150, 1)
  if (yard) {
    a.oval(set, cream, 158, 116, -80, 11, 11, 2)
    for (const x of [21, 96, 186, 235]) a.oval(set, "#8abc76", x, 50, -77, 65, 22 + (x % 17), 5)
    for (const x of [27, 206]) {
      a.pot(set, wood, x, 66, -60, 3, 6, 60)
      for (const d of [-1, 1, 0])
        a.oval(set, leaves, x + d * 17, 104 - 14 * Math.abs(d), -54, 21, 23, 19)
      for (const d of sides) a.oval(set, "#ffe3b5", x + 14 * d, 98 + d * 8, -33, 3, 3, 2)
    }
    if (balcony || view === "garden") {
      for (let x = 4; x < 242; x += 13) a.pot(set, cream, x, 52, -19, 4, 4, 28)
      for (const y of [46, 60]) a.box(set, cream, 120, y, -14, 242, 4, 3)
    }
    if (view === "river") {
      a.box(set, "#66bddc", 120, 48, -9, 256, 29, 2).rotation.z = -0.09
      for (let i = 0; i < 20; i++)
        a.oval(set, "#abe7f2", i * 13, 57 - i + ((i * 11) % 15) - 7, 0, 5, 0.75, 1)
    }
    if (view === "party") {
      a.tube(
        set,
        wood,
        [
          [0, 142, 0],
          [120, 126, 0],
          [240, 142, 0],
        ],
        0.65,
        18,
      )
      for (let i = -3; i <= 3; i++)
        a.oval(
          set,
          [coral, cream, honey, leaves][(i + 3) % 4],
          120 + i * 34,
          120 + i * i * 1.3,
          2,
          5,
          7,
          4,
        )
    }
    if (night)
      for (let i = 0; i < 19; i++)
        a.oval(set, cream, (i * 53) % 240, 90 + ((i * 23) % 51), -84, 0.85, 0.85, 0.8)
    else
      for (const x of [77, 185]) {
        a.oval(set, cream, x, 118, -79, 16, 4, 3)
        a.oval(set, cream, x - 3, 121, -78, 6, 6, 5)
      }
  } else {
    for (let x = 4; x < 246; x += 16) {
      a.box(
        set,
        tiles ? "#e2f7ee" : lavender ? "#a89ed1" : ["#ffb3a7", "#96d5c4", "#bdcce5", "#f7ce86"][wall],
        x,
        94,
        -88,
        tiles ? 0.6 : 7,
        104,
        1,
      )
    }
    if (tiles) for (let y = 48; y < 150; y += 16) a.box(set, cream, 120, y, -87, 244, 0.6, 1)
    if (cleanup) {
      // The cat sits on the back edge. Keep the front half clear for the tools.
      a.box(set, cream, 120, 82, -78, 242, 6, 6)
      a.box(set, "#ffbf85", 120, 39, -79, 242, 80, 2)
      for (let i = 1; i < 5; i++)
        a.box(set, "#e49963", 120, i * 16, -76, 241, 0.6, 1)
      for (let i = 0; i < 5; i++)
        for (let x = 18 + (i % 2) * 40; x < 240; x += 80)
          a.box(set, "#e49963", x, 8 + i * 16, -76, 0.5, 16, 1)
      if (view === "byDrawer") {
        const chest = a.group(set, 35, 68, 0)
        chest.scale.setScalar(1.23)
        dresser(a, chest)
      } else {
        const pot = a.group(set, 22, 72, 0)
        pot.scale.setScalar(2)
        a.shadow(set, 22, 72, -22, 44, 7)
        plant(a, pot, 0, 0, 0)
      }
      a.shadow(set, 178, 63, -36, 136, 34)
      a.oval(set, "#475991", 178, 66, -30, 59, 15, 2, 48)
      a.oval(set, cream, 178, 68, -25, 55, 13, 2, 48)
      a.oval(set, "#769ed5", 178, 68, -20, 52, 11, 2, 48)
      return
    }
    const glass = a.group(set, 43, 104, -58)
    a.box(glass, sky, 0, 0, 0, 56, 52, 1)
    a.oval(glass, cream, 12, 10, 2, 8, 8, 1)
    a.oval(glass, leaves, -12, -18, 4, 14, 10, 3)
    a.oval(glass, "#70a261", 11, -19, 7, 15, 9, 3)
    for (const i of [-1, 0, 1]) {
      a.box(glass, cream, i * 28, 0, 12, 3, 54, 3)
      a.box(glass, cream, 0, i * 26, 12, 59, 3, 3)
    }
    a.box(glass, honey, 0, -29, 13, 67, 5, 8)
    a.box(glass, cream, 0, -27, 16, 68, 2, 5)
    if (training) {
      if (night) a.oval(glass, sky, 9, 13, 3, 7, 7, 1)
      for (const s of sides) {
        for (const x of [-3, 3]) {
          const fabric = x < 0 ? "#4276b6" : "#608bc9"
          a.oval(glass, fabric, s * 24 + x, 12, 21, 6, 20, 4).rotation.z = -s * 0.19
          a.oval(glass, fabric, s * 24 + x, -15, 21, 5, 13, 4).rotation.z = s * 0.15
        }
        a.oval(glass, "#ffbd57", s * 26, -5, 25, 9, 2, 3)
      }
      if (view === "pawprint") {
        a.oval(glass, "#ea797d", 10, -15, 15, 5, 4, 1)
        for (const i of [-1, 0, 1]) a.oval(glass, "#ffaaa6", 10 + 4 * i, -8 - Math.abs(i), 15, 1.6, 2, 1)
      }
    }
    a.box(set, wood, 195, 92, -51, 65, 5, 9)
    a.box(set, honey, 195, 94, -46, 66, 2, 3)
    for (let i = 0; i < 4; i++) {
      const x = 170 + 6 * i,
        h = [16, 13, 20, 18][i]
      a.box(set, ["#4276af", "#ffaa45", coral, "#537e78"][i], x, 95 + h / 2, -53, 5.8, h, 9)
      a.box(set, cream, x, 99, -48, 5.5, 1, 1)
    }
    plant(a, set, 211, 95, -42)
    a.box(set, cream, 120, 46, -64, 242, 6, 5)
  }
  a.box(set, floor ? (season === 3 ? "#d2e8f4" : "#a9cd68") : "#ffbf85", 120, 21, -70, 242, 44, 2)
  if (!floor) {
    for (let x = 0; x <= 240; x += 21)
      a.box(set, "#d79363", x, 21, -67, 0.45, 48, 1).rotation.z = (x - 120) * 0.003
    for (let x = 8; x < 240; x += 21) a.box(set, "#db9761", x, (x * 7) % 39, -65, 17, 0.6, 1)
  } else {
    for (let i = 0; i < 18; i++)
      a.oval(set, i % 2 ? cream : "#fbae78", i * 15, (i * 29) % 39, 1, 2, 1, 2)
  }
  if (training) {
    a.tube(
      set,
      wood,
      [
        [65, 145, 0],
        [120, 137, 0],
        [175, 145, 0],
      ],
      0.6,
    )
    for (let i = 0; i < 8; i++) {
      const dx = (i - 3.5) * 14
      a.pot(
        set,
        ["#ffcf5b", "#6996d5", coral, "#50ad9b"][i % 4],
        120 + dx,
        132 + (dx * dx) / 380,
        1,
        5.5,
        0.3,
        10,
      ).rotation.z = dx / 190
    }
    const pot = a.group(set, 34, 37, 0)
    pot.scale.setScalar(1.8)
    plant(a, pot, 0, 0, 0)
    a.shadow(set, 198, 37, -24, 60, 10)
    a.box(set, wood, 198, 44, 0, 42, 17, 14)
    a.box(set, honey, 198, 45, 8, 39, 12, 3)
    a.box(set, "#ffc684", 198, 54, 1, 46, 4, 18)
    a.oval(set, "#944b38", 198, 45, 10, 3, 2.3, 2)
    const toy = yarn(a, set)
    toy.position.set(189, 65, 3)
    toy.scale.setScalar(8)
    for (const s of sides) a.oval(set, coral, 207 + s * 3, 63, 3, 4.5, 8, 3).rotation.z = -s * 0.58
  } else if (view === "hall") {
    const couch = a.group(set, 43, 39, 2)
    couch.rotation.set(0.14, 0.12, 0)
    a.shadow(couch, 0, -2, -26, 103, 15)
    for (const s of sides) {
      a.pot(couch, wood, s * 30, 0, 0, 3, 2.5, 7)
      a.oval(couch, coral, s * 16, 18, -7, 22, 17, 7)
      a.oval(couch, "#ff9880", s * 16, 19, -0.4, 1.6, 1.6, 1)
    }
    a.box(couch, coral, 0, 7, 0, 70, 10, 21)
    a.oval(couch, "#ff997b", 0, 12, 6, 36, 5, 12)
    for (const s of sides) a.oval(couch, coral, 34 * s, 12, 5, 6, 12, 13)
    a.oval(couch, "#ffdb91", -17, 19, 5, 10, 8, 5).rotation.z = 0.4
    if (!customPost) {
      const post = a.group(set, 202, 37, 3)
      post.scale.setScalar(0.48)
      scratchPost(a, post)
    }
  } else if (view === "bed") {
    const bed = a.group(set, 47, 43, 5)
    bed.rotation.set(0.13, 0.09, 0)
    a.shadow(bed, 0, -5, -21, 115, 15)
    a.box(bed, wood, 0, 0, 0, 86, 8, 24)
    a.box(bed, honey, -39, 8, 0, 6, 29, 26)
    a.box(bed, cream, 1, 9, 0, 77, 12, 21)
    a.box(bed, "#6592cf", 11, 10, 2, 56, 16, 22)
    a.oval(bed, "#8bb3e5", -17, 11, 3, 5, 9, 11)
    a.oval(bed, "#ffcc84", -27, 17, 0, 11, 5, 11).rotation.z = -0.25
    for (const x of [-7, 9, 26]) a.oval(bed, cream, x, 12, 14, 1.6, 1.6, 1)
    for (const x of [97, 116, 135]) {
      a.box(set, cream, x, 137, -10, 0.7, 23, 1)
      a.oval(set, "#ffce59", x, 122 + (x % 7), 0, 4, 5, 4)
    }
  } else if (view === "kitchen") {
    for (const x of [34, 206]) {
      a.box(set, wood, x, 55, 1, 75, 29, 16)
      for (const s of sides) {
        a.box(set, honey, x + s * 17, 55, 11, 32, 25, 4)
        a.oval(set, cream, x + s * 8, 60, 15, 2, 2, 2)
      }
      a.box(set, cream, x, 71, 2, 79, 5, 25)
    }
    a.pot(set, coral, 39, 81, 2, 14, 11, 15)
    a.oval(set, "#ffc560", 39, 89, 2, 15, 4, 14)
    a.oval(set, wood, 39, 94, 2, 3, 3, 3)
    a.pot(set, "#6c9ed0", 186, 80, 0, 8, 6, 13)
    a.oval(set, cream, 186, 87, 0, 8, 2, 6)
    a.oval(set, "#703f38", 186, 87, 1, 7, 1.4, 6)
    a.tube(
      set,
      "#6c9ed0",
      [
        [193, 85, 0],
        [198, 84, 0],
        [198, 80, 0],
        [192, 77, 0],
      ],
      1.5,
    )
  } else if (view === "bath") {
    a.oval(set, "#5a9dca", 45, 53, 0, 40, 17, 15)
    a.oval(set, cream, 45, 59, 3, 43, 13, 16)
    a.oval(set, "#70cadd", 45, 62, 9, 39, 8, 14)
    for (let i = 0; i < 8; i++) a.oval(set, cream, 14 + 9 * i, 66 + 4 * Math.sin(i * 2), 17, 5, 5, 5)
    for (let i = 0; i < 3; i++) {
      const towel = [coral, cream, "#f8b154"][i]
      a.box(set, towel, 199, 44 + i * 7, 0, 32, 7, 13)
      for (const s of sides) a.oval(set, towel, 199 + s * 16, 44 + i * 7, 0, 3.6, 3.5, 7)
      a.box(set, "#f4d397", 207, 44 + i * 7, 7, 1.4, 7, 1)
    }
  } else if (balcony) {
    const pot = a.group(set, 211, 38, 0)
    pot.scale.setScalar(1.65)
    plant(a, pot, 0, 0, 0)
  }
  if (!floor) {
    a.oval(set, "#764452", 120, 21, 42, 77, 19, 1, 64)
    a.oval(set, view === "bed" ? "#788ed3" : "#5ea69b", 120, 23, 44, 77, 19, 1, 64)
    a.oval(set, cream, 120, 23, 46, 71, 16, 1, 64)
    a.oval(set, view === "bed" ? "#879ce0" : "#74baaf", 120, 23, 48, 69, 15, 1, 64)
  }
}

export function scratchPost(a: Art, p: Object3D) {
  postBase(a, p)
  postToy(a, p)
}

export function postBase(a: Art, p: Object3D) {
  a.shadow(p, 0, 0, -25, 107, 18)
  a.oval(p, wood, 0, 4, 0, 42, 9, 26)
  a.oval(p, honey, 0, 7, 0, 41, 7, 26)
  a.pot(p, "#d89555", 0, 52, 0, 13, 13, 84)
  for (let i = 0; i < 14; i++) a.pot(p, "#ffe4a3", 0, 14 + i * 5.6, 0, 14, 14, 4.5)
  a.oval(p, wood, 0, 95, 0, 18, 7, 16)
  a.oval(p, honey, 0, 98, 0, 18, 6, 16)
}

export function postToy(a: Art, p: Object3D, side = -1) {
  const toy = a.group(p, 15 * side, 94.5, 2)
  a.box(toy, cream, 0, -13.5, 0, 1.2, 27, 1)
  a.oval(toy, coral, side, -27.5, 2, 7, 7, 7)
  return toy
}
