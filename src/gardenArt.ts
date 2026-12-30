import { ink, paper, pixels } from "./pixels"

export function drawGarden(ctx: CanvasRenderingContext2D, w: number) {
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  // The garden is a close view through the open window. Draw the scenery only on resize.
  r("#85cae9", 0, 0, w, 270)
  for (const [i, color] of ["#95d5ed", "#a3dff2", "#b9e9f7", "#d5f1f1"].entries()) {
    const y = 62 + i * 31
    r(color, 0, y, w, 34)
    for (let x = 0; x < w; x += 3) r(color, x, y - 1, 1, 1)
  }
  const sun = w * 0.68
  e("#ffe294", sun, 89, 21, 21)
  e("#fff2a8", sun, 87, 19, 19)
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4
    r("#fff9c9", sun + Math.cos(angle) * 26, 88 + Math.sin(angle) * 26, 3, 3)
  }
  for (let i = 0; i < Math.ceil(w / 124); i++) {
    const x = (i * 124 + w * 0.15) % w,
      y = 87 + (i % 3) * 19
    for (const [j, c] of ["#caeaf2", paper].entries()) {
      e(c, x, y + 4 - j * 2, 29, 5)
      e(c, x - 7, y - j * 2, 12, 10)
      e(c, x + 6, y + 1 - j * 2, 8, 7)
    }
    r(paper, x + 17, y + 11, 14, 2)
  }
  for (let x = 0; x < w; x++) {
    r("#6ebaa6", x, 150 + 13 * Math.cos(x / 25), 50)
    r("#94d080", x, 159 + 9 * Math.sin(x / 20), 54)
  }
  for (let i = 0; i < w / 34; i++) {
    const x = i * 34 - 8,
      y = 160 + ((i * 13) % 19)
    const roof = ["#c5655c", "#587093", "#e28c55"][i % 3]
    r("#ffe3b7", x, y, 30, 40)
    r("#d19271", x + 19, y - 15, 5, 14)
    r("#8b5d64", x + 18, y - 16, 7, 3)
    p(roof, [
      [x - 3, y],
      [x + 5, y - 11],
      [x + 25, y - 11],
      [x + 33, y],
    ])
    r("#805b6c", x - 2, y, 34, 2)
    for (const a of [5, 18]) {
      r(paper, x + a - 1, y + 5, 9, 12)
      r("#6390a9", x + a, y + 6, 7, 10)
      r(paper, x + a, y + 10, 7)
    }
  }
  for (let x = 0; x < w + 14; x += 13) {
    const y = 196 + Math.round(Math.sin(x / 11) * 7)
    e("#367c67", x, y + 7, 16, 18)
    e("#60aa6d", x, y + 3, 14, 13)
    e("#89c86d", x - 3, y - 3, 8, 6)
    r("#b9dc71", x - 7, y - 7, 6, 2)
    r(x % 2 ? "#ffe16c" : "#fff5cc", x + 1, y - 3, 3, 3)
  }
  const sides = Math.min(39, Math.round(w * 0.096))
  for (const s of [-1, 1]) {
    ctx.save()
    ctx.translate(s === 1 ? 0 : w, 0)
    ctx.scale(s, 1)
    // Painted frame and pulled-back gingham curtains.
    r("#905044", 0, 0, sides, 224)
    r("#f0ad73", 0, 0, sides - 2, 222)
    r("#ffdec0", sides - 5, 0, 3, 220)
    r("#995748", sides - 9, 0, 1, 218)
    for (let y = 0; y < 216; y++) {
      const span = Math.round(3 + sides * 1.26 * Math.pow(Math.abs(115 - y) / 116, 1.42))
      r("#8f4855", 0, y, span + 2)
      r(y % 14 < 6 ? "#f39486" : "#ffc1a1", 0, y, span)
      for (let x = 2; x < span - 3; x += 10) r(y % 14 < 6 ? "#dc726c" : "#ee9282", x, y, 4)
      r("#ffe4bb", span - 2, y, 2)
    }
    r(ink, 0, 109, 11, 10)
    r("#ffbf4e", 0, 111, 9, 6)
    r("#fff08f", 0, 111, 9, 2)
    ctx.restore()
  }
  r("#884638", 0, 0, w, 13)
  r("#ffde9e", 0, 1, w, 8)
  r("#d48354", 0, 8, w, 4)
  // Hanging vines, with three stems above the dew.
  for (let x = 0; x < w; x++) {
    const y = 11 + 5 * Math.cos(x / 21)
    r("#375854", x, y, 1, 2)
    if (x % 9 === 1) {
      const l = x % 2 ? 1 : -1
      p("#28584d", [
        [x, y],
        [x + 8 * l, y + 5],
        [x + 6 * l, y + 14],
        [x - 2 * l, y + 8],
      ])
      p(x % 3 ? "#70b668" : "#448762", [
        [x, y + 1],
        [x + 7 * l, y + 6],
        [x + 6 * l, y + 12],
        [x - l, y + 7],
      ])
      r("#bce070", x + 3 * l, y + 6, 2, 3)
    }
    if (x % 53 === 19) {
      for (const d of [-3, 3]) {
        e(paper, x + d, y + 1, 3, 3)
        e(paper, x, y + 1 + d, 3, 3)
      }
      e("#ffaa4a", x, y + 1, 3, 3)
    }
  }
  for (const i of [-1, 0, 1]) {
    const x = w / 2 + i * Math.min(w * 0.275, 98),
      y = i === 0 ? 44 : 34
    r("#376850", x, 13, 2, y - 12)
    for (const s of [-1, 1]) {
      const base = y - 8 + s * 3
      p("#276557", [
        [x, base],
        [x + 5 * s, base - 6],
        [x + 12 * s, base - 7],
        [x + 10 * s, base - 1],
        [x + 6 * s, base + 2],
      ])
      p("#85c757", [
        [x + s, base],
        [x + 5 * s, base - 5],
        [x + 11 * s, base - 6],
        [x + 6 * s, base + 1],
      ])
    }
  }
  // Golden bough of the sill and a small scalloped cloth.
  r("#85443c", 0, 212, w, 58)
  r("#ffdfaa", 0, 215, w, 29)
  r("#efb179", 0, 218, w, 2)
  r("#ce794a", 0, 242, w, 21)
  r("#fbcb83", 0, 243, w, 4)
  for (let x = 0; x < w; x += 56) r("#ecaf7d", x, 227 + (x % 11), 19, 2)
  for (let x = 0; x < w; x += 10) {
    const shade = x % 20 === 0 ? "#f7be94" : "#fff0c9"
    r(shade, x, 237, 10, 11)
    e(shade, x + 5, 248, 5, 4)
    r("#d87c67", x + 4, 247, 2, 2)
  }
  r("#f9a481", 0, 265, w, 5)
}
