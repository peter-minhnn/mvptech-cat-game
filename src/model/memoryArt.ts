import { keepsake } from "./clues"
import type { Moment } from "../room"
import { target } from "../picture"

// Work in the same coordinates as the hit areas. Only the scenery is baked.
// All gradients and paths are made once per scene, never on animation frames.
type Pen = CanvasRenderingContext2D
type Paint = string | CanvasGradient

export function tools(c: Pen) {
  function wash(y: number, h: number, ...colors: string[]) {
    const g = c.createLinearGradient(0, y, 0, y + h)
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v))
    return g
  }
  function box(color: Paint, x: number, y: number, w: number, h: number, r = 0) {
    c.fillStyle = color
    c.beginPath()
    c.roundRect(x, y, w, h, r)
    c.fill()
  }
  function oval(color: Paint, x: number, y: number, w: number, h: number, a = 0) {
    c.fillStyle = color
    c.beginPath()
    c.ellipse(x, y, w, h, a, 0, Math.PI * 2)
    c.fill()
  }
  function line(color: string, width: number, ...coords: number[]) {
    c.strokeStyle = color
    c.lineWidth = width
    c.lineCap = "round"
    c.beginPath()
    for (let i = 0; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1])
    c.stroke()
  }
  function shade(x: number, y: number, r: number, h: number) {
    c.save()
    c.translate(x, y)
    c.scale(r, h)
    const color = c.createRadialGradient(0, 0, 0, 0, 0, 1)
    color.addColorStop(0, "#5f2f46a3")
    color.addColorStop(1, "#6b374200")
    oval(color, 0, 0, 1, 1)
    c.restore()
  }
  return { wash, box, oval, line, shade }
}

export function sprite(c: Pen, name: string, x: number, y: number, size: number) {
  const image = keepsake(name)
  if (image) c.drawImage(image, x - size / 2, y - size / 2, size, size)
}

export function studio(c: Pen, cool: boolean) {
  const { wash, box, oval, line } = tools(c)
  box(
    cool ? wash(0, 70, "#b3a4cb", "#fad5bc") : wash(0, 70, "#f2a08e", "#ffd6b7", "#efa18e"),
    0,
    0,
    192,
    72,
  )
  for (let i = 0; i < 13; i++) {
    const x = i * 16 - 4
    box("#fff5d528", x, 0, 8, 70)
    for (let y = 6 + 8 * (i % 2); y < 65; y += 16) {
      oval("#fff5dd88", x + 4, y, 0.62, 0.62)
      oval("#fff5dd88", x + 4, y, 0.28, 1.36)
    }
  }
  box(wash(63, 6, "#fff7cf", "#ffdda5", "#e29c76"), 0, 63, 192, 7)
  box(wash(69, 32, "#c87b5c", "#f1b676", "#ffcf94"), 0, 69, 192, 32)
  for (let i = 0; i < 4; i++) {
    const y = 69 + i * 7 + i * i * 0.48
    line("#ae604e77", 0.65, 0, y, 192, y)
    line("#ffe7ad77", 0.4, 0, y + 0.58, 192, y + 0.58)
    for (let j = -1; j < 6; j++) {
      const x = 20 + j * 44 + (i % 2) * 23
      line("#a35e4a60", 0.6, x, y, x + (x - 95) * 0.038, y + 7 + i * 0.96)
      line("#b25f462e", 0.5, x + 5, y + 3, x + 19, y + 3)
      line("#fff2bf60", 0.6, x + 28, y + 5, x + 35, y + 5)
    }
  }
}

export function rug(c: Pen) {
  const { oval, shade, wash } = tools(c)
  shade(97, 86, 99, 18)
  oval("#5b597f", 97, 84, 91, 14.8)
  oval(wash(67, 30, "#92c1d7", "#bcdde2", "#7daac6"), 97, 82, 91, 15)
  oval("#fff0c6", 97, 82, 86, 13.5)
  oval(wash(69, 26, "#608db2", "#84b9d3"), 97, 82, 83, 12.5)
  for (let i = 0; i < 64; i++) {
    const t = (i * Math.PI) / 32
    oval("#d8f3e892", 97 + 79 * Math.cos(t), 82 + 11.25 * Math.sin(t), 0.64, 0.29)
  }
}

export function windowView(c: Pen, rain: boolean, wide: boolean) {
  const { box, oval, wash, line } = tools(c)
  c.save()
  if (!wide) {
    c.translate(9, 4)
    c.scale(0.56, 0.74)
  }
  box("#ad5a5861", 5, 6, 115, 67, 7)
  box(wash(3, 68, "#ffefcc", "#da8b61"), 5, 2, 114, 68, 6)
  box(
    rain ? wash(6, 57, "#596397", "#bbc4ec") : wash(6, 55, "#78c5e6", "#c9eff3", "#fff3c2"),
    10,
    6,
    104,
    58,
    3,
  )
  c.save()
  c.clip()
  if (!rain) oval("#fff3a8", 31, 20, 9, 9)
  for (const [x, y] of [
    [50, 19],
    [89, 30],
    [12, 35],
  ]) {
    const cloud = rain ? "#9faadb" : "#fffdf0"
    oval(cloud, x, y, 13, 3.6)
    oval(cloud, x + 3, y - 2, 6.4, 5.7)
    oval(cloud, x - 4, y - 1, 5, 4)
  }
  for (let i = 0; i < 5; i++) oval(rain ? "#7183ae" : "#91cba3", i * 34, 68, 36, 17 + (i % 2) * 7)
  for (let i = 0; i < 8; i++) {
    const x = i * 17,
      y = 49 + Math.sin(i * 2) * 6
    box(rain ? "#66658e" : "#ffe5b2", x, y, 15, 24)
    box(rain ? "#514e7c" : "#e88a66", x - 1, y - 2, 17, 4, 1)
    for (const dx of [2, 9]) box(rain ? "#ffe39b" : "#71a3ad", x + dx, y + 5, 3, 5, 0.7)
  }
  if (rain)
    for (let i = 0; i < 38; i++) {
      const x = 10 + ((i * 31) % 104),
        y = 6 + ((i * 17) % 56)
      line("#d4edff88", 0.72, x, y, x - 1, y + 4)
    }
  c.restore()
  box("#fff1d6", 60, 5, 3, 60)
  box("#fff1d6", 9, 32, 106, 3)
  box("#b35e4a", 2, 65, 120, 3, 1.5)
  box("#fff1cc", 1, 62, 122, 4, 1.8)
  for (const side of [-1, 1]) {
    const x = side < 0 ? 8 : 116
    for (let j = -1; j <= 1; j++) {
      const shade = ["#ca535b", "#f88075", "#ffac8c"][j + 1]
      oval(shade, x + j * 4, 10, 6, 28, side * 0.19)
      oval(shade, x + side * 3 + j * 3, 47, 5, 15, -side * 0.13)
    }
    box("#ffcc68", x + side * 4 - 8, 32, 16, 4, 2)
  }
  c.restore()
}

export function shelf(c: Pen) {
  const { box, wash, oval } = tools(c)
  box("#a4555152", 87, 36, 38, 3, 1)
  box(wash(33, 4, "#ffdfad", "#b96943"), 85, 33, 40, 4, 1)
  for (let i = 0; i < 3; i++) {
    const x = 88 + 4 * i,
      y = 19 + (i % 2) * 3
    box(["#51859d", "#dc655e", "#ecac45"][i], x, y, 3.8, 33 - y, 0.6)
    box("#ffebb4", x + 0.6, y + 2, 2.6, 1)
  }
  sprite(c, "plant", 112, 22, 26)
  oval("#f7c96a", 103, 29, 2, 3)
}

function nursery(c: Pen) {
  const { box, shade, oval, wash } = tools(c)
  windowView(c, false, false)
  c.save()
  c.translate(4, 0)
  c.scale(0.87, 0.95)
  shelf(c)
  c.restore()
  shade(45, 65, 41, 5)
  box(wash(55, 10, "#a85b3d", "#834633"), 13, 55, 59, 10, 2)
  box(wash(53, 10, "#ffb777", "#cd7853"), 14, 53, 57, 9, 1.5)
  for (const x of [28, 55]) oval("#fdda8b", x, 57, 1.8, 1.5)
  box(wash(50, 4, "#ffe6b1", "#de9160"), 11, 50, 63, 4, 1.4)
  sprite(c, "plant", 25, 36, 30)
  sprite(c, "bird", 58, 43, 16)
  for (let j = 0; j < 3; j++)
    box(["#5191a0", "#ffb140", "#ed7462"][j], 39 + j * 3, 41 - j, 3, 9 + j, 0.7)
  rug(c)
}

function dream(c: Pen) {
  const { box, oval, line, wash, shade } = tools(c)
  box(wash(0, 100, "#292c63", "#565492", "#9984bc", "#f4b5b0"), 0, 0, 192, 100)
  for (let i = 0; i < 64; i++) {
    const x = (i * 73) % 192,
      y = (i * 29) % 74
    oval(i % 3 ? "#ffefbe" : "#e6ebffad", x, y, 0.34 + (i % 3) * 0.12, 0.34 + (i % 3) * 0.12)
    if (i % 7 === 0) oval("#fff7c4", x, y, 0.3, 1.5)
  }
  c.fillStyle = wash(6, 28, "#fffcda", "#ffc570")
  c.beginPath()
  c.moveTo(22, 7)
  c.bezierCurveTo(2, 10, 8, 40, 28, 34)
  c.quadraticCurveTo(34, 32, 36, 27)
  c.bezierCurveTo(23, 31, 15, 18, 22, 7)
  c.fill()
  for (const [x, y] of [
    [49, 13],
    [87, 28],
    [117, 15],
    [170, 20],
  ]) {
    line("#ffe9b389", 0.32, x, 0, x, y)
    oval("#ffe19c", x, y - 4, 0.8, 0.8)
    sprite(c, "dream", x, y, 7)
  }
  for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 11; j++) {
      const x = j * 21 - 7,
        y = 72 + 18 * i + Math.sin(j * 1.56) * 5
      oval(
        wash(y - 17, 27, i ? "#e4d8ff" : "#b3abd9", i ? "#b596c9" : "#796fa9"),
        x,
        y,
        23,
        15 + (j % 3),
      )
    }
  }
  shade(142, 92, 58, 10)
  oval(wash(57, 35, "#deb2b9", "#c4737f", "#883f61"), 143, 75, 45, 18)
  oval("#a8566e", 143, 72, 42, 12)
  oval(wash(65, 17, "#ffd99a", "#f5a267"), 143, 76, 40, 10)
}

export function quilt(c: Pen) {
  const { oval, wash, line } = tools(c)
  oval(wash(80, 16, "#fb9b8d", "#d35f73", "#a74863"), 143, 86, 44, 10)
  for (let j = 0; j < 18; j++) {
    const x = 106 + 4.4 * j,
      y = 88 - ((x - 143) / 20) ** 2
    line("#ffc6a5", 0.8, x, y, x + 1.6, y + 0.1)
  }
  oval(wash(77, 7, "#fff3cd", "#ffba95"), 143, 81, 43, 3.6)
}

export function scenery(c: Pen, m: Moment) {
  const { shade, box, wash } = tools(c)
  if (m === "dream") return dream(c)
  studio(c, m === "rain")
  if (m === "ball") return nursery(c)
  if (m === "snack" || m === "sock") {
    shade(57, 87, 60, 9)
    sprite(c, "dresser", 56, 48, 110)
  } else if (m === "scratch") {
    shade(64, 87, 49, 7)
    sprite(c, "rope", 64, 46, 89)
  } else if (m === "leaf") {
    box(wash(55, 9, "#aa6147", "#86422f"), 8, 55, 96, 10, 2)
    for (const x of [15, 93]) box("#81432f", x, 62, 4, 11, 1)
    box(wash(55, 4, "#ffde9f", "#d48353"), 6, 55, 100, 5, 2)
    for (const [x, h] of [
      [35, 55],
      [79, 41],
    ]) {
      shade(x, 55, 24, 4)
      sprite(c, "plant", x, 55 - h * 0.43, h)
    }
  } else windowView(c, m === "rain", true)
  shade(145, 90, 44, 8)
}

export function details(c: Pen, m: Moment, step: number) {
  const { line, box, wash, shade, oval } = tools(c)
  if (m === "sock" || m === "snack") {
    const [, y] = target(m, Math.min(step, 2), true)
    shade(56, y + 18, 52, 5)
    box("#743d32", 14, y - 5, 84, 12, 2)
    box(wash(y + 2, 15, "#ffcb83", "#e99151", "#c5713a"), 12, y + 2, 88, 15, 2)
    box("#ffdc9d", 14, y + 2, 84, 1, 0.5)
    for (const x of [21, 91]) {
      shade(x, y + 11, 6, 4)
      const knob = c.createRadialGradient(x - 1, y + 7, 0, x, y + 9, 3.5)
      knob.addColorStop(0, "#fffbd3")
      knob.addColorStop(0.48, "#ffbf59")
      knob.addColorStop(1, "#91452d")
      oval(knob, x, y + 9, 3.4, 3.4)
    }
  }
  if (m === "scratch")
    for (let i = 0; i < step; i++)
      for (const j of [-2, 0, 2]) line("#ae613d", 0.9, 63 + j, 21 + i * 22, 65 + j, 29 + i * 22)
  if (m === "leaf") for (let i = step + 1; i < 3; i++) sprite(c, "leaf", ...target(m, i, true), 20)
  if (m === "dream") quilt(c)
}
