import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import { coatOf } from "./coats"
import { furnishings } from "./decor"
import { Piece } from "./DecorArt"
import BeddingArt from "./BeddingArt"
import { age } from "./game"
import { sky, slideCurtain } from "./room"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import { morning, cloth, cord } from "./curtainArt"
import "./curtain.css"

type Hand = { id: number; origin: DOMRect; offset: number }
type Touch = PointerEvent<HTMLDivElement>
type Phase = "waiting" | "walk" | "paw" | "rest"
const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)))

export default function Curtain() {
  const { g, update, meow, back } = useGame()
  const c = g.cat!
  const shade = c.room!.shade
  const value = shade?.open ?? 0
  const rain = shade?.rain ?? sky(age(g), 9).rain
  const bed = (c.rest !== "ready" && c.rest) || c.log.find((entry) => entry.rest)?.rest
  const scene = useRef<HTMLDivElement>(null)
  const wall = useRef<HTMLCanvasElement>(null)
  const fabric = useRef<HTMLCanvasElement>(null)
  const handle = useRef<HTMLCanvasElement>(null)
  const hand = useRef<Hand | null>(null)
  const follow = useRef({ look: -2, walkingUntil: 0 })
  const [phase, setPhase] = useState<Phase>(value === 100 ? "rest" : "waiting")

  // The fabric and its cord are separate so the ring never scales with the folds.
  function show(n: number) {
    scene.current!.style.setProperty("--slide", String(n))
    scene.current!.setAttribute("aria-valuenow", String(n))
    follow.current.look = n < 60 ? -3 : -1
  }
  useLayoutEffect(() => {
    cloth(fabric.current!.getContext("2d")!)
    cord(handle.current!.getContext("2d")!)
  }, [])
  useLayoutEffect(() => morning(wall.current!.getContext("2d")!, rain), [rain])
  useLayoutEffect(() => show(value), [value])
  useEffect(() => {
    if (phase !== "walk" && phase !== "paw") return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const skip = () => setPhase("rest")
    if (reduce.matches || !g.motion) return skip()
    const id = window.setTimeout(
      () => setPhase(phase === "walk" ? "paw" : "rest"),
      phase === "walk" ? 830 : 920,
    )
    reduce.addEventListener("change", skip)
    return () => {
      clearTimeout(id)
      reduce.removeEventListener("change", skip)
    }
  }, [phase, g.motion])

  function commit(n: number, wet = rain) {
    if (hand.current) return
    show(n)
    if (value === n && wet === rain) return
    update((s) => slideCurtain(s, n, wet))
    if (n === 100) {
      meow("happy")
      setPhase(
        !g.motion || matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "rest"
          : value === 100
            ? "paw"
            : "walk",
      )
    } else setPhase("waiting")
  }
  function cancel() {
    if (!hand.current) return
    hand.current = null
    delete scene.current!.dataset.held
    show(value)
  }
  useEffect(() => {
    window.addEventListener("resize", cancel)
    window.addEventListener("blur", cancel)
    return () => {
      window.removeEventListener("resize", cancel)
      window.removeEventListener("blur", cancel)
    }
  }, [value])
  function position(e: Touch, grip: Hand) {
    return clamp(((e.clientX - grip.origin.left) / grip.origin.width) * 192 - 20 - grip.offset)
  }
  function grab(e: Touch) {
    if (!e.isPrimary || e.button !== 0 || hand.current) return
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    const origin = el.getBoundingClientRect()
    const dx = ((e.clientX - origin.left) * 192) / origin.width - 20 - value
    const grip = (hand.current = { id: e.pointerId, origin, offset: Math.abs(dx) < 12 ? dx : 0 })
    el.dataset.held = ""
    show(position(e, grip))
  }
  function release(e: Touch) {
    const grip = hand.current
    if (!grip || e.pointerId !== grip.id) return
    if (e.clientY < grip.origin.top - 12 || e.clientY > grip.origin.bottom + 12) return cancel()
    const next = position(e, grip)
    hand.current = null
    delete e.currentTarget.dataset.held
    commit(next >= 94 ? 100 : next <= 6 ? 0 : next)
  }
  const settled = phase === "rest"
  const hint =
    phase === "walk"
      ? bed
        ? c.name + " tha " + (bed === "pillow" ? "gối" : "khăn") + " đến bên cửa sổ."
        : c.name + " rón rén lại gần…"
      : phase === "paw"
        ? rain
          ? "Chạm được giọt nước rồi!"
          : "Vồ lấy vệt nắng nào!"
        : settled
          ? rain
            ? "Bé chờ giọt mưa tiếp theo trên kính."
            : "Bé cuộn tròn trong vệt nắng ấm."
          : value
            ? "Kéo tiếp sang phải để bé lại gần."
            : "Nắm tua rua, kéo rèm sang phải cùng bé."
  return (
    <Sheet title={rain ? "Giọt mưa trên kính" : "Vệt nắng trên thảm"}>
      <section className="sill-play">
        <div
          className="morning"
          data-phase={phase}
          data-rain={rain}
          ref={scene}
          role="slider"
          tabIndex={0}
          aria-label="Độ mở rèm"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          onPointerDown={grab}
          onPointerMove={(e) => {
            const grip = hand.current
            if (grip?.id === e.pointerId) show(position(e, grip))
          }}
          onPointerUp={release}
          onPointerCancel={(e) => {
            if (hand.current?.id === e.pointerId) cancel()
          }}
          onLostPointerCapture={(e) => {
            if (hand.current?.id === e.pointerId) cancel()
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && hand.current) {
              e.preventDefault()
              cancel()
              return
            }
            const next: Record<string, number> = {
              ArrowRight: value + 10,
              ArrowUp: value + 10,
              ArrowDown: value - 10,
              ArrowLeft: value - 10,
              Home: 0,
              End: 100,
            }
            if (!Object.hasOwn(next, e.key)) return
            e.preventDefault()
            commit(clamp(next[e.key]))
          }}
        >
          <canvas ref={wall} width={192} height={128} aria-hidden />
          {rain && (
            <div className="pane" aria-hidden>
              <i />
              <i />
              <i />
              <i />
            </div>
          )}
          <Piece id={furnishings(g).rug} className="sun-rug" />
          <div className="beam" aria-hidden />
          <canvas ref={fabric} className="pleats" width={128} height={72} aria-hidden />
          <div className="tassel">
            <canvas ref={handle} width={19} height={60} aria-hidden />
          </div>
          <div className="sill-kitten">
            <CatImage
              animated
              coat={coatOf(c)}
              pose={
                phase === "walk"
                  ? "walking"
                  : phase === "paw"
                    ? "batLeft"
                    : settled && !rain
                      ? "sleeping"
                      : "normal"
              }
              follow={follow}
            />
            {bed && phase !== "waiting" && (
              <div className="carried-bed">
                <BeddingArt item={bed} />
              </div>
            )}
          </div>
        </div>
        <p className="center" role="status">
          {hint}
        </p>
      </section>
      <Actions>
        <button className="soft" onClick={back}>
          Trở lại
        </button>
        <button className="soft" onClick={() => commit(value, !rain)}>
          {rain ? "Đón nắng" : "Ngắm mưa"}
        </button>
        <button className="gold" onClick={() => commit(value === 100 ? 0 : 100)}>
          {value === 100 ? "Khép rèm" : "Mở rèm"}
        </button>
      </Actions>
    </Sheet>
  )
}
