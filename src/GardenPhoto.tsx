import { useLayoutEffect, useRef } from "react"
import type { Plot } from "./gardenGame"
import type { Cat } from "./game"
import { sillFor } from "./gardenGame"
import { drawSill } from "./SillCharm"
import { flowers } from "./gardenGame"
import { guestFor } from "./gardenVisit"
import { drawGarden } from "./gardenArt"
import { paintPlant } from "./GardenPlant"
import { drawGuest } from "./guestArt"
import { catFrame, drawCat, ink, paper, pixels } from "./pixels"
import { Download } from "./icons"
import { useGame, useSets } from "./shared"
import "./gardenPhoto.css"

type Sets = ReturnType<typeof useSets>

// Render from the saved choices using the same plant and visitor as the live garden.
function gardenFrame(canvas: HTMLCanvasElement, sets: Sets) {
  const scale = sets ? 2 : 1
  canvas.width = 360 * scale
  canvas.height = 270 * scale
  const ctx = canvas.getContext("2d")!
  ctx.scale(scale, scale)
  ctx.imageSmoothingEnabled = !!sets
  drawGarden(ctx, 360)
  const layer = document.createElement("canvas")
  layer.width = layer.height = 112 * scale
  const brush = layer.getContext("2d")!
  brush.scale(scale, scale)
  function flower(plot: Plot) {
    layer.width = 80 * scale
    layer.height = 104 * scale
    const pot = plot.plant!.pot
    if (sets) sets.gardenPlant(brush, "bloom", plot.flower, pot, false)
    else paintPlant(brush, "bloom", plot.flower, pot)
  }
  function guest(plot: Plot) {
    layer.width = 48 * scale
    layer.height = 40 * scale
    if (sets) sets.gardenVisitor(brush, guestFor(plot.flower).kind === "butterfly")
    else drawGuest(brush, plot.flower)
  }
  return { ctx, layer, brush, flower, guest }
}

function picture(canvas: HTMLCanvasElement, plot: Plot, sets: Sets) {
  const plant = plot.plant!
  const { perch, photo } = plant.visit!
  const { ctx, layer, brush, flower, guest } = gardenFrame(canvas, sets)
  const { ellipse: e } = pixels(ctx)
  e("#dc996f", 106, 235, 66, 6)
  e("#dc996f", 251, 235, 49, 5)
  const pose = perch === "head" ? "happy" : "normal"
  drawCat(brush, photo!.coat, pose, catFrame(pose, 400, -1, perch === "flower" ? "bell" : undefined))
  ctx.drawImage(layer, 26, 78, 160, 160)
  flower(plot)
  ctx.drawImage(layer, 198, 99, 106, 138)
  guest(plot)
  const bottom = perch === "head" ? 100 : 102
  ctx.drawImage(
    layer,
    perch === "head" ? 66 : 221,
    bottom - 50 + (guestFor(plot.flower).kind === "butterfly" ? 4 : 0),
    60,
    50,
  )
}

export function downloadGardenPhoto(plot: Plot, name: string, sets: Sets) {
  const snap = document.createElement("canvas")
  picture(snap, plot, sets)
  const day = plot.plant!.visit!.photo!.day
  downloadPrint(
    snap,
    name + " và " + guestFor(plot.flower).name,
    flowers[plot.flower].name + " · Ngày " + day,
    plot.flower + "-" + day,
  )
}

function downloadPrint(snap: HTMLCanvasElement, title: string, caption: string, id: string) {
  const print = document.createElement("canvas")
  print.width = 1536
  print.height = 1260
  const ctx = print.getContext("2d")!
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, print.width, print.height)
  ctx.fillStyle = paper
  ctx.fillRect(12, 12, 1512, 1236)
  ctx.imageSmoothingEnabled = snap.width > 360
  ctx.drawImage(snap, 48, 48, 1440, 1080)
  ctx.fillStyle = ink
  ctx.font = "64px VT323, monospace"
  ctx.fillText(title, 48, 1202, 880)
  ctx.textAlign = "right"
  ctx.fillStyle = "#27654f"
  ctx.fillText(caption, 1488, 1202, 530)
  const link = document.createElement("a")
  link.download = "meo-oi-vuon-" + id + ".png"
  link.href = print.toDataURL()
  link.click()
}

// Mực's collage preserves each visitor's perch and uses the coat from the last snapshot.
export function GardenFriends({ cat, photos }: { cat: Cat; photos: Plot[] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { notify } = useGame()
  const sets = useSets()
  const first = photos[0].plant!.visit!.photo!
  const second = photos[1].plant!.visit!.photo!
  const last =
    first.day > second.day || (first.day === second.day && cat.garden?.firstPhoto === photos[1].flower)
      ? first
      : second
  const sill = sillFor(cat, photos)
  useLayoutEffect(() => {
    const { ctx, layer, brush, flower, guest } = gardenFrame(ref.current!, sets)
    const { ellipse: e } = pixels(ctx)
    e("#dc996f", 180, 235, 66, 6)
    drawCat(brush, last.coat, "happy", catFrame("happy", 400))
    ctx.drawImage(layer, 104, 86, 152, 152)
    for (const plot of photos) {
      const left = guestFor(plot.flower).kind === "butterfly"
      const x = left ? 65 : 295
      e("#dc996f", x, 235, 38, 5)
      flower(plot)
      ctx.drawImage(layer, x - 40, 134, 80, 104)
      guest(plot)
      const head = plot.plant!.visit!.perch === "head"
      ctx.drawImage(layer, head ? (left ? 124 : 178) : x - 24, (head ? 58 : 98) + (left ? 4 : 0), 48, 40)
    }
    if (sill) {
      ctx.save()
      ctx.translate(50, 11)
      drawSill(ctx, sill)
      ctx.restore()
    }
  }, [photos, sill, last.coat, sets])
  return (
    <figure className="garden-photo">
      <canvas
        ref={ref}
        role="img"
        aria-label={cat.name + " cùng Bướm Mơ và Sẻ Nâu"}
        width="360"
        height="270"
      />
      <figcaption>
        <h3>Hẹn nhau bên cửa sổ</h3>
        <small>Ngày {last.day} · Ảnh ghép của Mực</small>
        <p>Sẻ Nâu đếm đến ba. Bướm Mơ xòe cánh. Cả khu vườn cùng cười!</p>
        <button
          className="soft"
          onClick={() => {
            try {
              downloadPrint(
                ref.current!,
                cat.name + " và hai người bạn",
                "Ngày " + last.day,
                "ca-hoi-" + last.day,
              )
            } catch {
              notify("Chưa lưu được ảnh. Bạn thử lại nhé.")
            }
          }}
        >
          <Download size={18} /> Lưu ảnh chung
        </button>
      </figcaption>
    </figure>
  )
}

export default function GardenPhoto({ plot, name }: { plot: Plot; name: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const visit = plot.plant!.visit!
  const guest = guestFor(plot.flower)
  const { notify } = useGame()
  const sets = useSets()
  useLayoutEffect(() => picture(ref.current!, plot, sets), [plot, sets])
  return (
    <figure className="garden-photo">
      <canvas
        ref={ref}
        role="img"
        aria-label={
          guest.name +
          " đậu " +
          (visit.perch === "head"
            ? "trên đầu " + name
            : "trên hoa " + flowers[plot.flower].name + " bên " + name)
        }
        width="360"
        height="270"
      />
      <figcaption>
        <h3>
          {name} và {guest.name}
        </h3>
        <small>
          Ngày {visit.photo!.day} · {flowers[plot.flower].name}
        </small>
        <p>{guest[visit.perch]}</p>
        <button
          className="soft"
          onClick={() => {
            try {
              downloadGardenPhoto(plot, name, sets)
            } catch {
              notify("Chưa lưu được ảnh. Bạn thử lại nhé.")
            }
          }}
        >
          <Download size={18} /> Lưu ảnh {guest.name}
        </button>
      </figcaption>
    </figure>
  )
}
