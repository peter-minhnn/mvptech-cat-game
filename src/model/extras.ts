import { SphereGeometry, type Object3D } from "three"
import type { Art } from "./art"

const sides = [-1, 1]
const milk = "#fff4d8",
  pink = "#ed616f",
  honey = "#ffbf44",
  plum = "#472b46",
  mint = "#56c4ab"

export function dreamStar(a: Art, tool: Object3D) {
  const star = a.shape("star", () => {
    const g = new SphereGeometry(1, 60, 42)
    const p = g.attributes.position
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i),
        y = p.getY(i)
      const r = 1 + 0.235 * Math.sin(5 * Math.atan2(y, x)) * (x * x + y * y)
      p.setXYZ(i, x * r, y * r, p.getZ(i))
    }
    g.computeVertexNormals()
    return g
  })
  a.solid(tool, star, "#ffc238", 0, -2, 0, 43, 43, 22)
  for (const s of sides) {
    a.oval(tool, "#793944", s * 12, 0, 22, 2.7, 4.4, 2)
    a.oval(tool, "#ff9061", s * 20, -6, 20, 5, 2.7, 1)
  }
  a.tube(
    tool,
    "#8f4935",
    [
      [-5, -6, 23],
      [0, -9, 23],
      [5, -6, 23],
    ],
    1.5,
  )
  return true
}

function pad(a: Art, t: Object3D, color: string) {
  a.oval(t, color, 0, -16, 1, 29, 23, 13)
  for (const s of sides) {
    a.oval(t, color, s * 15, 29, 0, 12, 17, 9).rotation.z = -s * 0.19
    a.oval(t, color, s * 38, 9, 0, 10, 14, 8).rotation.z = -s * 0.5
    a.oval(t, color, s * 18, -23, 0, 15, 15, 10)
  }
}

export function extra(a: Art, t: Object3D, name: string) {
  switch (name) {
    case "star":
      return dreamStar(a, t)
    case "heart":
      for (const s of sides) {
        a.oval(t, pink, s * 14, 0, 0, 26, 47, 20).rotation.z = -s * 0.65
        const print = a.group(t, s * 16, 8, 20)
        print.scale.setScalar(0.22)
        pad(a, print, milk)
      }
      break
    case "gold":
    case "pink":
      pad(a, t, name === "pink" ? "#ff8199" : honey)
      break
    case "cloud":
      for (const s of sides) a.oval(t, "#ff9ebd", s * 28, -10, 0, 22, 20, 18)
      a.oval(t, "#ffc1cf", 0, 3, 0, 29, 31, 23)
      a.oval(t, "#ffaccd", 0, -13, 6, 35, 19, 21)
      for (const s of sides) a.oval(t, plum, s * 11, -1, 26, 2.5, 4, 2)
      a.tube(
        t,
        plum,
        [
          [-4, -6, 28],
          [0, -8, 28],
          [4, -6, 28],
        ],
        1.3,
      )
      break
    case "moon":
      // Taper both tips of the crescent without masking the night sky.
      for (let i = 0; i <= 36; i++) {
        const angle = 2.04 + (i * 3.68) / 36
        const r = 1.8 + 14 * Math.sin((Math.PI * i) / 36)
        a.oval(t, "#ffda72", 9 + 36 * Math.cos(angle), 6 + 36 * Math.sin(angle), 0, r, r, r, 12)
      }
      break
    case "bin":
      t.rotation.x = 0.19
      a.pot(t, "#429477", 0, -8, 0, 40, 31, 59)
      a.pot(t, "#a2d899", 0, 21, 0, 44, 44, 9)
      a.pot(t, "#2a645e", 0, 26, 0, 36, 36, 2)
      for (const s of sides)
        a.tube(
          t,
          mint,
          [
            [s * 28, 22, 0],
            [s * 21, 44, 1],
            [s * 14, 24, 2],
          ],
          4,
        )
      break
    case "lotus-peach":
    case "lotus-lilac":
      a.pot(t, milk, 0, 0, 0, 12, 12, 28)
      a.oval(t, honey, 0, 23, 0, 6, 11, 5)
      for (const i of [-2, -1, 0, 1, 2]) {
        a.oval(
          t,
          name === "lotus-peach" ? "#ff817b" : "#b48ce6",
          i * 15,
          -21,
          12 - Math.abs(i) * 4,
          15,
          24,
          9,
        ).rotation.z = -i * 0.54
      }
      break
    case "letter-boat":
    case "race-boat":
    case "rival-boat": {
      const rival = name === "rival-boat"
      t.rotation.x = 0.15
      const flag = rival ? pink : "#4d76cd"
      if (name === "letter-boat") {
        a.box(t, milk, 0, 6, 0, 64, 42, 5)
        a.tube(
          t,
          pink,
          [
            [-30, 24, 4],
            [0, 2, 4],
            [30, 24, 4],
          ],
          2,
        )
      } else {
        a.pot(t, "#995136", -7, 9, 0, 2, 2, 66)
        a.box(t, flag, 15, 23, 0, 43, 34, 6)
      }
      a.oval(t, "#ecae67", 0, -18, 0, 49, 20, 20)
      a.oval(t, milk, 0, -12, 2, 51, 17, 20)
      for (const s of sides) a.box(t, flag, s * 34, -18, 13, 39, 11, 12).rotation.z = s * 0.49
      a.box(t, flag, 0, -27, 16, 36, 9, 12)
      break
    }
    case "gift-blue":
    case "gift-red": {
      const wrap = name === "gift-blue" ? "#4986ce" : pink
      t.rotation.set(0.22, -0.21, 0)
      a.box(t, wrap, 0, -8, 0, 74, 55, 55)
      a.box(t, wrap, 0, 17, 0, 80, 13, 60)
      a.box(t, honey, 0, -5, 0, 13, 63, 61)
      for (const s of sides)
        a.tube(
          t,
          honey,
          [
            [0, 26, 1],
            [s * 20, 43, 2],
            [s * 30, 31, 3],
            [0, 25, 4],
          ],
          4,
        )
      a.oval(t, honey, 0, 28, 4, 10, 8, 8)
      break
    }
    case "tea":
      t.rotation.x = 0.22
      a.pot(t, "#d8854a", 0, -10, 0, 32, 24, 68)
      a.pot(t, "#ffe0ad", 0, 17, 0, 33, 31, 17)
      a.pot(t, mint, 0, 26, 0, 36, 36, 6)
      a.pot(t, pink, 10, 37, 0, 4, 4, 26).rotation.z = -0.32
      for (const x of [-18, -8, 1, 12, 19]) a.oval(t, plum, x, -30 + (x % 8), 26 - (x * x) / 60, 4, 4, 4)
      break
    case "batter":
      t.rotation.x = 0.32
      a.tube(
        t,
        mint,
        [
          [19, 18, 0],
          [42, 17, 0],
          [42, -8, 0],
          [20, -18, 0],
        ],
        6,
      )
      a.pot(t, mint, -7, -4, 0, 30, 32, 69)
      a.pot(t, milk, -7, 30, 0, 33, 33, 5)
      a.oval(t, milk, -37, 31, 0, 14, 4, 10).rotation.z = -0.26
      a.pot(t, "#ffcf68", -7, 33, 0, 29, 29, 1)
      for (const y of [-19, -7, 5, 17]) a.oval(t, milk, -8, y, 31, y === 5 ? 10 : 6, 1.8, 2)
      break
    case "cup":
      t.rotation.x = 0.35
      a.tube(
        t,
        pink,
        [
          [23, 15, 0],
          [46, 13, 0],
          [43, -8, 0],
          [22, -15, 0],
        ],
        6,
      )
      a.pot(t, pink, -7, -4, 0, 35, 26, 54)
      a.pot(t, milk, -7, 23, 0, 36, 36, 5)
      a.pot(t, "#783e30", -7, 26, 0, 31, 31, 1)
      for (const s of sides) a.oval(t, milk, s * 5 - 7, -4, 31, 6, 12, 2).rotation.z = -s * 0.6
      break
    case "flower":
      t.rotation.z = -0.29
      a.tube(
        t,
        mint,
        [
          [7, -47, 0],
          [0, -24, 0],
          [0, 8, 0],
        ],
        4,
      )
      a.oval(t, mint, 15, -24, 1, 17, 8, 5).rotation.z = 0.52
      for (let i = 0; i < 6; i++) {
        const angle = (i * Math.PI) / 3
        a.oval(t, "#ff8ea0", 22 * Math.sin(angle), 9 + 22 * Math.cos(angle), 1, 14, 20, 9).rotation.z =
          -angle
      }
      a.oval(t, honey, 0, 9, 9, 15, 15, 9)
      break
    case "bag":
      a.tube(
        t,
        honey,
        [
          [-22, 17, 0],
          [-19, 42, 0],
          [15, 42, 0],
          [22, 17, 0],
        ],
        5,
      )
      a.box(t, "#286d7a", 0, -13, 0, 87, 61, 30)
      a.box(t, mint, 0, 13, 0, 96, 15, 36)
      a.box(t, mint, 0, -22, 18, 51, 29, 6)
      for (const s of sides) {
        a.box(t, honey, s * 32, 7, 20, 9, 27, 4)
        a.oval(t, pink, s * 4, -21, 22, 7, 11, 4).rotation.z = -s * 0.63
      }
      break
    case "cake":
      t.rotation.x = 0.24
      for (let i = 0; i < 4; i++) a.pot(t, i % 2 ? milk : "#ed9e52", 0, -29 + i * 13, 0, 40, 40, 13)
      for (let i = 0; i < 9; i++) {
        const x = (i * Math.PI * 2) / 9
        a.oval(t, "#ffd5cf", 29 * Math.cos(x), 19, 29 * Math.sin(x), 11, 8, 11)
      }
      a.oval(t, pink, 0, 27, 0, 14, 16, 13)
      a.oval(t, mint, 8, 43, 0, 11, 4, 5).rotation.z = 0.4
      break
    case "camera":
      t.rotation.set(0.16, -0.19, 0)
      a.box(t, plum, 0, 32, 0, 36, 16, 18)
      a.box(t, mint, 0, 0, 0, 91, 61, 30)
      a.box(t, milk, 0, 21, 1, 92, 16, 31)
      a.box(t, pink, 31, 32, 1, 13, 6, 10)
      a.oval(t, plum, 0, -2, 17, 27, 27, 10)
      a.oval(t, "#546797", 0, -2, 25, 19, 19, 5)
      a.oval(t, milk, -6, 6, 30, 5, 5, 1)
      break
    case "puddle":
      a.oval(t, "#5196bc", 0, -4, 0, 51, 21, 5)
      a.oval(t, "#76d3ea", 10, 6, 2, 33, 17, 6)
      a.oval(t, milk, -19, 1, 7, 12, 3, 1)
      break
    case "sponge":
      t.rotation.set(0.38, -0.25, -0.24)
      a.box(t, mint, 0, -13, 0, 82, 14, 40)
      a.box(t, honey, 0, 6, 0, 82, 26, 40)
      for (const x of [-30, -18, 2, 15, 28]) a.oval(t, "#da8037", x, 7 + (x % 9), 20, 4, 3, 1)
      break
    case "foam":
      for (const [x, y, r] of [
        [-25, -15, 22],
        [0, 12, 27],
        [26, -13, 21],
        [0, -22, 16],
        [33, 32, 9],
      ]) {
        a.oval(t, "#bcecff", x, y, 0, r, r, r)
        a.oval(t, "#ffffff", x - r * 0.28, y + r * 0.36, r * 0.89, r * 0.24, r * 0.16, 2)
      }
      break
    case "bike":
      a.oval(t, plum, 0, -33, 0, 12, 21, 8)
      a.oval(t, pink, 0, -8, 1, 32, 26, 8)
      a.tube(
        t,
        plum,
        [
          [-46, 20, 0],
          [0, 12, 0],
          [46, 20, 0],
        ],
        5,
      )
      a.oval(t, pink, 0, 13, 5, 20, 19, 8)
      a.oval(t, milk, 0, 13, 12, 13, 13, 4)
      a.oval(t, "#ff9564", 0, -25, 9, 18, 7, 6)
      break
    default:
      return false
  }
  return true
}
