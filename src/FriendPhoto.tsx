import { lazy, Suspense, useLayoutEffect, useRef, useState } from "react"
import { coats, type Coat } from "./coats"
import type { Cat } from "./game"
import type { Activity } from "./guestBook"
import { Camera, Download } from "./icons"
import { kitten, motif } from "./picture"
import { PhotoTurn, type Pages } from "./PhotoTurn"
import { drawHeart, ink, paper, pixels, modelSprite } from "./pixels"
import { activities, preferences } from "./playdateGame"
import { patrons } from "./regulars"
import { floor, plant } from "./scenes"
import { useGame, useSets } from "./shared"
import { plume, strand } from "./Wand"
import "./friendPhoto.css"

type Surface = CanvasRenderingContext2D

// The moving scene and the print share a 240 × 120 pixel grid.
export function drawPlaydateRoom(ctx: Surface) {
  const { rect: r, ellipse: e } = pixels(ctx)
  ctx.imageSmoothingEnabled = !!modelSprite
  r("#eda798", 0, 0, 240, 80)
  for (let x = 0; x < 240; x += 16) {
    r("#e09b92", x, 0, 8, 80)
    for (let y = 4 + (x % 32) / 2; y < 80; y += 18) r("#ffcfb6", x + 3, y, 2, 2)
  }
  r("#ffdaaa", 0, 80, 240, 4)
  floor(ctx, 240, 84)
  r("#995046", 87, 7, 66, 56)
  r(paper, 89, 9, 62, 52)
  r("#91d3ed", 92, 12, 56, 46)
  e("#ffe480", 135, 23, 7, 7)
  r(paper, 95, 24, 18, 3)
  r(paper, 99, 21, 9, 3)
  e("#9ac76f", 107, 55, 15, 11)
  e("#64a366", 133, 53, 15, 15)
  r(paper, 118, 12, 4, 46)
  r(paper, 92, 33, 56, 3)
  r("#a75b4a", 83, 59, 74, 7)
  r(paper, 83, 58, 74, 5)
  plant(ctx, 16, 88, 1.3)
  plant(ctx, 224, 88, 1)
  e("#a35a48", 120, 101, 111, 16)
  e("#40567c", 120, 98, 111, 16)
  e("#7795c4", 120, 97, 109, 15)
  e(paper, 120, 97, 97, 12)
  e("#5f85b9", 120, 97, 94, 11)
}

export function drawToy(ctx: Surface, activity: Activity, x: number, y: number) {
  if (activity === "ball") return motif(ctx, "ball", x, y)
  if (activity === "chase") return plume(ctx, x, y - 9)
  const brush = pixels(ctx)
  const { rect: r, ellipse: e } = brush
  r(ink, x - 19, y - 10, 39, 21)
  e(ink, x, y, 17, 11)
  r("#ce5359", x - 18, y - 9, 37, 19)
  e("#ff9986", x, y - 1, 18, 9)
  r("#ffcab0", x - 13, y - 7, 26, 2)
  drawHeart(brush, x, y - 5, paper)
}

function drawPair(
  ctx: Surface,
  coat: Coat,
  guest: Coat,
  activity: Activity,
  sets: ReturnType<typeof useSets>,
) {
  if (sets) {
    sets.friends(ctx)
    const scale = ctx.canvas.width / 240
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    ctx.imageSmoothingEnabled = true
  } else drawPlaydateRoom(ctx)
  const brush = pixels(ctx)
  const nap = activity === "nap"
  const chase = activity === "chase"
  if (nap) {
    const pillow = modelSprite?.("pillow")
    if (pillow) ctx.drawImage(pillow, 13, 71, 214, 49)
    else {
      ctx.save()
      ctx.translate(120, 101)
      ctx.scale(3, 1)
      drawToy(ctx, activity, 0, 0)
      ctx.restore()
    }
    drawHeart(brush, 120, 39, "#d55352")
  } else if (chase) {
    strand(ctx, (t) => [125 - t * 5 - 6 * Math.sin(Math.PI * t), t * 40], ink, 2)
    const feather = modelSprite?.("plume")
    if (feather) ctx.drawImage(feather, 100, 38, 40, 40)
    else drawToy(ctx, activity, 120, 58)
  } else {
    brush.ellipse("#415884", 110, 104, 14, 3)
    drawHeart(brush, 120, 40, "#d55352")
  }
  // Face the paws inward when playing and curl the tails outward for a nap.
  for (const left of [true, false]) {
    ctx.save()
    if (left === nap) {
      ctx.translate(240, 0)
      ctx.scale(-1, 1)
    }
    const fur = left ? coat : guest
    if (nap) kitten(ctx, fur, "sleeping", 114, -1, 104)
    else kitten(ctx, fur, chase ? "pounce" : left ? "bat" : "happy", chase ? 22 : 33, 10, 96, 2)
    ctx.restore()
  }
  if (activity === "ball") {
    const ball = modelSprite?.("ball")
    if (ball) ctx.drawImage(ball, 96, 78, 28, 28)
    else drawToy(ctx, activity, 110, 92)
  }
}

function download(snap: HTMLCanvasElement, title: string, caption: string, id: string) {
  const card = document.createElement("canvas")
  card.width = 1024
  card.height = 608
  const ctx = card.getContext("2d")!
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, card.width, card.height)
  ctx.fillStyle = paper
  ctx.fillRect(8, 8, 1008, 592)
  ctx.imageSmoothingEnabled = !!modelSprite
  ctx.drawImage(snap, 32, 32, 960, 480)
  ctx.fillStyle = ink
  ctx.font = "46px VT323, monospace"
  ctx.fillText(title, 32, 570, 525)
  ctx.textAlign = "right"
  ctx.fillStyle = "#27654f"
  ctx.font = "40px VT323, monospace"
  ctx.fillText(caption, 992, 570, 405)
  const link = document.createElement("a")
  link.download = "meo-oi-ban-" + id + ".png"
  link.href = card.toDataURL()
  link.click()
}

export function FriendPhoto({ cat, job, pages }: { cat: Cat; job: number; pages?: Pages }) {
  const { notify } = useGame()
  const sets = useSets()
  const canvas = useRef<HTMLCanvasElement>(null)
  const guest = patrons[job]
  const photo = cat.regulars?.visits.find((v) => v.job === job)?.photo
  const valid =
    guest && photo && coats.includes(photo.coat) && preferences[job]?.favorite === photo.activity
  useLayoutEffect(() => {
    if (valid) drawPair(canvas.current!.getContext("2d")!, photo.coat, guest.coat, photo.activity, sets)
  }, [valid, photo?.coat, guest, photo?.activity, sets])
  if (!valid) return null
  const title = cat.name + " và " + guest.name
  const caption = "Ngày " + photo.day + " · " + activities[photo.activity]
  return (
    <figure className="friend-photo">
      <PhotoTurn pages={pages}>
        <canvas
          ref={canvas}
          width={sets ? 720 : 240}
          height={sets ? 360 : 120}
          role="img"
          aria-label={title + " · " + caption}
        />
      </PhotoTurn>
      <figcaption>
        <h3>{title}</h3>
        <small>{caption}</small>
        <p>{preferences[job].memory}</p>
        <button
          className="soft"
          onClick={() => {
            try {
              download(canvas.current!, title, caption, job + "-" + photo.day)
            } catch {
              notify("Chưa lưu được ảnh. Bạn thử lại nhé.")
            }
          }}
        >
          <Download size={18} /> Lưu ảnh đôi
        </button>
      </figcaption>
    </figure>
  )
}

const VisitPrint = lazy(() => import("./VisitPrint"))

export default function FriendAlbum({ cat }: { cat: Cat }) {
  const [selected, select] = useState<number>()
  const [away, showAway] = useState(false)
  const entries = cat
    .regulars!.visits.filter((v) => v.photo && patrons[v.job])
    .sort((a, b) => b.photo!.day - a.photo!.day)
  if (!entries.length) return null
  const index = Math.max(0, entries.findIndex((v) => v.job === selected))
  const { job } = entries[index]
  const hasTrip = entries.map(({ trip }) => trip?.step === 3 && !!trip.day && !!trip.coat)
  function choose(i: number) {
    select(entries[i].job)
    showAway(away && hasTrip[i])
  }
  const pages = { index, count: entries.length, select: choose }
  return (
    <section className="friend-album center" aria-label="Album tình bạn">
      <h3>
        <Camera size={20} /> Album tình bạn · {entries.length}/{patrons.length}
      </h3>
      {entries.length > 1 && (
        <div role="group" aria-label="Chọn bạn">
          {entries.map((v, i) => (
            <button
              key={v.job}
              className={v.job === job ? "gold" : "soft"}
              aria-pressed={v.job === job}
              onClick={() => choose(i)}
            >
              {patrons[v.job].name}
            </button>
          ))}
        </div>
      )}
      {hasTrip[index] && (
        <div role="group" aria-label="Chọn ảnh">
          <button
            className={away ? "soft" : "gold"}
            aria-pressed={!away}
            onClick={() => showAway(false)}
          >
            Ở nhà
          </button>
          <button className={away ? "gold" : "soft"} aria-pressed={away} onClick={() => showAway(true)}>
            Ghé thăm
          </button>
        </div>
      )}
      {hasTrip[index] && away ? (
        <Suspense fallback={<small role="status">Đang lấy ảnh…</small>}>
          <VisitPrint cat={cat} job={job} pages={pages} />
        </Suspense>
      ) : (
        <FriendPhoto cat={cat} job={job} pages={pages} />
      )}
    </section>
  )
}
