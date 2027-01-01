import { useLayoutEffect, useRef } from "react"
import { coats, type Coat } from "./coats"
import type { Cat } from "./game"
import type { Gift } from "./guestBook"
import { Download } from "./icons"
import { drawPackGift } from "./packGiftArt"
import { kitten } from "./picture"
import { PhotoTurn, type Pages } from "./PhotoTurn"
import { drawHeart, ink, paper, pixels, modelSprite } from "./pixels"
import { patrons } from "./regulars"
import { useGame } from "./shared"
import { drawVisit } from "./visitArt"
import { giftNames, visits } from "./visitGame"
import "./friendPhoto.css"
import "./visitPrint.css"

function portrait(ctx: CanvasRenderingContext2D, job: number, coat: Coat, gift: Gift) {
  const scale = ctx.canvas.width / 240
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  drawVisit(ctx, job, 3)
  const brush = pixels(ctx)
  ctx.imageSmoothingEnabled = !!modelSprite
  const nap = job === 1 || job === 5
  for (const x of [83, 157]) brush.ellipse("#38283e55", x, 131, 29, 4)
  // Keep the tails outside the frame's centre when curled up together.
  for (const left of [true, false]) {
    ctx.save()
    if (left === nap) {
      ctx.translate(240, 0)
      ctx.scale(-1, 1)
    }
    const fur = left ? coat : patrons[job].coat
    if (nap) kitten(ctx, fur, "sleeping", 115, 37, 98)
    else kitten(ctx, fur, job === 2 || (job === 3 && left) ? "normal" : "happy", 46, 49, 86, 1)
    ctx.restore()
  }
  drawHeart(brush, 120, 81, "#bd3647")
  // Đậu's blanket, the silly face in Mít's photo and Tép's recovered collar.
  if (job === 1) {
    const { ellipse: e, rect: r } = brush
    e(ink, 120, 130, 65, 8)
    e(ink, 120, 125, 56, 4)
    e("#5175aa", 120, 130, 62, 7)
    e("#acf0f1", 120, 125, 54, 3)
    for (let i = 75; i < 174; i += 10) r("#a7e0ea", i, 131, 4, 2)
  } else if (job === 3) {
    brush.rect(ink, 82, 87, 5, 3)
    brush.rect("#ef7785", 83, 88, 3, 3)
  } else if (job === 5) {
    for (let i = 0; i < 10; i++) {
      const y = 129 - Math.floor((i * i) / 13)
      brush.rect(ink, 153 + i * 2, y, 3, 5)
      brush.rect("#e14350", 153 + i * 2, y + 1, 2, 3)
    }
    brush.ellipse(ink, 156, 132, 3, 3)
    brush.ellipse("#ffd560", 156, 132, 2, 2)
  }
  const x = nap ? 40 : 120
  brush.ellipse("#38283e55", x, 132, 15, 3)
  ctx.save()
  ctx.translate(x - 16, 103)
  const image = modelSprite?.(gift)
  if (image) ctx.drawImage(image, 0, 0, 32, 32)
  else drawPackGift(ctx, gift)
  ctx.restore()
}

async function download(
  snap: HTMLCanvasElement,
  title: string,
  caption: string,
  ending: string,
  id: string,
) {
  const card = document.createElement("canvas")
  card.width = 1024
  card.height = 784
  const ctx = card.getContext("2d")!
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, card.width, card.height)
  ctx.fillStyle = paper
  ctx.fillRect(8, 8, 1008, 768)
  ctx.imageSmoothingEnabled = !!modelSprite
  ctx.drawImage(snap, 32, 32, 960, 576)
  await document.fonts.load("46px VT323", caption)
  ctx.fillStyle = ink
  ctx.font = "46px VT323, monospace"
  ctx.fillText(title, 32, 658, 525)
  ctx.textAlign = "right"
  ctx.fillStyle = "#27654f"
  ctx.font = "40px VT323, monospace"
  ctx.fillText(caption, 992, 658, 405)
  ctx.fillStyle = "#694954"
  ctx.textAlign = "center"
  ctx.font = "36px VT323, monospace"
  if (ctx.measureText(ending).width <= 960) ctx.fillText(ending, 512, 724)
  else {
    const split = ending.indexOf(" ", Math.floor(ending.length / 2))
    ctx.fillText(ending.slice(0, split), 512, 704, 960)
    ctx.fillText(ending.slice(split + 1), 512, 744, 960)
  }
  const link = document.createElement("a")
  link.download = "meo-oi-ghe-tham-" + id + ".png"
  link.href = card.toDataURL()
  link.click()
}

export default function VisitPrint({ cat, job, pages }: { cat: Cat; job: number; pages?: Pages }) {
  const { notify } = useGame()
  const canvas = useRef<HTMLCanvasElement>(null)
  const trip = cat.regulars?.visits.find((v) => v.job === job)?.trip
  const coat = trip?.coat
  const gift = trip?.gift
  const valid =
    trip?.step === 3 &&
    trip.day &&
    coat &&
    coats.includes(coat) &&
    gift &&
    giftNames[gift] &&
    patrons[job]
  useLayoutEffect(() => {
    if (valid) portrait(canvas.current!.getContext("2d")!, job, coat, gift)
  }, [valid, job, coat, gift])
  if (!valid) return null
  const title = cat.name + " và " + patrons[job].name
  const caption = "Ngày " + trip.day + " · " + giftNames[gift]
  const { ending } = visits[job]
  return (
    <figure className="friend-photo visit-print">
      <PhotoTurn pages={pages}>
        <canvas
          ref={canvas}
          width={modelSprite ? 720 : 240}
          height={modelSprite ? 432 : 144}
          role="img"
          aria-label={title + " · " + caption}
        />
      </PhotoTurn>
      <figcaption>
        <h3>{title}</h3>
        <small>{caption}</small>
        <p>{ending}</p>
        <button
          className="soft"
          onClick={() =>
            void download(canvas.current!, title, caption, ending, job + "-" + trip.day).catch(() =>
              notify("Chưa lưu được ảnh. Bạn thử lại nhé."),
            )
          }
        >
          <Download size={18} /> Lưu ảnh chuyến đi
        </button>
      </figcaption>
    </figure>
  )
}
