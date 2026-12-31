import { useLayoutEffect, useRef, useState } from "react"
import { type Drawing } from "./boatState"
import { drawings, letter, sendDrawing } from "./boatGame"
import { drawMuc } from "./mucArt"
import { emblem } from "./boatArt"
import { Actions, Sheet, useGame } from "./shared"
import { PawPrint } from "./icons"
import BoatPond from "./BoatPond"
import BoatRace from "./BoatRace"
import "./boat.css"

function Flag({ id }: { id: Drawing }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => emblem(canvas.current!.getContext("2d")!, 10, 10, id), [id])
  return <canvas aria-hidden width={20} height={20} ref={canvas} />
}

function Letter() {
  const { g, update, meow, open, back } = useGame()
  const c = g.cat!,
    sent = c.boat!.reply
  const [id, choose] = useState<Drawing>(sent ?? "fish")
  const stamp = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => drawMuc(stamp.current!.getContext("2d")!, 34, 0, "happy", 76), [])
  return (
    <>
      <section className="river-letter">
        <div>
          <h3>
            <canvas ref={stamp} width={76} height={76} aria-hidden />
            Mực gửi {c.name}
          </h3>
          <p>
            {letter(c)}
            <PawPrint size={16} aria-hidden />
            <PawPrint size={16} aria-hidden />
          </p>
        </div>
        <div className="river-info">
          {sent ? (
            <p role="status">
              <Flag id={sent} /> Đã gửi hình {drawings[sent].toLowerCase()}!
            </p>
          ) : (
            <>
              <p>Vẽ gì lên lá cờ nhỉ?</p>
              <div className="river-choices" role="group" aria-label="Hình gửi Mực">
                {(["fish", "star"] as const).map((f) => (
                  <button key={f} aria-pressed={id === f} onClick={() => choose(f)}>
                    <Flag id={f} />
                    {drawings[f]}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
      <Actions>
        <button className="soft" onClick={back}>
          Trở lại
        </button>
        {sent ? (
          <button className="gold" onClick={() => open("regatta")}>
            Đua thuyền
          </button>
        ) : (
          <button
            className="gold"
            onClick={() => {
              update((s) => sendDrawing(s, id))
              meow("happy")
            }}
          >
            Gửi hình
          </button>
        )}
      </Actions>
    </>
  )
}

export default function BoatStory() {
  const { g, panel } = useGame()
  const race = panel === "regatta",
    night = panel === "lantern"
  return (
    <Sheet title={race ? "Đua thuyền cùng Mực" : night ? "Đêm hoa đăng" : "Thuyền giấy của Mực"}>
      {race ? <BoatRace /> : night ? <BoatPond night /> : g.cat!.boat?.read ? <Letter /> : <BoatPond />}
    </Sheet>
  )
}
