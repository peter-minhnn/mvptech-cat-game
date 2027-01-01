import { useLayoutEffect, useRef, useState } from "react"
import type { Cat } from "./game"
import { growth, type StagePrint } from "./houseState"
import { ChevronLeft, ChevronRight, Download } from "./icons"
import { drawLamp } from "./NightLight"
import { catFrame, drawCat, ink, paper, pixels } from "./pixels"
import { photoLayer } from "./picture"
import { PhotoTurn } from "./PhotoTurn"
import { Actions, Sheet, useGame, useSets } from "./shared"
import { actAt, keepPrint, printFor } from "./theatre"
import { puppet, stageArt } from "./theatreArt"
import "./theatrePrint.css"

const act = (scene: number) => actAt(scene === 3 ? 7 : scene * 2)
const title = (name: string, pic: StagePrint) =>
  name + (pic.scene === 3 ? " và Vá" : "") + " • " + act(pic.scene).name + " • Ngày " + pic.day

function paint(
  canvas: HTMLCanvasElement,
  name: string,
  pic: StagePrint,
  scale: number,
  sets: ReturnType<typeof useSets>,
) {
  if (canvas.width !== 240 * scale || canvas.height !== 176 * scale) {
    canvas.width = 240 * scale
    canvas.height = 176 * scale
  }
  const ctx = canvas.getContext("2d")!
  ctx.save()
  ctx.imageSmoothingEnabled = !!sets
  ctx.scale(scale, scale)
  const { rect: r, ellipse: e } = pixels(ctx)
  const guest = pic.scene === 3
  const id = act(pic.scene).puppet
  const backdrop = sets?.theatre ?? stageArt
  backdrop(ctx, id, true, pic.lamp)
  const detail = sets ? 2 : 1
  const pen = photoLayer(canvas, detail)
  const sprite = pen.canvas
  const x = guest ? 92 : 124
  r(ink, x - 2, 55, 4, 89)
  r("#bb6550", x - 1, 55, 1, 89)
  r("#ffca77", x - 2, 88, 4, 6)
  r("#ce4f3c", x - 2, 89, 4, 4)
  pen.save()
  pen.resetTransform()
  pen.clearRect(0, 0, sprite.width, sprite.height)
  puppet(pen, id, "lit")
  pen.restore()
  ctx.drawImage(sprite, 0, 0, 48, 48, x - 28, 26, 56, 56)
  const pose = guest ? "happy" : "bat"
  drawCat(pen, pic.coat, pose, catFrame(pose, 400), undefined, pic.look, growth(pic.day))
  ctx.drawImage(sprite, 0, 44, 85, 85)
  if (guest) {
    drawCat(pen, "blue", "batLeft", catFrame("batLeft", 0), undefined, "va", 0)
    ctx.drawImage(sprite, 174, 61, 66, 66)
  }
  pen.clearRect(0, 0, 112, 112)
  drawLamp(pen, pic.lamp === 1, pic.star)
  ctx.drawImage(sprite, 0, 0, 40 * detail, 48 * detail, guest ? 111 : 167, 79, 40, 48)
  r(paper, 0, 144, 240, 32)
  const seal = pic.lamp ? "#34749d" : "#b84b44"
  for (let x = 4; x < 240; x += 8) r("#dbb28b", x, 147, 4)
  for (let x = 4; x < 240; x += 6) r(x % 12 === 4 ? "#c45648" : "#4576a0", x, 172, 4, 2)
  for (const side of [12, 227]) {
    e(seal, side, 162, 4, 3)
    for (const i of [-1, 0, 1]) e(seal, side + i * 4, 155 + Math.abs(i) * 2, 1, 2)
  }
  ctx.fillStyle = ink
  ctx.textAlign = "center"
  ctx.font = "13px VT323"
  ctx.fillText(title(name, pic), 120, 164, 198)
  ctx.restore()
}

function Picture({ name, pic }: { name: string; pic: StagePrint }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const sets = useSets()
  useLayoutEffect(() => paint(ref.current!, name, pic, 2, sets), [name, pic, sets])
  return (
    <canvas
      className="stage-card"
      ref={ref}
      role="img"
      aria-label={
        title(name, pic) + (pic.lamp ? " • Đèn cá" : " • Đèn trăng") + (pic.star ? " và sao" : "")
      }
    />
  )
}

function DownloadPrint({ name, pic }: { name: string; pic: StagePrint }) {
  const sets = useSets()
  const [error, fail] = useState(false)
  const [busy, setBusy] = useState(false)
  function save() {
    fail(false)
    setBusy(true)
    const canvas = document.createElement("canvas")
    paint(canvas, name, pic, 6, sets)
    canvas.toBlob((blob) => {
      setBusy(false)
      if (!blob) {
        fail(true)
        return
      }
      const a = document.createElement("a")
      a.href = URL.createObjectURL(blob)
      a.download = "meo-oi-rap-bong-" + (pic.scene + 1) + ".png"
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 30000)
    })
  }
  return (
    <button className="gold" disabled={busy} onClick={save}>
      <Download size={17} />
      {error ? "Tải lại" : busy ? "Đang in…" : "Tải bưu thiếp"}
    </button>
  )
}

function Selector({
  n,
  count,
  pick,
  label,
}: {
  n: number
  count: number
  pick: (i: number) => void
  label: string
}) {
  return (
    <div className="print-select">
      {count > 1 && (
        <button aria-label="Cảnh trước" onClick={() => pick((n + count - 1) % count)}>
          <ChevronLeft />
        </button>
      )}
      <span role="status">
        {label} · {n + 1}/{count}
      </span>
      {count > 1 && (
        <button aria-label="Cảnh tiếp" onClick={() => pick((n + 1) % count)}>
          <ChevronRight />
        </button>
      )}
    </div>
  )
}

export function StagePictures({ cat }: { cat: Cat }) {
  const cards = cat.house!.theatre!.cards!
  const [selected, select] = useState(0)
  const n = Math.min(selected, cards.length - 1)
  return (
    <section className="center print-book">
      <h3>Bưu thiếp rạp bóng</h3>
      <PhotoTurn pages={{ index: n, count: cards.length, select }}>
        <Picture name={cat.name} pic={cards[n]} />
      </PhotoTurn>
      <Selector n={n} count={cards.length} pick={select} label={act(cards[n].scene).name} />
      <DownloadPrint name={cat.name} pic={cards[n]} />
    </section>
  )
}

export default function TheatrePrint() {
  const { g, update, back } = useGame()
  const c = g.cat!,
    show = c.house!.theatre!
  const [scene, pick] = useState(show.cue === 8 ? 3 : 0)
  const pic = printFor(g, scene)!
  const old = show.cards?.find((p) => p.scene === scene)
  const same =
    old &&
    old.day === pic.day &&
    old.lamp === pic.lamp &&
    old.coat === pic.coat &&
    old.look === pic.look &&
    old.star === pic.star
  return (
    <Sheet title="Bưu thiếp sau buổi diễn">
      <section className="print-studio">
        <PhotoTurn pages={{ index: scene, count: show.star ? 4 : 3, select: pick }}>
          <Picture name={c.name} pic={pic} />
        </PhotoTurn>
        <div>
          <Selector n={scene} count={show.star ? 4 : 3} pick={pick} label={act(scene).name} />
          <p role="status">
            {same
              ? "Đã lưu cảnh này vào Album."
              : old
                ? "Đổi ảnh sẽ thay bưu thiếp ngày " + old.day + " của cảnh này."
                : "Chọn cảnh bé thích để giữ trong Album."}
          </p>
        </div>
      </section>
      <Actions>
        <button className="soft" onClick={back}>
          Về rạp
        </button>
        {same ? (
          <DownloadPrint name={c.name} pic={old} />
        ) : (
          <button className="gold" onClick={() => update((s) => keepPrint(s, scene))}>
            {old ? "Đổi ảnh" : "Lưu vào Album"}
          </button>
        )}
      </Actions>
    </Sheet>
  )
}
