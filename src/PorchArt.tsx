import { useLayoutEffect, useRef } from "react"
import { coatOf } from "./coats"
import type { Cat } from "./game"
import { ink, paper, pixels, modelSprite, drawHeart } from "./pixels"
import { kitten } from "./picture"
import { plant } from "./scenes"
import { neighbors, visits, finale } from "./neighbors"
import type { Token } from "./neighborStories"
import { Camera, Download } from "./icons"

type Brush = ReturnType<typeof pixels>
const gold = "#ffce53",
  red = "#df5260"
export function shine({ rect: r }: Brush, x: number, y: number, color = paper) {
  r(color, x, y - 3, 1, 7)
  r(color, x - 2, y, 5)
  r(paper, x, y)
}

// A paper cut-out appears first on the button, then on the sill and finally on the string.
export const ornaments = [
  ["star", "leaf"],
  ["yarn", "bow"],
  ["fish", "moon"],
] as const

export function token(brush: Brush, id: Token, x: number, y: number) {
  const { rect: r, ellipse: e, poly: p } = brush
  switch (id) {
    case "sky":
    case "star":
      for (const [c, k] of [
        [ink, 10],
        [id === "star" ? gold : "#6ed8ea", 8],
      ] as const) {
        const points = Array.from({ length: 10 }, (_, i): [number, number] => {
          const a = (i * Math.PI) / 5,
            d = i % 2 ? k * 0.53 : k
          return [x + Math.round(Math.sin(a) * d), y - Math.round(Math.cos(a) * d)]
        })
        p(c, points)
      }
      r(paper, x - 2, y - 2, 3, 2)
      break
    case "eyes":
      for (const s of [-1, 1]) {
        r(ink, x + s * 5 - 3, y - 1, 7, 2)
        r(ink, x + s * 5 - 2, y, 5, 2)
        r("#ed9081", x + s * 6 - 2, y + 3, 4, 2)
      }
      shine(brush, x + 1, y - 5, "#ec9b39")
      break
    case "leaf":
      p(ink, [
        [x - 8, y - 8],
        [x + 1, y - 8],
        [x + 7, y - 2],
        [x + 7, y + 8],
        [x - 2, y + 6],
        [x - 7, y + 1],
      ])
      p("#87c05b", [
        [x - 7, y - 7],
        [x + 1, y - 7],
        [x + 6, y - 1],
        [x + 6, y + 6],
        [x - 1, y + 5],
        [x - 6, y],
      ])
      for (let j = -4; j <= 7; j++) r("#3f7453", x + j, y + j, 2, 2)
      r("#cfeb84", x - 1, y - 5, 3, 2)
      break
    case "sun":
    case "flower":
      for (const s of [-1, 1]) {
        const c = id === "sun" ? gold : red
        e(c, x + 5 * s, y, 4, 4)
        e(c, x, y + 5 * s, 4, 4)
      }
      e("#bd5938", x, y, 5, 5)
      e(gold, x, y, 4, 4)
      r(paper, x - 2, y - 2, 3, 2)
      break
    case "moon":
      for (let i = -9; i <= 9; i++) {
        const half = Math.round(Math.sqrt(86 - i * i)),
          cut = Math.abs(i + 3) < 8 ? Math.round(Math.sqrt(64 - (i + 3) ** 2)) : -9
        const width = Math.max(0, Math.min(half, 4 - cut) + half)
        r(ink, x - half, y + i, width)
        if (width > 2 && Math.abs(i) < 9) r(gold, x - half + 1, y + i, width - 2)
      }
      shine(brush, x + 5, y - 3)
      break
    case "bow":
    case "fish":
      for (const s of [-1, 1]) {
        p(ink, [
          [x + s * 10, y - 7],
          [x + s * 10, y + 7],
          [x - s * 1, y + 1],
        ])
        p(red, [
          [x + s * 9, y - 5],
          [x + s * 9, y + 5],
          [x + s, y + 1],
        ])
      }
      if (id === "bow") {
        e(ink, x, y, 4, 4)
        e("#ff9277", x, y, 3, 3)
        r(paper, x - 1, y - 2, 2, 2)
      } else {
        e(ink, x + 2, y, 8, 6)
        e("#fa843a", x + 2, y, 7, 5)
        r("#ffe796", x - 2, y - 4, 2, 9)
        r(ink, x + 4, y - 2, 2, 2)
      }
      break
    case "bell":
      e(ink, x, y + 6, 3, 3)
      e(ink, x, y - 1, 7, 7)
      e(gold, x, y - 1, 6, 6)
      r(ink, x - 8, y + 2, 17, 5)
      r("#ffad39", x - 7, y + 3, 15, 3)
      r(paper, x - 4, y - 4, 2, 4)
      break
    case "feather":
      for (let i = -6; i <= 6; i++) {
        const d = Math.round(Math.sqrt(40 - i * i) * 0.8)
        r(ink, x - i - d, y + i, d * 2 + 1)
        r("#a885e8", x - i - d + 1, y + i, Math.max(1, d * 2 - 1))
      }
      for (let i = -5; i < 10; i++) r("#653d74", x - i, y + i, 2)
      break
    case "yarn":
      e(ink, x, y, 9, 9)
      e("#b57bcc", x, y, 8, 8)
      for (let i = -5; i < 6; i++) {
        r("#ffd4dd", x + i, y - Math.round(i / 2) - 2, 2, 2)
        r("#7c408c", x + i, y - Math.round(i / 2) + 2, 2, 2)
      }
  }
}

export function Charm({ id }: { id: Token }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.clearRect(0, 0, 24, 24)
    token(pixels(ctx), id, 12, 12)
  }, [id])
  return <canvas ref={ref} aria-hidden width={24} height={24} className="porch-charm" />
}

function drawPorch(ctx: CanvasRenderingContext2D, c: Cat, page: number) {
  const brush = pixels(ctx)
  const { rect: r, ellipse: e, poly: p } = brush
  const past = visits(c)
  const group = page === finale
  const light = group ? past[finale]?.answer : undefined
  const night = group || page >= 4
  const dusk = page >= 2
  const warm = light === 0
  const sky = night ? (warm ? "#554377" : "#304274") : dusk ? "#fd9982" : "#80cde0"
  r(sky, 0, 0, 240, 136)
  r(night ? (warm ? "#91547b" : "#5861a1") : dusk ? "#ffbb85" : "#a7dfeb", 0, 46, 240, 58)
  r(night ? (warm ? "#d07379" : "#8886bd") : dusk ? "#ffe2a3" : "#ffeac1", 0, 63, 240, 38)
  if (night) {
    for (let i = 0; i < 47; i++)
      r(i % 2 ? paper : "#94b4dd", 16 + ((i * 59) % 204), 13 + ((i * 29) % 46))
    e("#fff1b2", 166, 44, 10, 10)
    e(sky, 170, 41, 8, 8)
    for (const x of [46, 104, 177, 214]) shine(brush, x, 32 + (x % 15))
  } else {
    e("#fff3b1", 196, 40, 11, 11)
    e(gold, 196, 40, 9, 9)
    for (const [x, y] of [
      [33, 34],
      [103, 51],
      [160, 42],
      [201, 54],
    ]) {
      r(paper, x, y, 28, 3)
      e(paper, x + 8, y - 2, 5, 4)
      e(paper, x + 15, y - 4, 6, 6)
    }
  }
  // Windows across the lane.
  for (let i = 0; i < 9; i++) {
    const x = 28 * i - 4,
      y = 72 - ((i * 11) % 19)
    const roof = night ? "#332e55" : i % 2 ? "#9e4c56" : "#417486"
    r(night ? "#48426e" : i % 2 ? "#f1b67c" : "#ffe0ab", x, y, 27, 46)
    r(roof, x + 4, y - 10, 4, 10)
    p(roof, [
      [x - 3, y + 1],
      [x + 13, y - 11],
      [x + 30, y + 1],
    ])
    r(night ? "#696797" : "#fff2bf", x + 3, y - 2, 20)
    for (const dx of [5, 17])
      for (const dy of [5, 18]) {
        r(night ? (light === 1 ? "#85edef" : "#ffdb82") : "#785463", x + dx, y + dy, 6, 8)
        r(night ? "#48335c" : "#c98b69", x + dx, y + dy + 3, 6)
      }
  }
  // Shutters, striped awning and tiled sill.
  for (const x of [0, 226]) {
    r("#513349", x, 0, 14, 110)
    r("#408483", x + 1, 0, 12, 110)
    for (let y = 8; y < 104; y += 8) r("#71b5a0", x + 2, y, 10, 2)
  }
  for (let i = 0; i < 15; i++) {
    const x = i * 16
    const color = i % 2 ? paper : "#e56759"
    r(ink, x, 0, 16, 10)
    r(ink, x + 2, 10, 12, 3)
    r(color, x, 0, 16, 8)
    r(i % 2 ? "#eac19b" : "#b9484f", x + 1, 8, 14, 3)
  }
  const bow = (x: number) => Math.round(10 + 16 * Math.sin((x * Math.PI) / 240))
  for (let x = 0; x < 240; x++) r(ink, x, bow(x), 1, 2)
  for (let x = 24; x < 240; x += 24) {
    const y = bow(x)
    const bulb = light === undefined ? paper : warm ? "#ffcf54" : "#70eff8"
    r(ink, x - 1, y + 1, 3, 4)
    if (light !== undefined) e(warm ? "#ffe89955" : "#b9f9ff55", x, y + 7, 8, 8)
    e(ink, x, y + 6, 4, 4)
    e(bulb, x, y + 6, 3, 3)
    r("#fff", x - 1, y + 4, 2, 2)
  }
  for (const [i, pair] of ornaments.entries()) {
    const at = 2 * i + 1,
      v = past[at]
    if (v && at <= page) {
      const x = 48 + i * 72,
        y = bow(x)
      r(ink, x, y, 1, 10)
      token(brush, pair[v.answer], x, y + 10)
    }
  }
  r("#683a44", 0, 97, 240, 39)
  r("#ffda9a", 0, 99, 240, 21)
  r("#dc925b", 0, 115, 240, 6)
  r("#ab5e48", 0, 124, 240, 12)
  for (let x = 14; x < 240; x += 38) {
    r("#ad5942", x, 99, 1, 22)
    r("#ffefa7", x + 3, 101, 24)
    r("#87453f", x - 11, 128, 21, 2)
  }
  if (group) {
    const coats = [neighbors[0].coat, coatOf(c), neighbors[1].coat, neighbors[2].coat]
    ctx.imageSmoothingEnabled = !!modelSprite
    for (const [i, coat] of coats.entries()) {
      const x = 39 + i * 54,
        size = i === 1 ? 64 : 55
      e("#b56b55", x, 112, 22, 3)
      kitten(
        ctx,
        coat,
        i === 0 ? "content" : i === 3 ? "normal" : "happy",
        x - Math.round(size * 0.44),
        114 - size,
        size,
      )
    }
    if (light !== undefined) {
      for (const x of [27, 64, 132, 159, 202]) shine(brush, x, 41 + (x % 16), warm ? gold : "#89fff2")
      drawHeart(brush, 121, 45, "#ff7975")
    }
  } else {
    plant(ctx, 17, 112, 1.35, night)
    plant(ctx, 224, 112, 1.1, night)
    token(brush, "flower", 220, 82)
    for (const x of [74, 166]) e("#bd7851", x, 110, 31, 4)
  }
}

export function Porch({ cat, page }: { cat: Cat; page: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  // Keep the four faces at the native sprite resolution in the shared photo.
  const scale = modelSprite ? 3 : page === finale ? 2 : 1
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    drawPorch(ctx, cat, page)
  }, [cat, page, scale])
  return <canvas ref={ref} width={240 * scale} height={136 * scale} className="picture" aria-hidden />
}

export default function FestivalPrint({ cat }: { cat: Cat }) {
  const photo = useRef<HTMLDivElement>(null)
  const v = visits(cat)[finale]
  function download() {
    const canvas = document.createElement("canvas")
    canvas.width = 1440
    canvas.height = 816
    const ctx = canvas.getContext("2d")!
    ctx.imageSmoothingEnabled = !!modelSprite
    ctx.drawImage(photo.current!.querySelector("canvas")!, 0, 0, canvas.width, canvas.height)
    const link = document.createElement("a")
    link.href = canvas.toDataURL()
    link.download = "meo-oi-dem-hoi-" + v.day + ".png"
    link.click()
  }
  return (
    <div className="festival-print center">
      <h3>
        <Camera size={20} /> Đêm hội trên mái · Ngày {v.day}
      </h3>
      <div
        className="play-picture"
        ref={photo}
        role="img"
        aria-label={cat.name + " chụp cùng Mây, Tép và Nếp"}
      >
        <Porch cat={cat} page={finale} />
      </div>
      <button className="soft" onClick={download}>
        <Download size={19} /> Lưu ảnh đêm hội
      </button>
    </div>
  )
}
