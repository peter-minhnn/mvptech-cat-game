import { useLayoutEffect, useRef, useState, useTransition } from "react"
import { openAlbum } from "./albumPage"
import type { Sill } from "./garden"
import type { Plot } from "./gardenGame"
import { hangOrnament, letterFor, ornaments } from "./gardenMail"
import { Check, PawPrint, X } from "./icons"
import { useGame } from "./shared"
import { drawMuc } from "./mucArt"
import SillCharm from "./SillCharm"
import "./gardenLetter.css"

type Props = { plots: Plot[]; sill?: Sill; dismiss: () => void }

export default function GardenLetter({ plots, sill, dismiss }: Props) {
  const game = useGame()
  const { g, update, close, meow } = game
  const letter = letterFor(g.cat!, plots)!
  const [item, select] = useState<Sill>(sill ?? "bell")
  const [opening, start] = useTransition()
  const dialog = useRef<HTMLDialogElement>(null)
  const stamp = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    drawMuc(stamp.current!.getContext("2d")!, 30, 0, "happy", 70)
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  const hanging = item === sill
  function confirm() {
    if (!hanging) {
      update((s) => hangOrnament(s, item))
      meow("happy")
    } else if (letter.together) {
      start(() => openAlbum(game))
    } else close()
  }
  return (
    <dialog
      className="sheet garden-letter"
      aria-labelledby="garden-letter-title"
      ref={dialog}
      onClick={(e) => {
        if (e.target === dialog.current) dismiss()
      }}
      onCancel={(e) => {
        e.preventDefault()
        e.stopPropagation()
        dismiss()
      }}
    >
      <div className="paper">
        <div className="sheet-title" tabIndex={-1}>
          <PawPrint />
          <h2 id="garden-letter-title">Thư mời từ khu vườn</h2>
          <button className="plain" onClick={dismiss} aria-label="Gấp thư">
            <X />
          </button>
        </div>
        <div className="letter-story">
          <div className="letter-sender">
            <canvas
              className="cat-art"
              ref={stamp}
              aria-hidden
              width={70}
              height={70}
              style={{ width: 58 }}
            />
            <h3>Mực gửi {g.cat!.name}</h3>
          </div>
          <p>{letter.text}</p>
          <p>{letter.hint}</p>
        </div>
        <div className="sill-choice">
          <p role="status">
            {hanging ? "Đã treo " + ornaments[item] + " bên cửa sổ!" : "Mình treo gì bên cửa sổ nhỉ?"}
          </p>
          <div role="group" aria-label="Đồ trang trí bậu cửa">
            {(["bell", "fish"] as const).map((id) => (
              <button key={id} className="soft" aria-pressed={id === item} onClick={() => select(id)}>
                <SillCharm item={id} />
                {ornaments[id]}
                {id === item && <Check size={18} />}
              </button>
            ))}
          </div>
        </div>
        <div className="letter-actions">
          <button className="soft" onClick={dismiss}>
            Về vườn
          </button>
          <button className="gold" disabled={opening} onClick={confirm}>
            {opening
              ? "Đang mở…"
              : !hanging
                ? "Treo lên"
                : letter.together
                  ? "Xem ảnh chung"
                  : "Về với bé"}
          </button>
        </div>
      </div>
    </dialog>
  )
}
