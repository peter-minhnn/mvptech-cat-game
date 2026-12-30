import { useLayoutEffect, useRef, useState, useTransition } from "react"
import { openAlbum } from "./albumPage"
import { coatOf } from "./coats"
import { catPose } from "./game"
import { displayPlant } from "./gardenGame"
import { Check, PawPrint } from "./icons"
import { journeyFor, type Destination } from "./journeyGame"
import { drawJourney } from "./journeyArt"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import "./journey.css"

function TrailMap() {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => drawJourney(ref.current!.getContext("2d")!), [])
  return <canvas ref={ref} width={240} height={152} aria-hidden />
}

export default function Journey() {
  const game = useGame()
  const { g, open, close, back, update } = game
  const [preview, inspect] = useState<number>()
  const [pending, start] = useTransition()
  const route = journeyFor(g)
  if (!route) return null
  const { day, current, today, steps, done } = route
  const selected = preview === undefined ? today : steps[preview]
  function visit(action: Destination) {
    if (pending) return
    start(() => {
      if (action.panel === "album") return openAlbum(game)
      const flower = action.flower
      if (flower) update((s) => displayPlant(s, flower, true))
      open(action.panel)
    })
  }
  return (
    <Sheet title="Hành trình của bé">
      <div className="journey">
        <div className="journey-count">
          <span>
            Ngày {day} bên {g.cat!.name}
          </span>
          <b>
            <PawPrint size={20} />
            {done}/{steps.length} mốc
          </b>
        </div>
        <div className="journey-map" role="group" aria-label="Chạm từng mốc để chơi hoặc xem cách mở">
          <TrailMap />
          {steps.map((step, i) => {
            const active = current === i
            const state = step.done ? "đã xong" : step.action ? "đã mở" : "xem cách mở"
            const action = step.action
            return (
              <button
                key={step.name}
                className="journey-stop"
                data-done={step.done || undefined}
                data-selected={i === (preview ?? current) || undefined}
                style={{ gridColumn: i < 3 ? i + 1 : 6 - i, gridRow: i < 3 ? 1 : 2 }}
                aria-label={i + 1 + ". " + step.name + ", " + state}
                aria-current={active ? "step" : undefined}
                onClick={() => (action ? visit(action) : inspect(active ? undefined : i))}
              >
                <span>{step.name}</span>
                <b aria-hidden>
                  {step.done ? (
                    <Check />
                  ) : active || action ? (
                    <PawPrint />
                  ) : (
                    <svg viewBox="0 0 16 16" shapeRendering="crispEdges">
                      <path
                        fill="currentColor"
                        fillRule="evenodd"
                        d="M3 7h1V3h2V1h4v2h2v4h1v8H3zM6 7h4V4H6zM7 9h2v3H7z"
                      />
                    </svg>
                  )}
                </b>
              </button>
            )
          })}
        </div>
        <div className="journey-guide" role="status">
          <CatImage coat={coatOf(g.cat!)} pose={catPose(g)} animated />
          <div>
            <h3>{selected.title}</h3>
            <p>{selected.hint}</p>
          </div>
        </div>
      </div>
      <Actions>
        <button className="soft" onClick={back}>
          Nhật ký
        </button>
        {preview !== undefined ? (
          <button className="gold" onClick={() => inspect(undefined)}>
            Hôm nay
          </button>
        ) : (
          <button
            className="gold"
            disabled={pending}
            onClick={() => (today.action ? visit(today.action) : close())}
          >
            {pending ? "Đang mở…" : (today.action?.label ?? "Về với bé")}
          </button>
        )}
      </Actions>
    </Sheet>
  )
}
