import { useLayoutEffect, useRef, useState } from "react"
import { type Cat } from "./game"
import { ink, paper, modelSprite } from "./pixels"
import { nightPicture } from "./boatArt"
import { drawings, letter, wishes } from "./boatGame"
import { Actions, useGame } from "./shared"
import { Download } from "./icons"
import { openAlbum } from "./albumPage"
import "./boat.css"

async function savePicture(scene: HTMLCanvasElement, cat: Cat) {
  const { day, wish } = cat.boat!.photo!
  const out = document.createElement("canvas")
  out.width = 1536
  out.height = 1152
  const ctx = out.getContext("2d")!
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, out.width, out.height)
  ctx.fillStyle = paper
  ctx.fillRect(12, 12, 1512, 1128)
  ctx.imageSmoothingEnabled = !!modelSprite
  ctx.drawImage(scene, 40, 36, 1456, 936)
  await document.fonts.load("60px VT323", "Đêm hoa đăng")
  ctx.textAlign = "center"
  ctx.fillStyle = "#ab403c"
  ctx.font = "64px VT323"
  ctx.fillText(cat.name + " và Mực • Đêm hoa đăng • Ngày " + day, 768, 1045, 1420)
  ctx.fillStyle = ink
  ctx.font = "50px VT323"
  ctx.fillText(wishes[wish], 768, 1100, 1400)
  const a = document.createElement("a")
  a.download = "meo-oi-hoa-dang-" + day + ".png"
  a.href = out.toDataURL()
  a.click()
}

export default function BoatPhoto({ cat, full = false }: { cat: Cat; full?: boolean }) {
  const game = useGame()
  const [saving, setSaving] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const boat = cat.boat!,
    photo = boat.photo
  useLayoutEffect(() => {
    if (photo) nightPicture(canvas.current!.getContext("2d")!, cat)
  }, [cat, photo])
  async function download() {
    if (saving) return
    setSaving(true)
    try {
      await savePicture(canvas.current!, cat)
    } catch {
      game.notify("Chưa lưu được ảnh. Thử lại trong Album nhé!")
    } finally {
      setSaving(false)
    }
  }
  const button = (
    <button className="gold" onClick={download} disabled={saving}>
      <Download size={18} />
      {saving ? "Đang lưu…" : "Lưu ảnh"}
    </button>
  )
  return (
    <>
      {photo && (
        <section className={"river-photo" + (full ? " river-play" : "")} aria-label="Đêm hoa đăng">
          <canvas
            width={modelSprite ? 672 : 224}
            height={modelSprite ? 432 : 144}
            ref={canvas}
            role="img"
            aria-label={cat.name + " và Mực bên hai chiếc đèn"}
          />
          <div className="river-info">
            <h3>{wishes[photo.wish]}</h3>
            <small>
              Ngày {photo.day} • {cat.name} và Mực
            </small>
            {full && !boat.letters?.length && <small>Mực hẹn gửi thư vào một ngày vắng tin.</small>}
            {!full && button}
          </div>
        </section>
      )}
      {full ? (
        <Actions>
          <button className="soft" onClick={() => openAlbum(game)}>
            Album
          </button>
          {button}
        </Actions>
      ) : (
        <details className="boat-mail">
          <summary>Thư trong thuyền giấy</summary>
          <p>{letter(cat)}</p>
          <small>Bé đã gửi hình {drawings[boat.reply!].toLowerCase()}.</small>
        </details>
      )}
    </>
  )
}
