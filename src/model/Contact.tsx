import { useEffect, useRef, type RefObject } from "react"
import { contactSound } from "../audio"
import { favoriteCheek, rubCheek } from "../houseState"
import { useGame } from "../shared"
import { Heart, PawPrint } from "../icons"

type Props = {
  pet: RefObject<HTMLButtonElement | null>
  engage: (kind: "stroke" | "call" | undefined) => void
  busy: boolean
}

export default function Contact({ pet, engage, busy }: Props) {
  const { g, panel, meow, update } = useGame()
  const preferred = useRef(0)
  const act = useRef<(kind: "stroke" | "call") => void>(undefined)
  const active = panel === "intro" && !busy
  const muted = g.mute
  const motion = g.motion
  const voice = useRef(meow)
  useEffect(() => {
    voice.current = meow
    preferred.current = g.cat ? favoriteCheek(g.cat) : 0
  }, [meow, g.cat])
  useEffect(() => {
    const el = pet.current
    if (!el || !active) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const animate = () => motion && !reduce.matches
    let grip: number | undefined,
      startX = 0,
      startY = 0,
      timer = 0,
      reply = 0
    let travel: Animation | undefined
    const reset = () => {
      clearTimeout(timer)
      clearTimeout(reply)
      travel?.cancel()
      travel = undefined
      grip = undefined
      delete el.dataset.caress
      delete el.dataset.called
      delete el.dataset.returning
      engage(undefined)
    }
    // Snapshot the current transform before the roaming state is interrupted.
    // The DOM hit target and the WebGL rig follow the same return path.
    function settle(call: boolean) {
      if (!el) return
      const from = getComputedStyle(el).transform
      travel?.cancel()
      travel = undefined

      if (animate() && from !== "none" && from !== "matrix(1, 0, 0, 1, 0, 0)") {
        const path = el.animate(
          [{ transform: from }, { transform: call ? "translate(0,0) scale(1)" : from }],
          {
            duration: call ? 1350 : 1,
            fill: "both",
            easing: "cubic-bezier(.33,0,.45,1)",
          },
        )
        travel = path
        if (call) {
          el.dataset.returning = ""
          path.onfinish = () => {
            if (travel !== path) return
            delete el.dataset.returning
            path.cancel()
            travel = undefined
          }
        }
      }
    }
    const release = () => {
      if (el.hasAttribute("data-returning")) {
        grip = undefined
        clearTimeout(reply)
        return
      }
      clearTimeout(timer)
      grip = undefined
      if (travel) {
        delete el.dataset.caress
        settle(true)
        timer = window.setTimeout(reset, 1450)
      } else reset()
    }
    const finish = (long = false) => {
      clearTimeout(timer)
      timer = window.setTimeout(release, long ? 2350 : 1150)
    }
    const begin = (kind: "stroke" | "call") => {
      clearTimeout(timer)
      clearTimeout(reply)
      delete el.dataset.caress
      delete el.dataset.called
      delete el.dataset.returning
      settle(kind === "call")
      engage(kind)
      if (kind === "call") {
        el.dataset.called = ""
        if (!muted) void contactSound("clap")
        reply = window.setTimeout(() => voice.current("happy"), 540)
      } else {
        el.dataset.caress = "0"
        if (!muted) void contactSound("purr")
      }
    }
    act.current = (kind) => {
      if (grip !== undefined) return
      begin(kind)
      if (kind === "stroke" && preferred.current)
        el.dataset.caress = String(preferred.current * 0.85)
      finish(kind === "call")
    }
    const down = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return
      delete el.dataset.stroked
      grip = e.pointerId
      startX = e.clientX
      startY = e.clientY
      el.setPointerCapture(grip)
    }
    const move = (e: PointerEvent) => {
      if (e.pointerId !== grip) return
      if (!el.dataset.stroked) {
        if (Math.hypot(e.clientX - startX, e.clientY - startY) < 8) return
        el.dataset.stroked = "1"
        begin("stroke")
      }
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      el.dataset.caress = String(Math.max(-1, Math.min(1, (x - 0.44) * 3)))
    }
    const end = (e: PointerEvent) => {
      if (grip !== e.pointerId) return
      grip = undefined
      if (el.dataset.stroked) {
        const x = Number(el.dataset.caress)
        if (e.type === "pointerup" && Math.abs(x) > 0.24)
          update((s) => {
            if (s.cat) rubCheek(s.cat, Math.sign(x))
          })
        finish()
      }
    }
    const cancel = () => {
      reset()
      delete el.dataset.stroked
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") release()
    }
    el.addEventListener("pointerdown", down)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", end)
    el.addEventListener("pointercancel", release)
    window.addEventListener("keydown", escape)
    el.addEventListener("lostpointercapture", end)
    document.addEventListener("visibilitychange", cancel)
    window.addEventListener("resize", cancel)
    reduce.addEventListener("change", cancel)
    return () => {
      act.current = undefined
      cancel()
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", end)
      el.removeEventListener("pointercancel", release)
      window.removeEventListener("keydown", escape)
      el.removeEventListener("lostpointercapture", end)
      document.removeEventListener("visibilitychange", cancel)
      window.removeEventListener("resize", cancel)
      reduce.removeEventListener("change", cancel)
    }
  }, [active, pet, motion, muted, engage, update])
  return (
    <>
      <button
        className="box pet-contact"
        disabled={!active}
        aria-label="Vuốt lông"
        onClick={() => act.current?.("stroke")}
      >
        <Heart />
        Vuốt lông
      </button>
      <button
        className="box pet-contact"
        disabled={!active}
        aria-label="Vỗ tay gọi bé"
        onClick={() => act.current?.("call")}
      >
        <PawPrint />
        Vỗ tay
      </button>
    </>
  )
}
