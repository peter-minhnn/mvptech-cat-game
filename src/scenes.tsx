import { useLayoutEffect, useRef } from "react"
import { ink, paper, pixels } from "./pixels"

// Scene units are virtual pixels. Keep the stage height fixed so a wider
// window reveals more of the neighbourhood instead of stretching the kitten.
export function Scene({ outside = false }: { outside?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = ref.current!
    const render = () => {
      const width = Math.round((270 * canvas.clientWidth) / Math.max(1, canvas.clientHeight))
      canvas.width = width
      canvas.height = 270
      const ctx = canvas.getContext("2d")!
      if (outside) drawStreet(ctx, width)
      else drawRoom(ctx, width)
    }
    const observer = new ResizeObserver(render)
    observer.observe(canvas)
    render()
    return () => observer.disconnect()
  }, [outside])
  return <canvas className="scene" aria-hidden ref={ref} />
}

function dice() {
  let seed = 73651
  return (n: number) => {
    seed = (seed * 16807) % 2147483647
    return Math.floor((seed / 2147483647) * n)
  }
}
function floor(ctx: CanvasRenderingContext2D, w: number, y: number, evening = false) {
  const { rect: r } = pixels(ctx),
    rnd = dice()
  const [gap, hi, lo, ...wood] = evening
    ? ["#302039", "#af6271", "#6a3a56", "#88475a", "#774357", "#905269"]
    : ["#ae7548", "#f5c386", "#bf8759", "#d9a36b", "#d19b65", "#e1ac74"]
  r(gap, 0, y, w, 270 - y)
  for (let j = y; j < 270; j += 10) {
    for (let i = -rnd(49); i < w; i += 53) {
      r(wood[rnd(3)], i, j, 52, 9)
      r(hi, i, j, 52)
      r(lo, i + 4 + rnd(15), j + 4, 3 + rnd(14))
      r(lo, i + 33, j + 6, 9)
      r(hi, i + 24, j + 7, 8)
    }
  }
}
function plant(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, night = false) {
  const grid = pixels(ctx)
  const unit = (i: number) => Math.round(i * size)
  const r = (color: string, px: number, py: number, width: number, height: number) =>
    grid.rect(color, unit(px), unit(py), unit(px + width) - unit(px), unit(py + height) - unit(py))
  const e = (color: string, px: number, py: number, rx: number, ry: number) =>
    grid.ellipse(color, unit(px), unit(py), unit(rx), unit(ry))
  const [a, b, c, pot, rim] = night
    ? ["#192440", "#21516a", "#418694", "#8d4857", "#de795e"]
    : ["#3c704b", "#60924e", "#96c668", "#577bb8", "#779ad4"]
  ctx.save()
  ctx.translate(x, y)
  r(a, -1, -21, 2, 16)
  for (const [xx, yy] of [
    [-6, -17],
    [4, -18],
    [0, -22],
    [-4, -12],
    [6, -11],
  ]) {
    e(a, xx, yy, 4, 5)
    r(b, xx - 2, yy - 4, 4, 7)
    r(c, xx - 2, yy - 4, 2, 4)
    r(a, Math.min(0, xx), yy + 3, Math.abs(xx), 2)
  }
  r(pot, -6, -9, 12, 9)
  r(rim, -7, -10, 14, 3)
  ctx.restore()
}

export function drawRoom(ctx: CanvasRenderingContext2D, w: number) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  const center = Math.round(w / 2)
  const spread = Math.round(Math.min(112, w * 0.268))
  const win = center - spread - 22,
    shelf = center + spread - 20
  r("#e7a69e", 0, 0, w, 180)
  for (let i = 0; i < w; i += 16) {
    r("#e19c95", i, 0, 8, 180)
    for (let j = i % 32 ? 0 : 9; j < 180; j += 18) r("#f8c5b5", i + 5, j, 2, 2)
  }
  floor(ctx, w, 173)
  r("#ffdbad", 0, 169, w, 4)
  p("#fff0b447", [
    [win, 173],
    [win + 39, 173],
    [win + 82, 253],
    [win + 43, 253],
  ])
  ctx.save()
  ctx.translate(0, w < 185 ? 6 : 0)
  // A four-pane window, hills and a small plant on the sill.
  r("#985438", win, 60, 48, 61)
  r(paper, win + 1, 61, 46, 59)
  r("#9cd3eb", win + 4, 64, 40, 51)
  e("#fff6ad", win + 34, 72, 4, 5)
  r("#fffdf5", win + 7, 73, 13, 3)
  r("#fffdf5", win + 10, 71, 7, 3)
  for (let j = 0; j < 40; j++) {
    const hill = 94 + Math.round(Math.cos(j * 0.25) * 3)
    r("#91c57d", win + 4 + j, hill, 1, 115 - hill)
  }
  r("#75ab61", win + 4, 105, 40, 10)
  r(paper, win + 23, 62, 2, 54)
  r(paper, win + 2, 88, 43, 2)
  r("#b76e52", win - 2, 121, 52)
  r(paper, win - 2, 117, 52, 4)
  plant(ctx, win + 16, 117, 0.81)
  ctx.restore()
  // Shelf below the interactive pledge.
  r("#a0593a", shelf - 4, 120, 49, 3)
  const colors = ["#5278c4", "#f0c95c", "#ce5e49", "#548a52", "#8066b7"]
  colors.forEach((col, i) => {
    const x = shelf + i * 5,
      h = [12, 10, 14, 9, 12][i]
    r(col, x, 120 - h, 4, h)
    r(paper, x + 1, 122 - h, 2)
  })
  plant(ctx, shelf + 36, 120, 0.58)
  if (w >= 230) {
    const x = win - 41
    r("#945435", x - 5, 142, 50, 31)
    for (const j of [144, 157]) {
      r("#c67b50", x - 2, j, 44, 11)
      r("#673f39", x + 17, j + 4, 6, 2)
    }
    plant(ctx, x + 7, 142, 1.35)
    r("#f9db9a", x + 22, 137, 15, 5)
    r("#956451", x + 21, 136, 16)
    r("#dc6b59", x + 19, 132, 16, 4)
    // Wicker basket and a blanket.
    e("#9f5f44", shelf + 55, 168, 25, 12)
    e("#bd7a47", shelf + 55, 166, 25, 11)
    e("#78433a", shelf + 55, 163, 24, 7)
    e("#f5d2a0", shelf + 55, 163, 20, 5)
    r("#de826c", shelf + 55, 162, 17, 14)
    r(paper, shelf + 55, 171, 17, 2)
    r("#87453c", shelf + 66, 77, 26, 30)
    r("#ffe1ae", shelf + 68, 79, 22, 26)
    r("#a2d4d8", shelf + 70, 81, 18, 22)
    e("#ffe68e", shelf + 82, 87, 3, 3)
    p("#588856", [
      [shelf + 70, 103],
      [shelf + 70, 98],
      [shelf + 79, 91],
      [shelf + 88, 99],
      [shelf + 88, 103],
    ])
  }
}

export function drawStreet(ctx: CanvasRenderingContext2D, w: number) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx),
    rnd = dice()
  const center = Math.round(w / 2)
  const sky = ["#202148", "#28285a", "#31336c", "#3c4383", "#4b549a", "#6265a5", "#7c74b1", "#aa83b9"]
  sky.forEach((color, i) => r(color, 0, i * 17, w, 18))
  for (let i = 0; i < w * 0.24; i++) {
    const x = rnd(w),
      y = rnd(92)
    r("#ffeac7", x, y)
    if (i % 6 === 0) {
      r("#8ca9ec", x - 1, y, 3)
      r("#ffeba3", x, y - 1, 1, 3)
    }
  }
  const moon = Math.round(w * 0.68)
  e("#fff0ae", moon, 38, 12, 12)
  e(sky[2], moon + 5, 34, 11, 11)
  function cloud(x: number, y: number) {
    for (const [dx, dy, rad] of [
      [-20, 0, 7],
      [-11, -4, 10],
      [0, -6, 13],
      [15, -1, 9],
      [25, 1, 5],
    ]) {
      e("#706cb0", x + dx, y + dy, rad, Math.round(rad * 0.7))
      e("#494986", x + dx, y + dy + 2, rad + 1, Math.round(rad * 0.7))
    }
    r("#494986", x - 34, y + 2, 67, 3)
    r("#9390cd", x + 21, y + 6, 22)
  }
  for (let i = -50; i < w; i += 92) cloud(i + 20, 61 + rnd(14))
  cloud(moon - 36, 49)
  for (let i = 0; i < w; i += 2) {
    const y = Math.round(92 + Math.sin(i * 0.045) * 9 + Math.cos(i * 0.12) * 3)
    r("#474777", i, y, 2, 144 - y)
  }
  // Distant buildings and lighted windows.
  for (let i = -3; i < w;) {
    const size = 9 + rnd(18),
      y = 86 + rnd(32)
    r("#363866", i, y, size, 141 - y)
    r("#363866", i + 3, y - 3, size - 7, 4)
    for (let x = i + 2; x < i + size - 2; x += 5)
      for (let j = y + 3; j < 134; j += 7) r(rnd(4) ? "#505383" : "#eeb984", x, j, 2, 3)
    i += size + 1
  }
  for (let x = -28; x < w;) {
    const size = 24 + rnd(16),
      y = 102 + rnd(17)
    r("#242547", x, y, size, 150 - y)
    r("#363460", x + 2, y + 2, size - 4, 148 - y)
    r("#222346", x + size - 9, y - 13, 4, 14)
    p("#212342", [
      [x - 2, y + 1],
      [x + 4, y - 9],
      [x + size - 6, y - 9],
      [x + size + 2, y + 1],
    ])
    r("#6873a0", x + 4, y - 10, size - 10)
    for (let j = x + 4; j < x + size - 6; j += 10) {
      r(ink, j - 1, y + 5, 8, 11)
      const on = rnd(3)
      r(on ? "#f9a274" : "#485683", j, y + 6, 6, 9)
      if (on) r("#ffdd91", j, y + 6, 6, 5)
      r("#573551", j + 3, y + 6, 1, 9)
      r("#573551", j, y + 10, 6)
    }
    x += size + 1
  }
  r("#293a64", 0, 143, w, 45)
  r("#586ca3", 0, 143, w, 2)
  for (let i = 0; i < w * 1.7; i++) {
    const x = rnd(w),
      y = 146 + rnd(40)
    r(["#414f80", "#50699c", "#637ebb", "#364d7e", "#98829b"][rnd(5)], x, y, 2 + rnd(9))
  }
  for (let i = 0; i < w; i += 36)
    for (let j = 0; j < 10; j++) r(j < 4 ? "#ffbf81" : "#b78485", i + rnd(7), 145 + 2 * j, 1 + rnd(7))
  for (let i = 0; i < w / 15; i++) {
    const x = rnd(w),
      y = 149 + rnd(26)
    e("#809ada", x, y, 6, 1)
    r("#384774", x - 4, y, 9)
  }
  // Low garden wall and foreground boards.
  r("#1b203e", 0, 177, w, 7)
  r("#686089", 0, 177, w, 2)
  floor(ctx, w, 184, true)
  const lightX = Math.round(w * 0.225)
  r("#1c1e34", lightX - 2, 88, 5, 90)
  r("#70506b", lightX + 1, 90, 1, 84)
  r("#1c1e34", lightX - 5, 174, 11, 5)
  for (const size of [32, 24, 16]) e("#ffc57512", lightX, 83, size, size)
  r("#2a203e", lightX - 8, 74, 17, 21)
  r("#ffd577", lightX - 6, 76, 13, 16)
  r("#fff4b3", lightX - 4, 78, 9, 11)
  r("#b05849", lightX - 7, 76, 2, 17)
  r("#b05849", lightX + 5, 76, 2, 17)
  r("#2a203e", lightX - 10, 73, 21, 3)
  r("#2a203e", lightX - 5, 70, 11, 3)
  r("#2a203e", lightX - 1, 66, 3, 5)
  // Bushes frame the view, with hydrangea clusters and broad leaves.
  for (const side of [1, -1]) {
    ctx.save()
    if (side < 0) {
      ctx.translate(w, 0)
      ctx.scale(-1, 1)
    }
    const edge = Math.min(Math.max(w * 0.22, 12), center - 44)
    for (let x = 0; x < edge; x += 4) {
      const y = 90 + Math.round((74 * x) / edge) + rnd(13)
      r("#1b2747", x, y, 6, 181 - y)
      for (let j = 0; j < 6; j++) {
        const dx = x + rnd(14) - 6,
          dy = y + rnd(22) - 11
        e("#284366", dx, dy, 7, 6)
        e("#366079", dx, dy - 3, 6, 3)
        r("#5b9197", dx + 1, dy - 6, 3)
      }
    }
    for (let i = 0; i < edge / 3; i++) {
      const x = rnd(edge),
        y = 148 + rnd(31)
      e("#223354", x, y, 9, 10)
      e("#2a5968", x + 3, y - 4, 7, 5)
      r("#4f8a86", x + 5, y - 8, 4, 2)
      if (i % 2 === 0) {
        const petal = side === 1 ? "#b888c4" : "#818ae1"
        for (let j = 0; j < 6; j++) {
          const xx = x + rnd(11) - 4,
            yy = y - rnd(10)
          r(petal, xx, yy, 3, 5)
          r(petal, xx - 1, yy + 1, 5, 3)
          r("#ffcda6", xx + 1, yy + 1, 2)
        }
      }
    }
    if (w > 260) plant(ctx, Math.round(w * 0.12), 208, 2, true)
    ctx.restore()
  }
}
