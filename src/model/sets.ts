import { tools, studio, rug, shelf, windowView, sprite } from "./memoryArt"
import type { Sky } from "../room"
import type { Item } from "../decor"
import { isBasket } from "../decor"
import type { Flower, Pot } from "../garden"
import type { Stage } from "../gardenGame"

type Pen = CanvasRenderingContext2D

export function street(c: Pen, place: import("../StreetArt").Scenery, season: number, night: boolean) {
  const { box, oval, wash, line, shade } = tools(c)
  const leaves = ["#f29ba6", "#83be63", "#e89049", "#c5e7ef"][season]
  if (place === "festival") {
    c.save()
    c.scale(240 / 288, 144 / 180)
    square(c, false)
    bunting(c)
    c.restore()
    return
  }
  const sky = night ? wash(0, 78, "#403566", "#a77498", "#ffbd8c") : wash(0, 78, "#92d6ef", "#ffebcc")
  box(sky, 0, 0, 240, 144)
  if (night) sprite(c, "moon", 128, 26, 27)
  else oval("#ffdf85", 139, 22, 11, 11)
  for (let i = 0; i < 6; i++) {
    const x = 7 + i * 46,
      y = 64 + (i % 3) * 7
    oval(night ? "#554566" : "#78ad86", x, y, 48, 22)
    oval(night ? "#665071" : "#97c68a", x + 10, y + 8, 36, 19)
  }
  for (const x of [21, 204, 229, 52]) {
    const y = 30 + (x % 22)
    box("#96544b", x - 4, y, 8, 81 - y, 4)
    for (const dx of [-12, 12, 0])
      oval(wash(y - 17, 39, leaves, night ? "#714361" : "#4f8763"), x + dx, y + (dx ? 8 : -3), 15, 17)
  }
  if (place === "park") {
    box(wash(77, 67, "#83bc7d", "#e6d990"), 0, 77, 240, 67)
    oval("#679570", 120, 88, 89, 14)
    oval(wash(75, 24, "#378891", "#a2e2cc"), 120, 87, 87, 12)
    for (let i = 0; i < 2; i++) {
      c.beginPath()
      c.moveTo(71, 87 - i * 10)
      c.quadraticCurveTo(114, 58 - i * 10, 167, 87 - i * 10)
      c.lineWidth = i ? 3 : 8
      c.strokeStyle = i ? "#cc5948" : "#914537"
      c.stroke()
    }
    for (let i = 0; i < 7; i++) {
      const x = 71 + i * 16,
        y = 87 - 58 * (i / 6) * (1 - i / 6)
      line("#c55143", 3, x, y, x, y - 11)
      oval("#ffd886", x, y - 11, 2, 2)
    }
    return
  }
  box(wash(78, 66, "#cb805c", "#ffcf91"), 0, 78, 240, 66)
  for (let i = 0; i < 6; i++) {
    const y = 79 + i * 12
    line("#ae624d99", 1, 0, y, 240, y)
    line("#ffe39b99", 1, 0, y + 1, 240, y + 1)
    for (let x = 10 + 35 * (i % 2); x < 240; x += 70) line("#a0594544", 1, x, y, x + 2, y + 12)
  }
  if (place === "porch") {
    for (let x = 5; x < 240; x += 14) box("#945044", x, 66, 5, 19, 2)
    box(wash(63, 7, "#ffbb77", "#864637"), 0, 63, 240, 7, 3)
    for (const x of [12, 228]) {
      box("#934638", x - 7, 0, 14, 95, 4)
      box("#e6975e", x - 5, 0, 4, 94, 2)
    }
    for (let x = 0; x < 250; x += 14) box(wash(0, 14, "#76374a", "#cf6552"), x - 4, -9, 15, 22, 7)
    c.save()
    c.scale(1.25, 1.39)
    rug(c)
    c.restore()
    sprite(c, "plant", 37, 72, 51)
    sprite(c, "basket", 200, 82, 51)
    return
  }
  for (const x of [-5, 168]) {
    const fish = place === "fishery"
    const roof = fish ? "#328e92" : "#c54c42"
    shade(x + 38, 87, 53, 7)
    box("#974c42", x, 20, 77, 66, 5)
    box(wash(26, 55, "#f49b71", "#ffcc92"), x + 4, 28, 69, 54, 3)
    box("#623c47", x + 11, 37, 55, 36, 3)
    box("#ffb670", x + 7, 70, 63, 6, 3)
    for (let i = 0; i < 7; i++) box(i % 2 ? "#fff0bf" : roof, x + i * 11, 14, 11, 26, 5)
    sprite(c, fish ? "fish" : x < 0 ? "tea" : "cake", x + 39, 55, 34)
  }
}

// Keep the same stage coordinates on the live cloth and the souvenir.
// The silhouette stays flat so its edge still matches the target exactly.
export function theatre(c: Pen, scene: import("../theatre").Puppet, lit: boolean, ending?: 0 | 1) {
  const { box, wash, line, oval, shade } = tools(c)
  const submerged = ending === 1 || (scene === "rabbit" && lit) || (scene === "koi" && !lit)
  box(wash(0, 98, "#ef9280", "#ffda95", "#fff2ce"), 0, 0, 240, 144)
  for (const x of [62, 153, 196]) {
    const y = 28 + (x % 19)
    oval("#ffefbf", x, y, 17, 3)
    oval("#ffefbf", x + 3, y - 2, 8, 4)
  }
  if (!submerged) sprite(c, "moon", ending === 0 ? 77 : scene === "koi" ? 82 : 119, 43, 32)
  for (let i = 0; i < 5; i++) {
    const y = 60 + ((i * 17) % 25)
    oval(wash(y, 43, "#b795ad", "#7b638e"), i * 58, y + 43, 61, 43)
  }
  for (const x of [20, 74, 196, 236]) oval(wash(74, 25, "#529892", "#226478"), x, 104, 50, 18 + (x % 23))
  box(wash(94, 19, "#75c7bc", "#32788c"), 0, 94, 240, 20)
  if (submerged) {
    c.save()
    c.translate(103, 102)
    c.scale(1, 0.52)
    sprite(c, "moon", 0, 0, 30)
    c.restore()
  }
  for (let i = 0; i < 29; i++) {
    const x = 25 + ((i * 43) % 180),
      y = 96 + ((i * 7) % 15)
    line(Math.abs(x - 110) < 16 ? "#fff3bf" : "#b3ecdc88", 1.2, x, y, x + 4 + (i % 7), y)
  }
  box(wash(112, 32, "#ffcd8a", "#b66142"), 0, 112, 240, 32)
  for (const y of [113, 126, 139]) line("#97453977", 1.2, 0, y, 240, y)
  for (let i = 0; i < 6; i++) {
    oval("#832948", 20 + i * 40, 0, 25, 16)
    oval(wash(0, 14, "#9d2840", "#e95850"), 20 + i * 40, -3, 25, 16)
  }
  for (const side of [1, -1]) {
    c.save()
    if (side < 0) {
      c.translate(240, 0)
      c.scale(-1, 1)
    }
    shade(19, 115, 34, 5)
    box("#712744", 0, 0, 18, 115)
    for (let j = 0; j < 4; j++) {
      const x = 9 + j * 8
      oval(wash(0, 70, "#ff7f5b", "#b13548", "#812740"), x, 0, 11, 83, j * 0.115)
      oval(wash(68, 46, "#98283e", "#ed5c4e"), x * 0.65, 89, 7, 26, -j * 0.085)
    }
    box("#ed9a3a", 0, 63, 26, 8, 4)
    box("#ffe398", 0, 64, 25, 3, 1.5)
    line("#ffcd58", 2, 24, 66, 30, 74)
    oval("#eb923d", 30, 76, 3, 5)
    c.restore()
  }
  box(wash(137, 7, "#954443", "#572b44"), 0, 137, 240, 7)
}

// The live square and the souvenir use identical coordinates. The food
// counter shares the skyline, with room for a pan instead of the rug.
export function festival(c: Pen, counter = false) {
  prepare(c, 288, 180)
  square(c, counter)
}

function square(c: Pen, counter: boolean) {
  const { wash, box, oval, line, shade } = tools(c)
  box(wash(0, 112, "#33316b", "#805587", "#fda489"), 0, 0, 288, 115)
  for (let i = 0; i < 38; i++) oval("#ffeabe", (73 * i + 43) % 288, (17 * i * i + 3) % 69, 0.7, 0.85)
  for (let i = 0; i < 11; i++) {
    const x = i * 28 - 6,
      y = 67 + ((i * 13) % 23)
    box("#764768", x, y, 29, 50, 3)
    box("#533c61", x - 2, y, 33, 6, 3)
    for (let j = 0; j < 3; j++) box("#ffbb85", x + 4 + j * 8, y + 10, 5, 10, 2)
  }
  box(wash(105, 75, "#bf7160", "#ffbc7c"), 0, 103, 288, 77)
  for (let i = 0; i < 6; i++) {
    const y = 104 + i * 14
    line("#ac514946", 1.4, 0, y, 288, y)
    line("#ffdc9570", 1, 0, y + 1, 288, y + 1)
    for (let x = i % 2 ? 18 : 58; x < 288; x += 80) line("#b4685147", 1, x, y + 1, x + 2, y + 14)
  }
  for (const x of [24, 264]) {
    shade(x, 105, 21, 5)
    box("#7f414b", x - 4, 11, 8, 95, 3)
    box("#d88058", x - 3, 13, 3, 92, 1.5)
    box("#ffc26f", x - 7, 9, 14, 7, 3)
    const lantern = x < 144 ? 11 : 277
    line("#733647", 3, x, 19, lantern, 19, lantern, 52)
    oval(wash(23, 25, "#fc7760", "#ffce76", "#ed5158"), lantern, 35, 9, 13)
    for (const y of [22, 46]) box("#823250", lantern - 5, y, 10, 3, 1)
    line("#ffd279", 2, lantern, 49, lantern, 55)
  }
  if (counter) {
    for (const x of [0, 210]) box("#ffda95", x, 104, 78, 7, 3)
    box("#924748", 0, 173, 288, 7)
    box("#ffd08a", 0, 171, 288, 3)
    return
  }
  c.save()
  c.translate(0, 16)
  c.scale(1.5, 1.56)
  rug(c)
  c.restore()
}

export function bunting(c: Pen) {
  c.lineWidth = 1.8
  c.strokeStyle = "#ffda96"
  c.beginPath()
  c.moveTo(24, 16)
  c.quadraticCurveTo(144, 58, 264, 16)
  c.stroke()
  for (let i = 0; i < 13; i++) {
    const x = 36 + i * 18,
      y = 16 + 21 * (1 - ((x - 144) / 120) ** 2)
    c.save()
    c.translate(x, y)
    c.rotate(Math.atan(((144 - x) * 42) / 14400))
    c.fillStyle = ["#f66959", "#ffbd4b", "#50cbbd", "#f494c1"][i % 4]
    c.beginPath()
    c.moveTo(-7, 0)
    c.lineTo(7, 0)
    c.lineTo(1, 13)
    c.quadraticCurveTo(0, 15, -1, 13)
    c.fill()
    tools(c).line("#fff4c980", 1.5, -4, 2, 4, 2)
    c.restore()
  }
}

export function stove(c: Pen) {
  prepare(c, 124, 55)
  const { wash, box, oval, shade } = tools(c)
  shade(74, 50, 50, 5)
  box("#236279", 28, 14, 92, 37, 8)
  box(wash(13, 29, "#aee6c4", "#42aaa2"), 28, 12, 92, 31, 7)
  for (const x of [36, 112]) oval("#ffcd65", x, 43, 3, 3)
  box(wash(18, 12, "#fabe7b", "#90403e"), 2, 18, 45, 12, 6)
  oval("#271e36", 74, 25, 38, 21)
  oval(wash(0, 42, "#fae5c9", "#9b8596"), 74, 21, 38, 21)
  oval(wash(2, 37, "#211a33", "#57435c"), 74, 21, 35, 19)
}

export function pastry(c: Pen, shape: number, finish: import("../cakeArt").Finish) {
  prepare(c, 48, 40)
  const { wash, oval, line } = tools(c)
  const [edge, top, base] = {
    iron: ["#2a1a38", "#ab96a9", "#51425c"],
    raw: ["#a76e42", "#fff7dc", "#ecb577"],
    golden: ["#ab452b", "#ffe995", "#f58028"],
    burnt: ["#331732", "#99503a", "#59283a"],
  }[finish]
  const path = new Path2D(
    [
      "M4 7 Q2 19 4 30 L14 24 C26 37 45 29 45 18 C45 8 27 1 14 13Z",
      "M21 5 Q24 -1 27 5 L32 13 L42 14 Q47 15 43 19 L35 25 L36 34 Q36 38 31 35 L24 31 L16 35 Q11 38 12 33 L13 25 L5 19 Q1 15 6 14 L16 13Z",
      "M24 9 C9 -7 -9 14 24 36 C57 14 39 -7 24 9",
    ][shape],
  )
  c.save()
  c.translate(0, 3)
  c.fillStyle = edge
  c.fill(path)
  c.restore()
  c.fillStyle = wash(4, 29, top, base)
  c.fill(path)
  if (!shape) {
    oval(edge, 36, 16, 2, 2)
    line(base, 2, 22, 14, 25, 18, 22, 22)
  } else oval(top, shape === 1 ? 22 : 14, shape === 1 ? 14 : 10, 2, 3, -2.4)
}

export function gardenPlant(c: Pen, stage: Stage, flower: Flower, pot: Pot, small: boolean) {
  prepare(c, 80, 104)
  if (stage === "seed" && small) return sprite(c, "star", 40, 60, 79)
  const { box, wash, oval, line, shade } = tools(c)
  const ceramic = { peach: "#ed776a", sea: "#4da8b4", honey: "#eda337" }[pot]
  shade(40, 98, 34, 5)
  box(wash(70, 29, ceramic, "#8d4745"), 16, 68, 48, 31, 11)
  oval(ceramic, 40, 70, 30, 10)
  oval("#ffddaf", 40, 67, 30, 9)
  oval("#835143", 40, 67, 26, 7)
  oval("#ffc59e", 22, 85, 1.4, 6, -0.14)
  for (const x of [36, 44]) oval("#ffefc2", x, 86, 3.7, 7, x < 40 ? -0.6 : 0.6)
  if (stage === "seed") return sprite(c, "star", 40, 31, 52)
  if (stage === "soil") return oval("#ffca63", 40, 66, 7, 3)
  const sprout = stage === "sprout"
  line("#397956", 4, 40, 68, 38, 55, 40, sprout ? 51 : 32)
  oval("#6db76e", 29, 51, 13, 6, 0.53)
  oval("#48935c", 50, 55, 14, 6, -0.5)
  line("#b9e098", 1, 21, 47, 36, 55)
  line("#a3d999", 1, 42, 59, 58, 51)
  if (sprout) return
  const color = { sun: "#ffba39", heart: "#f87385", paw: "#fa9bb2", cloud: "#efa1c5" }[flower]
  if (stage === "bud") {
    oval(wash(16, 28, "#fff3b5", color), 40, 31, 11, 14)
    oval("#569960", 40, 42, 9, 4)
  } else sprite(c, { sun: "star", heart: "heart", paw: "pink", cloud: "cloud" }[flower], 40, 25, 51)
}

export function gardenVisitor(c: Pen, butterfly: boolean) {
  prepare(c, 48, 40)
  sprite(c, butterfly ? "butterfly" : "bird", 24, 20, 43)
}

// Static sets share the furniture, light and camera height of the memory scenes.
// Work in logical units so the touch areas stay identical in both modes.
function prepare(c: Pen, w: number, h: number) {
  c.setTransform(c.canvas.width / w, 0, 0, c.canvas.height / h, 0, 0)
  c.clearRect(0, 0, w, h)
}

function books(c: Pen) {
  c.save()
  c.translate(56, -3)
  shelf(c)
  c.restore()
}

export function friends(c: Pen) {
  prepare(c, 192, 100)
  studio(c, false)
  c.save()
  c.translate(55, 0)
  windowView(c, false, false)
  c.restore()
  books(c)
  sprite(c, "plant", 18, 51, 49)
  rug(c)
}

export function rest(c: Pen, weather: Sky) {
  prepare(c, 192, 128)
  c.save()
  c.translate(0, -14)
  studio(c, weather.rain || weather.light === "night")
  c.restore()
  const { box, wash, line, shade } = tools(c)
  box(wash(55, 73, "#c77857", "#efb373", "#ffdb9c"), 0, 55, 192, 73)
  for (let i = 0; i < 6; i++) {
    const y = 55 + i * 9 + i * i * 0.6
    line("#a85a4a77", 0.6, 0, y, 192, y)
    line("#ffedb088", 0.6, 0, y + 0.75, 192, y + 0.75)
    for (let j = 0; j < 4; j++) {
      const x = 12 + j * 56 + (i % 2) * 28
      line("#a85a4a66", 0.6, x, y, x + (x - 96) * 0.04, y + 9.6 + i * 1.2)
      line("#bd735435", 0.55, x + 4, y + 4, x + 19, y + 4)
    }
  }
  c.save()
  c.translate(-5, -10)
  windowView(c, weather.rain || weather.light === "night", false)
  c.restore()
  books(c)
  shade(27, 76, 44, 8)
  shade(144, 78, 39, 7)
}

export function work(c: Pen, job: number, front: boolean) {
  prepare(c, 192, 104)
  const { oval, box, wash, line, shade } = tools(c)
  if (front) {
    if (job === 0) {
      box(wash(72, 32, "#ffcf87", "#dc8b57", "#efac79"), 0, 72, 192, 32)
      for (const y of [74, 88, 102]) line("#a1564988", 0.7, 0, y, 192, y)
      shade(93, 87, 35, 8)
      oval("#fff4d4", 93, 85, 30, 7)
      oval("#efc9aa", 93, 85, 26, 5)
      sprite(c, "plant", 17, 76, 36)
      box("#95563c", 151, 78, 26, 17, 2)
      box("#fceabe", 153, 79, 22, 14, 1)
      for (let y = 82; y < 92; y += 4) line("#b96a4f", 0.8, 156, y, 169, y)
    } else if (job === 2) {
      shade(96, 97, 60, 8)
      oval(wash(60, 41, "#38a7bf", "#8adbe5", "#3784a8"), 96, 78, 56, 23)
      oval("#ddfcff", 96, 71, 59, 12)
      oval("#6fbee0", 96, 70, 56, 10)
      for (let i = 0; i < 12; i++) oval("#f1fdff", 46 + i * 9, 73 + Math.sin(i) * 3, 7, 6 - (i % 3))
    } else if (job === 3) {
      for (const x of [7, 185])
        for (const y of [8, 96])
          line("#fff4da", 1.7, x + (x < 96 ? 13 : -13), y, x, y, x, y + (y < 52 ? 12 : -12))
    }
    return
  }
  if (job === 4) {
    box(wash(0, 48, "#82c5e7", "#fff7bf"), 0, 0, 192, 104)
    oval("#fff5b3", 144, 15, 10, 10)
    for (const x of [16, 54, 83, 121, 180]) oval("#93c481", x, 42, 30, 18)
    box(wash(30, 74, "#88bd63", "#d0df76"), 0, 32, 192, 72)
    box(wash(32, 72, "#bc815a", "#ffcf98"), 19, 32, 154, 72, 4)
    for (const x of [4, 188]) for (const y of [43, 74, 101]) sprite(c, "plant", x, y, 22)
    return
  }
  if (job === 2) {
    box(wash(0, 104, "#85ced7", "#d7f7ed", "#83b5bd"), 0, 0, 192, 104)
    for (let x = 0; x < 192; x += 16) line("#eaffff77", 0.8, x, 0, x, 104)
    for (let y = 0; y < 104; y += 16) line("#eaffff77", 0.8, 0, y, 192, y)
    sprite(c, "plant", 22, 73, 40)
    sprite(c, "towel", 166, 72, 37)
    return
  }
  if (job === 3) {
    box(wash(0, 104, "#514078", "#c595ba", "#86669b"), 0, 0, 192, 104)
    for (let i = 0; i < 23; i++) oval("#ffedb0", (i * 71) % 192, 8 + ((i * i) % 62), 1, 1)
    oval("#f3c5b8", 96, 88, 66, 14)
    for (const x of [18, 176]) sprite(c, "plant", x, 62, 42)
    return
  }
  c.save()
  c.scale(1, 1.05)
  studio(c, false)
  c.restore()
  if (job === 5) {
    for (const x of [36, 96, 156]) {
      shade(x, 91, 29, 6)
      box(wash(26, 66, "#ffcf80", "#b9653f"), x - 27, 26, 54, 66, 5)
      box(wash(32, 52, "#643744", "#af6955"), x - 23, 32, 46, 53, 6)
      oval("#ffbb92", x, 83, 23, 5)
    }
  } else {
    windowView(c, false, false)
    books(c)
    if (job === 1) rug(c)
  }
}

export function decor(c: Pen, id: Item, front: boolean, sample: boolean) {
  const bed = isBasket(id)
  const w = bed || sample ? 56 : 156,
    h = bed || sample ? 36 : 32
  prepare(c, w, h)
  const { oval, box, wash, line } = tools(c)
  if (bed) {
    const tint = { wicker: "#b5603e", berry: "#c94754", whale: "#3e7daa", moon: "#685785" }[id]
    if (!front) {
      box(wash(6, 26, "#ffd5a4", tint), 3, 8, 50, 23, 9)
      oval(tint, 28, 12, 25, 9)
      oval("#ffae98", 28, 14, 22, 6)
    }
    box(wash(20, 13, "#ffbc86", tint), 5, 20, 46, 13, 6)
    for (let x = 8; x < 50; x += 4) line(tint, 0.8, x, 22, x + 1, 30)
    box(tint, 3, 19, 50, 4, 2)
    if (id !== "wicker")
      sprite(c, id === "berry" ? "flower" : id === "whale" ? "fishspotblue" : "moon", 28, 25, 14)
    return
  }
  const tint = { blue: "#6194ce", daisy: "#64b297", koi: "#459eb1", stars: "#675695" }[id]
  oval("#75434566", w / 2, h * 0.58, w * 0.495, h * 0.41)
  oval(tint, w / 2, h * 0.5, w * 0.49, h * 0.43)
  oval("#fff3c4", w / 2, h * 0.49, w * 0.46, h * 0.39)
  oval(wash(2, h, "#ffffff55", tint), w / 2, h * 0.49, w * 0.45, h * 0.35)
  if (id !== "blue")
    for (const x of [0.22, 0.78])
      sprite(c, id === "daisy" ? "flower" : id === "koi" ? "fish" : "star", x * w, h * 0.48, 14)
}
