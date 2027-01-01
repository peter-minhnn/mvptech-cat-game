import { useLayoutEffect, useRef, useState } from "react"
import type { Cat } from "./game"
import { groupPortrait } from "./fairArt"
import { keepsake } from "./fairGame"
import { patrons } from "./regulars"
import { Camera, ChevronLeft, ChevronRight, Download } from "./icons"
import { ink, paper } from "./pixels"
import { useGame, useSets } from "./shared"
import "./friendPhoto.css"
import "./fairPhoto.css"

async function download(image: HTMLCanvasElement, names: string, line: string, id: string) {
  const print = document.createElement("canvas")
  print.width = 1216
  print.height = 896
  const ctx = print.getContext("2d")!
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, 1216, 896)
  ctx.fillStyle = paper
  ctx.fillRect(8, 8, 1200, 880)
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(image, 32, 32, 1152, 720)
  await document.fonts.load("54px VT323", names + line)
  ctx.textAlign = "center"
  ctx.fillStyle = ink
  ctx.font = "54px VT323, monospace"
  ctx.fillText(names, 608, 807, 1130)
  ctx.fillStyle = "#79434a"
  ctx.font = "40px VT323, monospace"
  ctx.fillText(line, 608, 854)
  const link = document.createElement("a")
  link.download = "meo-oi-ngay-hoi-" + id + ".png"
  link.href = print.toDataURL()
  link.click()
}

export default function FairPhoto({ cat, album = false }: { cat: Cat; album?: boolean }) {
  const { notify } = useGame()
  const sets = useSets()
  const [index, choose] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  const book = cat.regulars!
  const shots = book.groups!
  const photo = shots[index] ?? shots[0]
  const valid =
    photo?.guests?.length === 2 && photo.guests.every((job) => patrons[job] && keepsake(book, job))
  useLayoutEffect(() => {
    if (valid) groupPortrait(canvas.current!.getContext("2d")!, book, photo, sets)
  }, [book, photo, valid, sets])
  if (!valid) return null
  const [a, b] = photo.guests
  const names = patrons[a].name + ", " + cat.name + " và " + patrons[b].name
  const line = "Ngày hội khu phố · Ngày " + photo.day
  return (
    <section className="fair-photo center" aria-label="Ảnh ngày hội">
      {album && (
        <h3>
          <Camera size={20} /> Ngày hội khu phố
        </h3>
      )}
      <figure className="friend-photo">
        <canvas
          ref={canvas}
          width={sets ? 1152 : 288}
          height={sets ? 720 : 180}
          role="img"
          aria-label={names + " · " + line}
        />
        <figcaption>
          <h3>{names}</h3>
          <small>{line}</small>
          {album && shots.length > 1 && (
            <div className="fair-pager">
              <button
                className="soft"
                aria-label="Ảnh nhóm trước"
                disabled={index === 0}
                onClick={() => choose(index - 1)}
              >
                <ChevronLeft size={20} />
              </button>
              <span aria-live="polite">
                {index + 1} / {shots.length}
              </span>
              <button
                className="soft"
                aria-label="Ảnh nhóm sau"
                disabled={index === shots.length - 1}
                onClick={() => choose(index + 1)}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          )}
          <button
            className="soft"
            onClick={() =>
              void download(canvas.current!, names, line, photo.day + "-" + a + "-" + b).catch(() =>
                notify("Chưa lưu được ảnh. Bạn thử lại nhé."),
              )
            }
          >
            <Download size={19} /> Lưu ảnh nhóm
          </button>
        </figcaption>
      </figure>
    </section>
  )
}
