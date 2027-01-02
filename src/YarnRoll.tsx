import { useLayoutEffect, useRef, type PointerEvent, type ReactNode } from "react"
import { watchGrip } from "./grip"
import type { Coat } from "./coats"
import { paintBall } from "./woolArt"
import { target } from "./picture"
import { moments, steps } from "./room"
import { useGame } from "./shared"

// Each sprite is 25 pixels across on the 192 × 100 rug. Use its own box as
// the unit so rotating the phone never needs a layout read or a new path.
const at = (i: number) => target("ball", Math.min(i, steps - 1))
const position = ([x, y]: number[]) => `translate3d(${x * 4 - 50}%,${y * 4 - 50}%,0)`
const spin = ([x]: number[]) => `rotate(${(x - at(steps)[0]) / 12}rad)`

type Press = PointerEvent<HTMLButtonElement>
type Grip = {
  id: number
  x: number
  y: number
  unit: number
  progress: number
  point: number[]
  ready: boolean
  moved: boolean
  events: AbortController
}

type Props = {
  children: ReactNode
  coat: Coat
  step: number
  advance: () => void
  rolling: boolean
  setRolling: (rolling: boolean) => void
}

export function YarnRoll({ coat, step, advance, rolling, setRolling, children }: Props) {
  const { g } = useGame()
  const density = 5
  const ball = useRef<HTMLDivElement>(null)
  const yarn = useRef<HTMLCanvasElement>(null)
  const grip = useRef<Grip | null>(null)
  const suppressClick = useRef(false)
  const released = useRef(0)
  const returning = useRef<Animation[]>([])
  const done = step === steps

  const from = at(step)
  const to = at(step === 1 ? 2 : 1)
  const motion = () => g.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches
  const distance = to[0] - from[0]

  function pass(progress = 0) {
    if (rolling || grip.current) return
    released.current = progress
    if (motion() && ball.current?.animate) setRolling(true)
    // Save on release, including when the tab closes mid-roll.
    advance()
  }

  function press(e: Press) {
    if (rolling || grip.current || !e.isPrimary || e.button !== 0) return
    returning.current.forEach((a) => a.cancel())
    e.currentTarget.setPointerCapture(e.pointerId)
    suppressClick.current = false
    grip.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      unit: ball.current!.getBoundingClientRect().width / 25,
      progress: 0,
      point: [...from],
      ready: false,
      moved: false,
      events: watchGrip(() => release()),
    }
  }

  function drag(e: Press) {
    const d = grip.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.hypot(dx, e.clientY - d.y) < 5) return
    d.moved = true
    // The rug is horizontal. Roll about the contact point, never teleport
    // the centre to the finger or let a fast swipe cross the cat.
    d.progress = Math.min(1, Math.max(-6 / Math.abs(distance), dx / d.unit / distance))
    d.point[0] = from[0] + distance * d.progress
    d.point[1] = from[1] + (to[1] - from[1]) * d.progress
    d.ready = d.progress >= 0.38 && Math.abs(e.clientY - d.y) < 28 * d.unit
    const el = ball.current!
    el.style.transform = position(d.point)
    yarn.current!.style.transform = spin(d.point)
    const state = d.ready ? "ready" : "drag"
    if (el.dataset.held !== state) el.dataset.held = state
  }

  function release(e?: Press) {
    const d = grip.current
    if (!d || (e && d.id !== e.pointerId)) return
    const up = e?.type === "pointerup"
    if (up) drag(e)
    d.events.abort()
    grip.current = null
    suppressClick.current = !up || d.moved
    if (!d.moved) return
    const el = ball.current!, sprite = yarn.current!
    delete el.dataset.held
    el.style.transform = position(from)
    sprite.style.transform = spin(from)
    if (up && d.ready) {
      pass(d.progress)
    } else if (d.progress && motion() && !document.hidden) {
      const point = d.point
      const timing = { duration: 210, easing: "ease-out" }
      returning.current = [
        el.animate({ transform: [position(point), position(from)] }, timing),
        sprite.animate({ transform: [spin(point), spin(from)] }, timing),
      ]
    }
  }

  useLayoutEffect(() => {
    return () => {
      grip.current?.events.abort()
      returning.current.forEach((a) => a.cancel())
    }
  }, [])

  useLayoutEffect(() => {
    paintBall(yarn.current!, density, g.cat?.wool === "coat" ? coat : undefined)
  }, [density, coat, g.cat?.wool])

  useLayoutEffect(() => {
    if (!rolling) return
    // The final pass comes back to the same spot as the saved illustration.
    const start = at(step - 1)
    const end = at(done ? 1 : step)
    const progress = released.current
    const hand = start.map((v, i) => v + (end[i] - v) * progress)
    const path = done ? [hand, end, at(2)] : [hand, end]
    const remaining = Math.max(65, (step === 1 ? 490 : done ? 345 : 360) * (1 - progress))
    const time = remaining + (done ? 345 : 0)
    const frames = (transform: typeof spin) =>
      path.map((p, i) => ({
        offset: i === 1 ? remaining / time : i ? 1 : 0,
        transform: transform(p),
        easing: "cubic-bezier(.2,.43,.55,1)",
      }))
    const travel = ball.current!.animate(frames(position), time)
    const turn = yarn.current!.animate(frames(spin), time)
    const rest = () => setRolling(false)
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    travel.onfinish = travel.oncancel = rest
    document.addEventListener("visibilitychange", rest)
    reduced.addEventListener("change", rest)
    return () => {
      document.removeEventListener("visibilitychange", rest)
      reduced.removeEventListener("change", rest)
      travel.onfinish = travel.oncancel = null
      travel.cancel()
      turn.cancel()
    }
  }, [rolling, step, done, setRolling])

  return (
    <>
      {children}
      <div ref={ball} className="yarn-roll" style={{ transform: position(at(step)) }}>
        <canvas
          ref={yarn}
          width={25 * density}
          height={25 * density}
          style={{ transform: spin(at(step)) }}
          aria-hidden
        />
        {!done && (
          <button
            className="find-clue"
            aria-label={moments.ball.action + " " + (step + 1) + "/" + steps}
            onKeyDown={(e) => {
              if (e.key !== (step === 1 ? "ArrowLeft" : "ArrowRight")) return
              e.preventDefault()
              if (!e.repeat) pass()
            }}
            aria-disabled={rolling}
            onPointerDown={press}
            onPointerMove={drag}
            onPointerUp={release}
            onPointerCancel={release}
            onLostPointerCapture={release}
            onClick={(e) => {
              if (!e.detail || !suppressClick.current) pass()
            }}
          />
        )}
      </div>
    </>
  )
}
