import type { Object3D } from "three"
import type { Art } from "./art"
import { dish, plant } from "./room"
import { yarn } from "./yarn"
import { coats } from "../coats"
import { scratchPost } from "./interior"
import { extra } from "./extras"
import { sandTray } from "./sandTray"

function clump(a: Art, parent: Object3D) {
  a.oval(parent, "#945038", 0, -11, 0, 32, 14, 17)
  a.oval(parent, "#b76943", 2, 2, 4, 24, 13, 15)
  a.oval(parent, "#c67b4b", -2, 15, 3, 14, 10, 11).rotation.z = -0.32
  a.oval(parent, "#f6c18a", -8, 18, 12, 3.5, 1.5, 1)
}

export function prop(a: Art, parent: Object3D, name: string) {
  if (name.startsWith("sand-")) return sandTray(a, parent, Number(name.slice(5)))
  if (name === "bowl") name = "bowl-red-full"
  if (name === "fish") name = "fishstripered"
  if (name.startsWith("bowl")) {
    const water = name.includes("blue")
    const amount = name.endsWith("full")
      ? 1
      : name.endsWith("half")
        ? 0.48
        : name.endsWith("low")
          ? 0.18
          : 0
    const bowl = dish(a, parent, water, amount > 0, amount)
    bowl.scale.setScalar(4.2)
    bowl.position.set(56, 28, 0)
    return
  }
  if (name === "ball" || name.startsWith("wool-")) {
    const ball = yarn(a, parent, coats.find((coat) => name === "wool-" + coat))
    ball.position.set(56, 56, 0)
    ball.scale.setScalar(49)
    return
  }
  const tool = a.group(parent, 56, 56, 0)
  if (name === "floor-poop") {
    a.shadow(tool, 0, -22, -20, 78, 14)
    return clump(a, tool)
  }
  if (name === "floor-pee" || name === "floor-damp") {
    const wet = name === "floor-pee"
    for (const [x, y, w, h] of [[-11, -4, 35, 17], [19, 4, 25, 14], [37, -18, 6, 3], [-35, 18, 5, 3]]) {
      a.oval(tool, wet ? "#c77b2b" : "#a76948", x, y - 1, 0, w, h, 1, 24)
      a.oval(tool, wet ? "#f5ca5d" : "#efac74", x, y, 2, w - 1, h - 1, 1, 24)
    }
    a.oval(tool, "#fff7d5", -20, 4, 4, 10, 1.6, 1)
    a.oval(tool, "#fff7d5", 17, 11, 4, 6, 1.2, 1)
    return
  }
  if (extra(a, tool, name)) return
  if (name === "pot") {
    tool.rotation.x = 0.35
    for (const s of [-1, 1])
      a.tube(
        tool,
        "#a23e36",
        [
          [s * 32, 9, 0],
          [s * 49, 11, 0],
          [s * 47, -1, 0],
          [s * 32, -5, 0],
        ],
        4,
      )
    a.pot(tool, "#e45642", 0, -4, 0, 38, 33, 48)
    a.pot(tool, "#fff2cf", 0, 19, 0, 40, 40, 6)
    a.pot(tool, "#84393c", 0, 22, 0, 35, 35, 1)
    a.pot(tool, "#ffc059", 0, 23, 0, 31, 31, 1)
    for (const s of [-1, 1]) a.oval(tool, "#ffefd1", s * 5, -2, 37, 6, 11, 2).rotation.z = -s * 0.59
    return
  }
  if (name === "chicken") {
    tool.rotation.z = -0.73
    a.pot(tool, "#ffedce", 0, -26, 0, 8, 6, 33)
    for (const s of [-1, 1]) a.oval(tool, "#ffedce", s * 6, -40, 0, 8, 8, 8)
    a.oval(tool, "#d46b34", 0, 12, 0, 29, 35, 24)
    a.oval(tool, "#ffa455", -2, 16, 2, 28, 31, 24)
    a.oval(tool, "#ffda8c", -11, 28, 21, 6, 3, 2).rotation.z = 0.5
    return
  }
  if (name === "jug") {
    tool.rotation.x = 0.26
    a.tube(
      tool,
      "#27887d",
      [
        [19, 18, 0],
        [44, 15, 0],
        [42, -7, 0],
        [20, -17, 0],
      ],
      6,
    )
    a.tube(
      tool,
      "#45b3a5",
      [
        [-18, -17, 0],
        [-34, 3, 0],
        [-44, 28, 0],
      ],
      7,
    )
    a.oval(tool, "#ffb542", -44, 28, 0, 12, 6, 11).rotation.z = 0.44
    a.pot(tool, "#48baab", 3, -7, 0, 24, 30, 53)
    a.pot(tool, "#89dac3", 3, 20, 0, 26, 26, 6)
    a.pot(tool, "#216a78", 3, 23, 0, 20, 20, 1)
    for (let i = 0; i < 5; i++)
      a.oval(tool, "#fff1ca", 3 + Math.cos(i * 1.257) * 9, -7 + Math.sin(i * 1.257) * 9, 27, 6, 6, 3)
    a.oval(tool, "#ffb343", 3, -7, 30, 6, 6, 4)
    return
  }
  if (name === "towel") {
    tool.rotation.x = 0.26
    tool.rotation.y = -0.2
    for (const y of [-13, 9]) {
      const fabric = y < 0 ? "#569fc9" : "#80d6dc"
      a.box(tool, fabric, 0, y, 0, 72, 21, 50)
      for (const s of [-1, 1]) {
        a.pot(tool, fabric, s * 36, y, 0, 10.5, 10.5, 50).rotation.x = Math.PI / 2
        a.box(tool, "#fff4cc", s * 23, y, 0, 7, 22, 51)
      }
    }
    return
  }
  if (name === "shower") {
    a.tube(
      tool,
      "#4685ad",
      [
        [30, -41, 0],
        [29, 11, 0],
        [12, 32, 0],
        [-13, 28, 0],
      ],
      7,
    )
    a.oval(tool, "#7bc6df", 30, -17, 0, 11, 32, 10)
    const spout = a.group(tool, -15, 26, 2)
    spout.rotation.z = -0.35
    a.oval(spout, "#63b3d7", 0, 0, 0, 30, 15, 20)
    a.oval(spout, "#f4ffff", 0, -7, 4, 30, 7, 20)
    for (const x of [-18, 0, 18])
      for (const y of [-24, -42]) a.oval(spout, "#399cdb", x, y, 0, 3.5, 7, 4)
    return
  }
  if (name === "dryer") {
    tool.rotation.z = 0.15
    a.oval(tool, "#c74f50", 14, -16, 0, 11, 34, 12).rotation.z = 0.16
    a.oval(tool, "#ffcb67", 12, -20, 12, 5, 8, 3)
    a.pot(tool, "#853658", -28, 16, 0, 21, 14, 37).rotation.z = -Math.PI / 2
    a.oval(tool, "#ff7968", 9, 16, 0, 39, 26, 26)
    a.oval(tool, "#ffcd8e", 17, 16, 23, 16, 16, 5)
    for (const x of [9, 17, 25]) a.oval(tool, "#a4494c", x, 16, 28, 2.4, 10, 1)
    return
  }
  if (name === "bird") {
    a.oval(tool, "#f1a04b", 0, -5, 0, 36, 31, 24)
    a.oval(tool, "#ffe6ab", 6, -14, 6, 27, 22, 20)
    a.oval(tool, "#b56638", -17, -8, 17, 20, 14, 8).rotation.z = 0.35
    a.oval(tool, "#ffad57", 12, 15, 3, 26, 24, 24)
    a.oval(tool, "#ef603c", 37, 11, 10, 12, 5, 9)
    a.oval(tool, "#34202e", 20, 16, 25, 6, 7, 4)
    a.oval(tool, "#fff6d3", 18, 19, 29, 2, 2, 1)
    for (const x of [-12, 9]) a.oval(tool, "#e6672e", x, -36, 9, 8, 4, 5)
    return
  }
  if (name === "seeds") {
    a.box(tool, "#ed9250", 0, 0, 0, 73, 87, 17)
    a.box(tool, "#ffcb66", 0, 1, 9, 68, 67, 2)
    a.oval(tool, "#fff0be", 0, 0, 11, 27, 27, 3)
    a.pot(tool, "#438f55", 0, -5, 17, 2, 2, 22)
    for (const s of [-1, 1])
      a.oval(tool, "#70ac4a", s * 9, 7 + s * 4, 17, 12, 6, 3).rotation.z = s * 0.62
    return
  }
  if (name === "soap") {
    a.oval(tool, "#ed7662", 0, -9, 0, 44, 24, 21)
    a.oval(tool, "#ffb585", 0, -2, 0, 44, 24, 21)
    for (const x of [-26, -7, 18, 27]) a.oval(tool, "#ecfcff", x, 24 + Math.sin(x) * 9, 8, 11, 11, 11)
    return
  }
  if (name === "rope") {
    tool.position.y = 5
    scratchPost(a, tool)
    return
  }
  if (name === "plant") {
    tool.position.y = 8
    tool.scale.setScalar(4.3)
    plant(a, tool, 0, 0, 0)
    return
  }
  if (name === "pillow" || name === "basket") {
    if (name === "basket") {
      a.pot(tool, "#bb733d", 0, -9, 0, 50, 38, 39)
      a.pot(tool, "#f0a359", 0, 9, 0, 52, 52, 7)
      tool.rotation.x = 0.3
    }
    a.oval(tool, "#f08a74", 0, 0, 0, 46, 23, 26)
    a.oval(tool, "#ffb68b", 0, 7, 1, 46, 21, 26)
    a.oval(tool, "#d87560", 0, 8, 27, 3.4, 2.8, 2)
    return
  }
  if (name === "box") {
    a.box(tool, "#b87548", 0, -5, 0, 82, 50, 30)
    a.box(tool, "#efac66", 0, -3, 16, 81, 45, 3)
    for (const side of [-1, 1]) {
      a.box(tool, "#df9751", side * 46, 15, -8, 18, 5, 20).rotation.z = -side * 0.65
      a.oval(tool, "#994928", side * 5, 0, 19, 2.2, 2.6, 1)
    }
    a.box(tool, "#348e83", 0, 17, 18, 86, 9, 6)
    a.box(tool, "#63b8a6", 0, 21, 19, 86, 2, 6)
    a.box(tool, "#ffda90", 0, -25, 19, 13, 9, 1)
    a.oval(tool, "#994928", 0, -7, 19, 5, 4, 1)
    a.oval(tool, "#994928", 0, 2, 19, 2.2, 2.6, 1)
    return
  }
  if (name === "plume") {
    const feathers = ["#22ada1", "#ef5160", "#ffac39"]
    for (const i of [-1, 1, 0]) {
      const feather = a.group(tool, 0, 24, i ? 0 : 9)
      feather.rotation.z = i * 0.71
      a.oval(feather, feathers[i + 1], 0, -33, 0, 12, i ? 31 : 39, 6)
      a.oval(feather, "#ffe5b8", 0, -29, 5.4, 1.1, 23, 1)
    }
    a.oval(tool, "#9b3656", 0, 30, 20, 12, 15, 9)
    a.oval(tool, "#ffbf35", 0, 29, 27, 9, 9, 6)
    a.oval(tool, "#fff0bd", -3, 32, 33, 2, 2, 1)
    return
  }
  if (name === "bug") {
    for (const side of [-1, 1])
      a.oval(tool, "#a6deff", side * 26, 14, 0, 23, 14, 8).rotation.z = side * 0.5
    a.oval(tool, "#663966", 0, 5, 2, 17, 24, 17)
    for (const side of [-1, 1]) a.oval(tool, "#fff2cd", side * 7, 13, 17, 3, 4, 3)
    a.oval(tool, "#ffc42f", 0, -16, 8, 22, 21, 16)
    a.oval(tool, "#fff6af", -6, -11, 22, 7, 6, 3)
    return
  }
  if (name.startsWith("fish")) {
    const warm = name.endsWith("red"),
      tone = warm ? "#ef5c42" : "#4172ca"
    for (const side of [-1, 1]) a.oval(tool, tone, -38, side * 9, 0, 10, 21, 5).rotation.z = side * 0.5
    a.oval(tool, tone, 6, 0, 2, 39, 26, 17)
    a.oval(tool, warm ? "#ffbd57" : "#51c9c5", 7, -7, 5, 35, 20, 14)
    if (name.includes("stripe")) {
      for (const i of [-12, 4]) a.oval(tool, "#fff4da", i, 0, 6, 4.2, 24, 14)
    } else {
      for (const i of [-1, 0, 1]) a.oval(tool, "#ffebcd", -5 + i * 12, 7 - i * i * 12, 19, 5, 5, 2)
    }
    a.oval(tool, "#3a253a", 25, 5, 17, 6, 7, 4)
    a.oval(tool, "#ffffff", 23, 8, 21, 2, 2, 1)
    return
  }
  const ivory = "#fff1c9",
    red = "#e85143",
    gold = "#ffb93c"
  if (name === "water") {
    tool.rotation.z = -0.18
    a.tube(
      tool,
      "#2776bd",
      [
        [17, 18, 0],
        [37, 15, 0],
        [39, -9, 0],
        [22, -21, 0],
      ],
      5,
    )
    a.pot(tool, "#388ed5", 0, -6, 0, 20, 28, 58)
    a.oval(tool, "#68c3ee", 0, 22, 0, 20, 12, 20)
    a.pot(tool, "#acf0ff", 0, 32, 0, 12, 12, 13)
    a.pot(tool, "#235396", 0, 41, 0, 13, 13, 7)
    a.pot(tool, "#77d8fc", 0, -31, 0, 28, 26, 10)
    a.oval(tool, ivory, 0, -6, 24, 7, 10, 2)
    a.oval(tool, "#c7f3ff", -14, 5, 18, 2.4, 11, 3)
    return
  }
  if (name === "food") {
    tool.rotation.z = 0.17
    a.pot(tool, red, 0, 0, 0, 30, 35, 69).scale.z = 19
    a.box(tool, "#f89958", 0, 36, 0, 61, 8, 24)
    a.oval(tool, ivory, 0, 2, 17, 21, 21, 3)
    a.oval(tool, red, 0, -3, 20, 10, 8, 2)
    for (const i of [-1, 0, 1]) a.oval(tool, red, i * 9, 9 - i * i * 3, 20, 3.8, 4, 2)
    return
  }
  const brush = name === "brush"
  const scoop = name === "litter" || name === "litter-full"
  tool.rotation.z = scoop ? -0.55 : 0.55
  const metal = scoop ? "#3db5a0" : brush ? "#ed6658" : "#91b6d3"
  a.oval(tool, brush ? gold : red, -21, 0, 0, 31, 8, 7)
  a.oval(tool, ivory, -40, 1, 6, 3, 3, 1)
  a.oval(tool, metal, 19, 0, 0, 28, brush ? 22 : 19, 9)
  if (name === "litter-full") {
    const load = a.group(tool, 19, 0, 16)
    load.rotation.z = 0.55
    load.scale.setScalar(0.53)
    clump(a, load)
  }
  if (brush || scoop) {
    for (let i = -2; i <= 2; i++) {
      if (scoop) a.oval(tool, "#196859", 20 + i * 8, 0, 8, 2.25, 11 - i * i, 1.35)
      else
        for (let j = -1; j <= 1; j++)
          a.oval(tool, ivory, 19 + i * 8, j * 9, 9 - i * i * 0.55, 2.85, 3.3, 5)
    }
  } else {
    a.oval(tool, "#deeffb", 19, 0, 7, 23, 14, 3)
    if (name === "loaded")
      for (let i = 0; i < 15; i++)
        a.oval(
          tool,
          i % 2 ? "#ad532a" : "#d98239",
          19 + Math.sin(i * 2.4) * Math.sqrt(i) * 5,
          Math.cos(i * 2.4) * Math.sqrt(i) * 3,
          14 - i * 0.25,
          4.7,
          4,
          4,
        )
  }
}
