import { useEffect, useRef, type RefObject } from "react"
import { age, canExplore, log } from "../game"
import { learn } from "../houseState"
import { useGame } from "../shared"
import { kickYarn, Roll } from "./roll"

type Props = {
  parked: RefObject<number | undefined>
  busy: (active: boolean) => void
  explore: () => void
  nudge: boolean
}

export default function FloorYarn({ parked, busy, explore, nudge }: Props) {
  const { g, panel, update, meow } = useGame()
  const button = useRef<HTMLButtonElement>(null)
  const pass = useRef<(() => void) | undefined>(undefined)
  useEffect(() => {
    if (!nudge) return
    // Wait for the paw to lower, then let the same ball roll into reach.
    const timer = window.setTimeout(() => pass.current?.(), 400)
    return () => clearTimeout(timer)
  }, [nudge])
  const latest = useRef({ update, meow, busy, explore })
  useEffect(() => {
    latest.current = { update, meow, busy, explore }
  })
  useEffect(() => {
    const el = button.current!
    const sprite = el.firstElementChild as HTMLElement
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const quiet = () => !g.motion || reduced.matches
    const ball = new Roll()
    let restoring: Animation | undefined
    let origin = 0,
      floor = 0,
      rest = 0,
      prev = 0,
      frame = 0
    let grip = -1,
      dx = 0,
      dy = 0,
      dragged = false,
      suppress = false
    function paint() {
      el.style.transform = `translate3d(${ball.x - origin}px,${-ball.height}px,0)`
      sprite.style.transform = `rotate(${ball.angle}rad)`
    }
    function stop() {
      restoring?.cancel()
      restoring = undefined
      cancelAnimationFrame(frame)
      frame = 0
      if (dragged) latest.current.busy(false)
      grip = -1
      dragged = false
      delete el.dataset.air
      ball.vx = ball.vy = 0
    }
    function land() {
      rest = ball.x
      parked.current = rest / ball.width
      stop()
    }
    function measure() {
      stop()
      el.style.transform = ""
      const b = el.getBoundingClientRect()
      origin = b.left + b.width / 2
      floor = b.bottom - b.height * 0.41
      ball.radius = b.width * 0.41
      ball.width = innerWidth
      ball.ceiling = Math.max(1, floor - ball.radius)
      const dish = el.parentElement?.querySelector(".dish-hit, .tray-hit")?.getBoundingClientRect()
      if (dish) ball.reserve(dish.left, dish.right, b.width / 2 + 2)
      ball.move(parked.current === undefined ? origin : parked.current * innerWidth, 0)
      ball.move(ball.clearSpot(), 0)
      ball.angle = (ball.x - origin) / ball.radius
      rest = ball.x
      paint()
    }
    function tick(now: number) {
      const moving = ball.step(Math.max(0, now - prev) / 1000)
      prev = now
      paint()
      if (moving) frame = requestAnimationFrame(tick)
      else land()
    }
    function launch() {
      if (quiet()) {
        ball.move(ball.clearSpot(), 0)
        paint()
        land()
        return
      }
      el.dataset.air = "flying"
      prev = performance.now()
      frame = requestAnimationFrame(tick)
    }
    function reward() {
      latest.current.update((state) => {
        const c = state.cat
        if (!c || !canExplore(c)) return
        const h = (c.house ??= {})
        h.toys = [...(h.toys ?? []).slice(-5), 0]
        if (h.playedOn !== age(state)) {
          h.playedOn = age(state)
          learn(c, "ball")
          log(state, "Trên thảm • " + c.name + " dõi theo cuộn len lăn trên sàn.")
        }
      })
      latest.current.meow("happy")
    }
    const atRest = () =>
      grip === -1 && !frame && !restoring && !quiet() && !document.hidden && !el.disabled
    pass.current = () => {
      if (atRest() && ball.pass(origin)) launch()
    }
    function kick(side: number, speed: number) {
      if (!atRest()) return
      ball.kick(side, speed)
      launch()
    }
    function down(e: PointerEvent) {
      if (!e.isPrimary || e.button || el.disabled || grip !== -1) return
      const current = restoring && el.getBoundingClientRect()
      stop()
      if (current) {
        ball.move(current.left + current.width / 2, floor - current.bottom + ball.radius)
        paint()
      }
      suppress = false
      grip = e.pointerId
      el.setPointerCapture(grip)
      rest = ball.x
      dx = e.clientX - ball.x
      dy = e.clientY + ball.height
      prev = e.timeStamp
    }
    function move(e: PointerEvent) {
      if (e.pointerId !== grip) return
      const x = e.clientX - dx,
        h = dy - e.clientY
      if (!dragged && Math.hypot(x - ball.x, h - ball.height) < 5) return
      if (!dragged) {
        latest.current.busy(true)
        dragged = suppress = true
        el.dataset.air = "held"
      }
      ball.drag(x, h, (e.timeStamp - prev) / 1000)
      prev = e.timeStamp
      paint()
    }
    function up(e: PointerEvent) {
      if (grip !== e.pointerId) return
      if (Math.abs(e.clientX - dx - ball.x) > 1 || Math.abs(dy - e.clientY - ball.height) > 1) move(e)
      // Pointer capture keeps the toy under the finger. Check the room's
      // playable bounds on release, without measuring layout on every move.
      if (dragged) {
        const home = el.closest(".home")
        const top = home?.querySelector(".status-panel")?.getBoundingClientRect().bottom ?? 0
        const bottom = home?.querySelector(".dock")?.getBoundingClientRect().top ?? innerHeight
        if (e.clientY < top || e.clientY > bottom) return cancel()
      }
      grip = -1
      if (!dragged) {
        if (ball.height) launch()
        return
      }
      ball.release(Math.max(0, e.timeStamp - prev) / 1000)
      reward()
      launch()
    }
    function cancel() {
      if (grip < 0) return
      const from = el.style.transform
      stop()
      ball.move(rest, 0)
      paint()
      if (!quiet()) {
        el.dataset.air = "home"
        const path = el.animate([{ transform: from }, { transform: el.style.transform }], {
          duration: 190,
          easing: "ease-out",
        })
        restoring = path
        path.onfinish = () => {
          if (restoring === path) stop()
        }
      }
    }
    function off() {
      if (grip >= 0 || restoring) measure()
      else if (frame) {
        ball.move(ball.clearSpot(), 0)
        paint()
        land()
      }
    }
    function key(e: KeyboardEvent) {
      if (e.key === "Escape") cancel()
      if (e.target !== el || grip !== -1 || e.repeat || !["ArrowLeft", "ArrowRight"].includes(e.key))
        return
      e.preventDefault()
      stop()
      const side = e.key === "ArrowLeft" ? -1 : 1
      ball.kick(side, 350)
      if (quiet()) ball.move(ball.x + side * 3 * ball.radius, 0)
      reward()
      launch()
    }
    function tap(e: MouseEvent) {
      if (!e.detail || !suppress) latest.current.explore()
    }
    measure()
    kickYarn.set(el, kick)
    el.addEventListener("pointerdown", down)
    el.addEventListener("pointermove", move)
    el.addEventListener("pointerup", up)
    el.addEventListener("lostpointercapture", cancel)
    el.addEventListener("pointercancel", cancel)
    el.addEventListener("click", tap)
    window.addEventListener("keydown", key)
    window.addEventListener("resize", measure)
    window.addEventListener("blur", off)
    window.addEventListener("pagehide", off)
    document.addEventListener("visibilitychange", off)
    reduced.addEventListener("change", off)
    return () => {
      off()
      pass.current = undefined
      kickYarn.delete(el)
      el.removeEventListener("pointerdown", down)
      el.removeEventListener("pointermove", move)
      el.removeEventListener("pointerup", up)
      el.removeEventListener("lostpointercapture", cancel)
      el.removeEventListener("pointercancel", cancel)
      el.removeEventListener("click", tap)
      window.removeEventListener("keydown", key)
      window.removeEventListener("resize", measure)
      window.removeEventListener("blur", off)
      window.removeEventListener("pagehide", off)
      document.removeEventListener("visibilitychange", off)
      reduced.removeEventListener("change", off)
    }
  }, [panel, g.motion, parked])
  return (
    <button
      ref={button}
      className="yarn floor-toy"
      aria-label="Bóng len"
      title="Kéo rồi thả hoặc dùng phím ← →"
      data-nudge={nudge || undefined}
      disabled={panel !== "intro"}
    >
      <span />
    </button>
  )
}
