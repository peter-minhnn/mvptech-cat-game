import { useLayoutEffect, useRef } from "react"
import { coatOf } from "./coats"
import { CatImage, Actions, useGame } from "./shared"
import { drawMuc } from "./mucArt"
import { vessel, waterside } from "./boatArt"
import { paddle, restartRace, score } from "./boatGame"
import { laps } from "./boatState"
import { age } from "./game"
import { sky } from "./room"
import { modelSprite } from "./pixels"

export default function BoatRace() {
  const { g, open, back, update, meow } = useGame()
  const c = g.cat!,
    b = c.boat!,
    n = b.strokes.length,
    points = score(b.strokes)
  const done = n === laps
  const scene = useRef<HTMLCanvasElement>(null)
  const player = useRef<HTMLCanvasElement>(null)
  const muc = useRef<HTMLCanvasElement>(null)
  const paddleMark = useRef<HTMLElement>(null)
  const rain = sky(age(g), 12).rain
  useLayoutEffect(() => {
    const ctx = scene.current!.getContext("2d")!
    ctx.imageSmoothingEnabled = false
    waterside(ctx, "race", rain)
    drawMuc(ctx, 153, 4, "normal", 56)
    vessel(player.current!.getContext("2d")!, b.reply)
    vessel(muc.current!.getContext("2d")!, undefined, true)
  }, [b.reply, rain])
  function row() {
    if (done || !paddleMark.current) return
    // Read the displayed marker on a stroke only. CSS moves it between strokes.
    const mark = paddleMark.current.getBoundingClientRect()
    const lane = paddleMark.current.parentElement!.getBoundingClientRect()
    const offset = Math.abs((mark.left + mark.width / 2 - lane.left) / lane.width - 0.5)
    const power = offset <= 0.13 ? 3 : offset <= 0.32 ? 2 : 1
    update((s) => paddle(s, n, power))
    if (n === laps - 1) meow("happy")
  }
  const delta = points - 2 * n
  const finish = done
    ? delta > 0
      ? "Bé về nhất!"
      : delta < 0
        ? "Mực cán đích trước!"
        : "Hai chiếc thuyền về cùng lúc!"
    : ""
  // At the finish the faster boat touches the flag, even in a tie.
  const x = (rival: boolean) =>
    done ? 80 - Math.max(0, rival ? delta : -delta) * 3 : 3 + n * 14 + (rival ? 0 : delta * 2)
  return (
    <>
      <section className="river-play">
        <div className="river-scene regatta" data-start={!n}>
          <canvas width={224} height={144} ref={scene} aria-hidden />
          {rain && (
            <span className="river-rain">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <i key={i} style={{ animationDelay: -i * 0.29 + "s" }} />
              ))}
            </span>
          )}
          <div className="crew">
            <CatImage coat={coatOf(c)} animated pose={done ? "happy" : n % 2 ? "bat" : "normal"} />
          </div>
          {[false, true].map((rival) => (
            <div
              key={String(rival)}
              className={"racer" + (rival ? " rival" : "")}
              style={{ transform: "translateX(" + x(rival) * 6.25 + "%)" }}
            >
              {n > 0 && <i key={n} className="water-ring" />}
              <canvas
                width={modelSprite ? 144 : 48}
                height={modelSprite ? 120 : 40}
                ref={rival ? muc : player}
                role="img"
                aria-label={rival ? "Thuyền đỏ của Mực" : "Thuyền xanh của bé"}
              />
            </div>
          ))}
        </div>
        <div className="river-info">
          <div className="race-count">
            <b>
              Nhịp {n}/{laps}
            </b>
            <span>
              Bé {points} · Mực {n * 2}
            </span>
          </div>
          {!done && (
            <div className="stroke-meter" aria-hidden>
              <i
                ref={paddleMark}
                key={n}
                style={{
                  animationDuration: 1350 - n * 125 + "ms",
                  animationDirection: n % 2 ? "alternate-reverse" : "alternate",
                }}
              />
            </div>
          )}
          <p role="status">
            {done
              ? finish + " Kỷ lục " + b.best + "/15."
              : (n ? "+" + b.strokes[n - 1] + " điểm! " : "Thuyền xanh của bé. ") +
                "Bấm Chèo khi phao vào vạch xanh."}
          </p>
        </div>
      </section>
      <Actions>
        {done ? (
          <button className="soft" onClick={() => update(restartRace)}>
            Đua lại
          </button>
        ) : (
          <button className="soft" onClick={back}>
            Trở lại
          </button>
        )}
        {done ? (
          <button className="gold" onClick={() => open("lantern")}>
            {b.photo ? "Xem ảnh" : "Thả đèn"}
          </button>
        ) : (
          <button className="gold" onClick={row}>
            Chèo
          </button>
        )}
      </Actions>
    </>
  )
}
