import { useEffect, useRef, useState, type RefObject, type PointerEvent } from "react"
import type { Pose } from "./pixels"
import { age, canExplore, log } from "./game"
import { growth, learn, toys } from "./houseState"
import { useGame } from "./shared"

type Props = {
  cat: RefObject<HTMLButtonElement | null>
  follow: RefObject<{ look: number; walkingUntil: number }>
  suggest: boolean
  toy: number
  offered?: number
  nudge?: number
  busy: (active: boolean) => void
  react: (pose?: Pose) => void
  explore: () => void
}
type Grip = {
  id: number
  startX: number
  startY: number
  origin: number
  floor: number
  radius: number
  time: number
  x: number
  y: number
  vx: number
  vy: number
  moved: boolean
  invited: boolean
}
const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(x, max))
export function Toy({ id }: { id: number }) {
  if (!id) return <span />
  return (
    <svg viewBox="0 0 32 32" aria-hidden shapeRendering="crispEdges">
      {id === 1 ? (
        <>
          <path fill="#32223a" d="M4 3h15v3h4v5h3v6h4v11H12v-4H9v-5H6v-4H2V6h2z" />
          <path fill="#ffe3b9" d="M5 6h11v3h4v5h-7v4H9v-5H5z" />
          <path fill="#db6a55" d="M10 16h5v-4h7v4h2v3h4v7H14v-5h-4z" />
          <path fill="#fff7d9" d="M11 17h6v-3h4v3h-3v3h-6z" />
          <path fill="#9b3b45" d="M15 23h13v3H15z" />
        </>
      ) : (
        <>
          <path fill="#292338" d="M4 26h3V12h5V8h7V5h7V3h3v13h-3v6h-5v3H10v3H7v3H4z" />
          <path fill="#68aa66" d="M9 23V13h5v-3h7V7h6v8h-3v6h-5v2z" />
          <path fill="#c2df7e" d="M9 23v-3h4v-4h4v-3h4v-3h3v3h-2v3h-4v3h-4v4z" />
        </>
      )}
    </svg>
  )
}
export default function MatToy({
  cat,
  follow,
  suggest,
  toy: base,
  offered,
  nudge,
  busy,
  react,
  explore,
}: Props) {
  const [held, pin] = useState<number>()
  const toy = held ?? nudge ?? offered ?? base
  const { g, meow, update, panel } = useGame()
  const button = useRef<HTMLButtonElement>(null)
  const grip = useRef<Grip | null>(null),
    raf = useRef(0),
    skip = useRef(false)
  const reduced = useRef<MediaQueryList | null>(null)
  const quiet = () => !g.motion || reduced.current?.matches
  const leap = useRef<Animation | null>(null)
  const rolling = useRef<Animation[]>([])
  function stopRoll() {
    for (const animation of rolling.current) animation.cancel()
    rolling.current = []
  }
  // The paw reaches the toy at 400 ms. Pause within reach, then roll back.
  // Translation and rotation share a timeline so the yarn never skids.
  useEffect(() => {
    if (nudge === undefined || grip.current || quiet()) return
    const b = button.current!
    const r = b.getBoundingClientRect()
    const edge = r.left + r.width / 2 - innerWidth / 2
    // Leave a full finger's width to the bowl, including on short landscape screens.
    const distance = -edge - Math.min(edge * 0.44, edge * 0.98 - r.width - 4)
    const motion = { duration: 4200, fill: "both" as const }
    const frames = (transform: string) => [
      { offset: 0, transform: "none" },
      { offset: 0.095, transform: "none", easing: "cubic-bezier(.2,.6,.37,1)" },
      { offset: 0.38, transform },
      { offset: 0.76, transform, easing: "ease-in-out" },
      { offset: 1, transform: "none" },
    ]
    rolling.current = [
      b.animate(frames("translateX(" + distance + "px)"), motion),
      b.firstElementChild!.animate(frames("rotate(" + spin(distance, r.width * 0.41) + "rad)"), motion),
    ]
    window.addEventListener("resize", stopRoll)
    return () => {
      stopRoll()
      window.removeEventListener("resize", stopRoll)
    }
  }, [nudge])
  function relax() {
    leap.current?.cancel()
    leap.current = null
    react()
  }
  const energy = [0.32, 0.24, 0.14][growth(age(g))]
  function reset() {
    cancelAnimationFrame(raf.current)
    grip.current = null
    pin(undefined)
    relax()
    const b = button.current
    if (b) {
      delete b.dataset.air
      b.style.transform = ""
      ;(b.firstElementChild as HTMLElement).style.transform = ""
    }
    cat.current?.style.removeProperty("--follow")
    follow.current.look = 0
    busy(false)
  }
  function spin(x: number, radius: number) {
    return toy === 0 ? x / radius : toy === 1 ? clamp(x / 170, -0.8, 0.8) : Math.sin(x / 54) * 0.95
  }
  function draw(a: Grip) {
    const b = button.current!
    b.style.transform = "translate3d(" + a.x + "px," + a.y + "px,0)"
    ;(b.firstElementChild as HTMLElement).style.transform =
      "rotate(" + spin(a.x, a.radius) + "rad) scale(" + (a.id >= 0 ? 1.09 : 1) + ")"
    const offset = a.origin + a.x - innerWidth / 2
    follow.current.look = clamp(Math.round(offset / 20), -3, 3)
    if (!quiet())
      cat.current?.style.setProperty(
        "--follow",
        clamp(offset * energy, -innerWidth * 0.12, innerWidth * 0.12) + "px",
      )
  }
  function start(id: number, x: number, y: number) {
    const flying = grip.current
    if (id >= 0 && flying && flying.id < 0) {
      cancelAnimationFrame(raf.current)
      // Grab the moving toy at its painted position without snapping back to the rug.
      relax()
      flying.id = id
      flying.startX = x - flying.x
      flying.startY = y - flying.y
      flying.vx = flying.vy = 0
      flying.time = performance.now()
      skip.current = true
      button.current!.dataset.air = "held"
      return flying
    }
    reset()
    const b = button.current!
    // Preserve the painted position when taking over a roll or a carried toy.
    const invited = nudge !== undefined
    const from = offered !== undefined || invited ? b.getBoundingClientRect() : null
    if (from) {
      stopRoll()
      pin(toy)
      b.dataset.air = "held"
    }
    const r = b.getBoundingClientRect()
    const dx = from ? from.left - r.left : 0,
      dy = from ? from.top - r.top : 0
    const a: Grip = {
      id,
      startX: x - dx,
      startY: y - dy,
      origin: r.left + r.width / 2,
      floor: r.top + r.height / 2,
      radius: Math.max(1, r.width * 0.41),
      time: performance.now(),
      x: dx,
      y: dy,
      vx: 0,
      vy: 0,
      moved: false,
      invited,
    }
    grip.current = a
    if (from) draw(a)
    return a
  }
  function move(e: PointerEvent) {
    const a = grip.current
    if (!a || a.id !== e.pointerId) return
    const x = clamp(e.clientX - a.startX, a.radius - a.origin, innerWidth - a.origin - a.radius)
    const y = clamp(e.clientY - a.startY, a.radius - a.floor, 0)
    if (!a.moved && Math.hypot(x - a.x, y - a.y) < 5) return
    if (!a.moved) {
      a.moved = true
      pin(toy)
      skip.current = true
      busy(true)
      button.current!.dataset.air = "held"
    }
    const now = performance.now(),
      dt = Math.max(5, now - a.time)
    if (x !== a.x || y !== a.y || dt > 80) {
      const keep = dt > 80 ? 0 : 0.45
      a.vx = clamp(keep * a.vx + ((1 - keep) * (x - a.x)) / dt, -1.8, 1.8)
      a.vy = clamp(keep * a.vy + ((1 - keep) * (y - a.y)) / dt, -1.6, 1.6)
      a.time = now
    }
    a.x = x
    a.y = y
    draw(a)
  }
  function release(a: Grip, cancel = false) {
    a.id = -1
    if (a.invited && !a.moved) {
      // A tap sends the invitation back to the cat. A cancellation earns nothing.
      skip.current = true
      busy(true)
      a.moved = true
      a.vx = a.origin + a.x < innerWidth / 2 ? 1.1 : -1.1
      a.vy = -0.63
    }
    if (!a.moved) {
      reset()
      return
    }
    if (!cancel) {
      update((state) => {
        const c = state.cat
        if (!c || !canExplore(c)) return
        const h = (c.house ??= {})
        h.toys = [...(h.toys ?? []).slice(-5), toy]
        if (h.playedOn !== age(state)) {
          h.playedOn = age(state)
          if (!toy) learn(c, "ball")
          log(
            state,
            "Trên thảm • " + c.name + " vồ lấy " + toys[toy].toLowerCase() + " rồi đẩy lại cho bạn.",
          )
        }
      })
      meow("happy")
      if (toy !== 0 && !quiet())
        leap.current = cat.current!.animate(
          [{ translate: "0 0" }, { translate: "0 -7%", offset: 0.4 }, { translate: "0 0" }],
          { duration: 380, easing: "ease-out", composite: "add" },
        )
    }
    if (quiet()) return reset()
    button.current!.dataset.air = cancel ? "home" : "flying"
    const began = performance.now()
    const ball = !cancel && toy === 0
    const tired = !!(g.cat?.missed || g.cat?.recovering || growth(age(g)) === 2)
    const fast = !tired && Math.hypot(a.vx, a.vy) > 0.74
    const mystery = ball && g.cat?.house?.chime?.choices.length === 5 && !g.cat.house.va
    const duration = cancel ? 0 : toy === 1 ? 120 : toy === 2 ? 740 : fast ? 410 : 280
    const hold = fast ? 90 : tired ? 340 : 245
    let paw = 0,
      approach = 0,
      contact = false
    let last = began,
      fromX = 0,
      fromY = 0,
      catching = false
    function tick(t: number) {
      if (grip.current !== a) return
      const dt = clamp(t - last, 0, 32)
      last = t
      if (t - began < duration) {
        a.x += a.vx * dt
        a.vy += dt * (toy === 2 ? 0.0016 : 0.0043)
        a.y += a.vy * dt
        if (a.y >= 0) {
          a.y = 0
          a.vy = Math.abs(a.vy) < 0.18 ? 0 : -Math.abs(a.vy) * 0.48
        }
        if (a.y < a.radius - a.floor) {
          a.y = a.radius - a.floor
          a.vy = Math.abs(a.vy) * 0.4
        }
        const next = clamp(a.x, a.radius - a.origin, innerWidth - a.origin - a.radius)
        if (a.x !== next) {
          a.vx *= -0.66
          a.x = next
        }
        a.vx *= Math.exp(-dt * (toy === 2 ? 0.005 : 0.002))
      } else {
        if (!catching) {
          catching = true
          fromX = a.x
          fromY = a.y
          if (ball) {
            // The resting button is 0.45 cat widths to the right of the rug centre.
            const center = innerWidth / 2 - a.origin
            const left = fromX < center
            paw = center + Math.abs(center) * (left ? -0.73 : 0.48)
            const side = left ? "batLeft" : "bat"
            approach = fast ? 185 : 235
            react(tired ? "lying" : fast ? "pounce" : side)
            if (fast && cat.current)
              leap.current = cat.current.animate(
                [{ translate: "0 0" }, { translate: "0 -9%", offset: 0.46 }, { translate: "0 0" }],
                { duration: approach, easing: "ease-out", composite: "add" },
              )
          }
        }
        if (ball) {
          const elapsed = t - began - duration
          const toward = clamp(elapsed / approach, 0, 1)
          const back = clamp((elapsed - approach - hold) / 340, 0, 1)
          if (toward === 1 && !contact && back < 1) {
            contact = true
            if (!tired) react(paw < innerWidth / 2 - a.origin ? "batLeft" : "bat")
          }
          a.x = (paw + (fromX - paw) * (1 - toward) ** 2) * (1 - back) ** 2
          a.y = fromY * (1 - toward) ** 2 - Math.sin(Math.PI * back) * a.radius * (fast ? 0.94 : 0.28)
          if (back === 1) {
            if (!mystery) return reset()
            const roll = clamp((elapsed - approach - hold - 340) / 590, 0, 1)
            if (roll === 1) return reset()
            a.x = -Math.sin(roll * Math.PI) * a.radius * 2.7
            if (contact) {
              contact = false
              react("lying")
            }
          }
          draw(a)
          raf.current = requestAnimationFrame(tick)
          return
        }
        const k = clamp((t - began - duration) / (cancel ? 215 : 410), 0, 1)
        a.x = fromX * (1 - k) ** 2
        a.y = fromY * (1 - k) ** 2 - (cancel ? 0 : Math.sin(k * Math.PI) * a.radius * 0.7)
        if (k === 1) return reset()
      }
      draw(a)
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }
  function toss(side: number) {
    const a = start(-1, 0, 0)
    busy(true)
    a.moved = true
    a.vx = side * 1.1
    a.vy = -0.63
    release(a)
  }
  useEffect(() => {
    const off = () => {
      if (grip.current) reset()
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && grip.current) {
        e.preventDefault()
        release(grip.current, true)
      }
    }
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    reduced.current = media
    window.addEventListener("resize", off)
    window.addEventListener("blur", off)
    document.addEventListener("visibilitychange", off)
    window.addEventListener("keydown", esc)
    media.addEventListener("change", off)
    return () => {
      off()
      window.removeEventListener("resize", off)
      window.removeEventListener("blur", off)
      document.removeEventListener("visibilitychange", off)
      window.removeEventListener("keydown", esc)
      media.removeEventListener("change", off)
    }
  }, [panel, g.motion, base])
  return (
    <button
      ref={button}
      className={"yarn floor-toy" + (suggest ? " sparkle" : "")}
      data-offer={offered !== undefined || undefined}
      data-nudge={nudge !== undefined || undefined}
      aria-label={toys[toy]}
      title={toys[toy] + " • Kéo rồi thả, hoặc dùng ← →"}
      disabled={panel !== "intro"}
      onPointerDown={(e) => {
        if (!e.isPrimary || e.button !== 0) return
        skip.current = false
        start(e.pointerId, e.clientX, e.clientY)
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerMove={move}
      onPointerUp={(e) => {
        const a = grip.current
        if (a?.id !== e.pointerId) return
        move(e)
        release(a, e.clientY > a.floor + 45 || e.clientY < innerHeight * 0.18)
      }}
      onLostPointerCapture={(e) => {
        if (grip.current?.id === e.pointerId) release(grip.current, true)
      }}
      onPointerCancel={(e) => {
        if (grip.current?.id === e.pointerId) release(grip.current, true)
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
          e.preventDefault()
          toss(e.key === "ArrowLeft" ? -1 : 1)
        }
      }}
      onClick={(e) => {
        if (e.detail && skip.current) return
        if (toy || nudge !== undefined) toss(-1)
        else explore()
      }}
    >
      <Toy id={toy} />
    </button>
  )
}
