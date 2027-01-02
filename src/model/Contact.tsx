import { useEffect, useRef, type RefObject } from "react"
import { contactSound } from "../audio"
import { favoriteCheek, type PetZone } from "../houseState"
import { finishStroke, nextStroke, zoneAt, type ContactAction, type ContactKind } from "../cuddles"
import { useGame } from "../shared"
import { Heart, PawPrint } from "../icons"

type Props = {
  pet: RefObject<HTMLButtonElement | null>
  act: RefObject<ContactAction | undefined>
  engage: (kind: ContactKind | undefined) => void
  busy: boolean
}

export default function Contact({ pet, act, engage, busy }: Props) {
  const { g, panel, meow, update } = useGame()
  const current = useRef(g)
  const active = panel === "intro" && !busy
  const muted = g.mute
  const motion = g.motion
  const voice = useRef(meow)
  useEffect(() => {
    voice.current = meow
    current.current = g
  }, [meow, g])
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
    let bounds: DOMRect | undefined
    let zone: PetZone | undefined
    const clearTouch = () => {
      zone = undefined
      delete el.dataset.caress
      delete el.dataset.rub
    }
    const reset = () => {
      clearTimeout(timer)
      clearTimeout(reply)
      travel?.cancel()
      travel = undefined
      grip = undefined
      bounds = undefined
      clearTouch()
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
        clearTouch()
        settle(true)
        timer = window.setTimeout(reset, 1450)
      } else reset()
    }
    const finish = (ms = 1150) => {
      clearTimeout(timer)
      timer = window.setTimeout(release, ms)
    }
    const touch = (next: PetZone, x: number) => {
      if (next !== zone) {
        zone = next
        el.dataset.rub = next
        engage(next)
      }
      el.dataset.caress = String(x)
    }
    const complete = (side = 0) => {
      if (!zone) return
      const spot = zone
      let knead = false
      update((s) => {
        knead = finishStroke(s, spot, side)
      })
      if (knead) {
        el.dataset.rub = "knead"
        el.dataset.caress = "0"
        engage("knead")
        if (!muted) void contactSound("purr", true)
      }
      finish(knead ? 3100 : 1150)
    }
    const begin = (call: boolean) => {
      clearTimeout(timer)
      clearTimeout(reply)
      clearTouch()
      delete el.dataset.called
      delete el.dataset.returning
      settle(call)
      if (call) {
        engage("call")
        el.dataset.called = ""
        if (!muted) void contactSound("clap")
        reply = window.setTimeout(() => voice.current("happy"), 540)
      } else if (!muted) void contactSound("purr")
    }
    act.current = (kind) => {
      if (grip !== undefined) return
      begin(kind === "call")
      if (kind === "call") return finish(2350)
      const next = kind === "stroke" ? nextStroke(current.current) : kind
      const cat = current.current.cat
      const side = cat ? favoriteCheek(cat) : 0
      touch(next, next === "chin" ? 0 : side * 0.85)
      complete()
    }
    const down = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0 || grip !== undefined) return
      delete el.dataset.stroked
      grip = e.pointerId
      startX = e.clientX
      startY = e.clientY
      el.setPointerCapture(grip)
    }
    const sample = (e: PointerEvent) => {
      if (!bounds?.width || !bounds.height) return
      const x = (e.clientX - bounds.left) / bounds.width
      const next = zoneAt(x, (e.clientY - bounds.top) / bounds.height, zone)
      if (next) {
        const amount = Math.max(-1, Math.min(1, (x - 0.44) * 3))
        touch(next, next === "chin" ? amount * 0.32 : amount)
        return Math.abs(amount) > 0.24 ? Math.sign(amount) : 0
      }
    }
    const move = (e: PointerEvent) => {
      if (e.pointerId !== grip) return
      if (!el.dataset.stroked) {
        if (Math.hypot(e.clientX - startX, e.clientY - startY) < 8) return
        el.dataset.stroked = "1"
        // The pose freezes here. Use this one measurement for the entire gesture.
        bounds = el.getBoundingClientRect()
        begin(false)
        if (sample(e) === undefined) touch("cheek", 0)
        return
      }
      sample(e)
    }
    const end = (e: PointerEvent) => {
      if (grip !== e.pointerId) return
      grip = undefined
      if (el.dataset.stroked) {
        const side = e.type === "pointerup" ? sample(e) : undefined
        if (side === undefined) release()
        else complete(side)
      }
      bounds = undefined
    }
    // Pointer capture can deliver a click after rotation. Keep it suppressed until the next down.
    const cancel = () => {
      if (grip !== undefined) el.dataset.stroked = "1"
      reset()
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") release()
    }
    el.addEventListener("pointerdown", down)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", end)
    el.addEventListener("pointercancel", end)
    window.addEventListener("keydown", escape)
    el.addEventListener("lostpointercapture", end)
    document.addEventListener("visibilitychange", cancel)
    window.addEventListener("resize", cancel)
    reduce.addEventListener("change", cancel)
    return () => {
      act.current = undefined
      reset()
      delete el.dataset.stroked
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", end)
      el.removeEventListener("pointercancel", end)
      window.removeEventListener("keydown", escape)
      el.removeEventListener("lostpointercapture", end)
      document.removeEventListener("visibilitychange", cancel)
      window.removeEventListener("resize", cancel)
      reduce.removeEventListener("change", cancel)
    }
  }, [active, pet, act, motion, muted, engage, update])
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
