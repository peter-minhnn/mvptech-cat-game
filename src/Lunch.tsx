import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import { coatOf } from "./coats"
import { age, type Flavor } from "./game"
import { flavors } from "./flavor"
import { chooseForMuc, slideBowl } from "./lunchGame"
import { lunchWindow } from "./lunchArt"
import { sky } from "./room"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import { Bag, useRustle } from "./Snack"
import { Bowl } from "./CareTools"
import { ChevronRight, Heart } from "./icons"
import "./lunch.css"

type Grip = { id: number; bounds: DOMRect; offset: number }
type Touch = PointerEvent<HTMLDivElement>
const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)))

export default function Lunch() {
  const { g, update, meow, back, close } = useGame()
  const c = g.cat!,
    lunch = c.lunch!
  const { flavor, slide, day } = lunch
  const own = c.taste!.favorite
  const swap = flavor !== own
  const rain = sky(day ?? age(g), 12).rain
  const rustle = useRustle(g.mute)
  const landscape = useRef<HTMLCanvasElement>(null)
  const scene = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const hand = useRef<Grip | null>(null)
  const ownLook = useRef({ look: 2, walkingUntil: 0 })
  const mucLook = useRef({ look: -3, walkingUntil: 0 })
  const [near, setNear] = useState(slide >= 67)
  const reaching = useRef(near)
  const [reaction, setReaction] = useState<"nibble" | "happy">()

  useLayoutEffect(() => lunchWindow(landscape.current!.getContext("2d")!, rain), [rain])

  // Match the two poses to the handoff. The saved ending is already final on interruption.
  useLayoutEffect(() => {
    if (!day) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const skip = () => setReaction("happy")
    if (!g.motion || reduce.matches) return skip()
    const bite = window.setTimeout(() => setReaction("nibble"), swap ? 1180 : 370)
    const done = window.setTimeout(skip, swap ? 2110 : 950)
    function finish() {
      clearTimeout(bite)
      clearTimeout(done)
      skip()
    }
    reduce.addEventListener("change", finish)
    return () => {
      clearTimeout(bite)
      clearTimeout(done)
      reduce.removeEventListener("change", finish)
    }
  }, [g.motion, day, swap])

  function choose(f: Flavor) {
    if (day || hand.current) return
    update((s) => chooseForMuc(s, f))
    void rustle()
  }

  // Two bowl widths separate the start and the place mat. Read layout only on pickup.
  function show(n: number) {
    scene.current!.style.setProperty("--pass", String(n))
    if (!day) track.current!.setAttribute("aria-valuenow", String(n))
    ownLook.current.look = n < 45 ? 1 : 3
    mucLook.current.look = n < 65 ? -3 : -1
    if (n >= 67 !== reaching.current) {
      reaching.current = n >= 67
      setNear(reaching.current)
    }
  }
  useLayoutEffect(() => show(slide), [slide])

  function cancel() {
    if (!hand.current) return
    hand.current = null
    delete scene.current!.dataset.held
    show(slide)
  }
  useEffect(() => {
    window.addEventListener("resize", cancel)
    window.addEventListener("blur", cancel)
    return () => {
      window.removeEventListener("resize", cancel)
      window.removeEventListener("blur", cancel)
    }
  }, [slide])
  function commit(n: number) {
    if (day || hand.current) return
    show(n)
    if (slide === n) return
    update((s) => slideBowl(s, n))
    if (n === 100) meow("happy")
  }
  function position(e: Touch, grip: Grip) {
    return clamp(((e.clientX - grip.bounds.left) / grip.bounds.width - 0.4 - grip.offset) / 0.0036)
  }
  function grab(e: Touch) {
    if (day || hand.current || !e.isPrimary || e.button !== 0) return
    const bounds = e.currentTarget.getBoundingClientRect()
    const offset = (e.clientX - bounds.left) / bounds.width - 0.4 - slide * 0.0036
    e.currentTarget.setPointerCapture(e.pointerId)
    const grip = (hand.current = {
      id: e.pointerId,
      bounds,
      offset: Math.abs(offset) <= 0.095 ? offset : 0,
    })
    scene.current!.dataset.held = ""
    show(position(e, grip))
  }
  function release(e: Touch) {
    const grip = hand.current
    if (!grip || e.pointerId !== grip.id) return
    const { top, bottom, left, right } = grip.bounds
    if (e.clientY < top - 14 || e.clientY > bottom + 14 || e.clientX < left - 6 || e.clientX > right + 6)
      return cancel()
    const n = position(e, grip)
    hand.current = null
    delete scene.current!.dataset.held
    commit(n >= 92 ? 100 : n)
  }
  const ending = swap
    ? "Mực khều tô đỏ, đẩy tô xanh về phía bé. Đổi món nhé!"
    : "Cùng mê " + flavors[own].toLowerCase() + "! Cộp… hai cái trán chạm nhau."
  const cue = near
    ? "Mực chìa chân rồi. Đẩy tô thêm chút nữa!"
    : "Chọn vị cho Mực rồi trượt tô xanh sang phải."
  return (
    <Sheet title="Bữa trưa bên cửa sổ">
      <section className="lunch-table">
        <div
          ref={scene}
          className="lunch-view"
          data-end={day ? (swap ? "swap" : "share") : undefined}
          data-near={near}
        >
          <canvas ref={landscape} width={208} height={136} aria-hidden />
          {rain && (
            <div className="lunch-rain" aria-hidden>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <i key={i} style={{ animationDelay: -0.38 * i + "s" }} />
              ))}
            </div>
          )}
          <div className="lunch-host">
            <CatImage
              coat={coatOf(c)}
              animated
              pose={reaction ?? (near ? "normal" : "bat")}
              follow={ownLook}
            />
          </div>
          <div className="lunch-muc">
            <CatImage
              coat="calico"
              animated
              pose={reaction ?? (near ? "batLeft" : "normal")}
              follow={mucLook}
            />
            <svg viewBox="0 0 23 11" aria-hidden shapeRendering="crispEdges">
              <path
                fill="currentColor"
                d="M0 1h2V0h5v1h2v1h5V1h2V0h5v1h2v9h-2v1h-5v-1h-2V9H9v1H7v1H2v-1H0z"
              />
              <path fill="#e55556" d="M2 2h5v1h2v5H7v1H2zM21 2h-5v1h-2v5h2v1h5z" />
              <path fill="#ffb4a0" d="M3 3h3v2H3zm14 0h3v2h-3z" />
              <path fill="#ffda65" d="M10 4h3v3h-3z" />
            </svg>
          </div>
          {day && <Heart className="lunch-heart" aria-hidden />}
          {day && !swap && <i className="lunch-crumb" aria-hidden />}
          <div
            className="lunch-track"
            ref={track}
            role={day ? "img" : "slider"}
            aria-label={day ? ending : "Tô xanh của Mực"}
            tabIndex={day ? undefined : 0}
            aria-valuenow={day ? undefined : slide}
            aria-valuemin={day ? undefined : 0}
            aria-valuemax={day ? undefined : 100}
            onPointerDown={grab}
            onPointerMove={(e) => {
              const grip = hand.current
              if (grip?.id === e.pointerId) show(position(e, grip))
            }}
            onPointerUp={release}
            onPointerCancel={(e) => {
              if (e.pointerId === hand.current?.id) cancel()
            }}
            onLostPointerCapture={(e) => {
              if (e.pointerId === hand.current?.id) cancel()
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape" && hand.current) {
                e.preventDefault()
                cancel()
                return
              }
              const keys: Record<string, number> = {
                ArrowRight: slide + 10,
                ArrowUp: slide + 10,
                ArrowLeft: slide - 10,
                ArrowDown: slide - 10,
                Home: 0,
                End: 100,
                Enter: 100,
                " ": 100,
              }
              if (!Object.hasOwn(keys, e.key)) return
              e.preventDefault()
              commit(clamp(keys[e.key]))
            }}
          >
            {!day && slide < 30 && (
              <span className="lunch-arrows">
                <ChevronRight />
                <ChevronRight />
              </span>
            )}
            <div className="lunch-red" data-taste={own}>
              <Bowl full />
            </div>
            <div className="lunch-blue" data-taste={flavor}>
              <Bowl full blue />
            </div>
          </div>
        </div>
        <div className="lunch-menu">
          <p className="center" role="status">
            {day ? ending : cue}
          </p>
          {!day ? (
            <div className="lunch-flavors" role="group" aria-label="Chọn vị cho Mực">
              {(["tuna", "chicken"] as const).map((f) => (
                <button key={f} aria-pressed={flavor === f} onClick={() => choose(f)}>
                  <Bag flavor={f} />
                  {flavors[f]}
                </button>
              ))}
            </div>
          ) : (
            <small>
              Ngày {day} • {age(g) === day ? "Mai ghé cửa sổ nhận thư nhé!" : "Đã ghi vào Nhật ký"}
            </small>
          )}
        </div>
      </section>
      <Actions>
        <button className="soft" onClick={back}>
          Trở lại
        </button>
        {day ? (
          <button className="gold" onClick={close}>
            Về phòng
          </button>
        ) : (
          <button className="gold" onClick={() => commit(100)}>
            Đẩy tô
          </button>
        )}
      </Actions>
    </Sheet>
  )
}
