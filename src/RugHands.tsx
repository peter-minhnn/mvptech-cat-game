import { useEffect, useImperativeHandle, useRef, useState, type Ref, type PointerEvent } from "react"
import { PieceArt, type Piece } from "./RugArt"
import { useGame } from "./shared"

export type Move = {
  label: string
  item: Piece
  target: Piece
  from: number
  to: number
  y?: number
  cord?: boolean
}
type Grip = { id: number; x: number; y: number; w: number; dx: number; dy: number; moved: boolean }
type Props = {
  move: Move
  trigger: Ref<() => void>
  color: number
  turn: number
  done: () => void
  blocked: boolean
}
const position = (x: number, y: number) => ({ left: x / 2.4 + "%", top: y / 1.44 + "%" })
export default function RugHands({ move: m, trigger, color, turn, done, blocked }: Props) {
  const { g } = useGame(),
    btn = useRef<HTMLButtonElement>(null),
    dest = useRef<HTMLButtonElement>(null)
  const cord = useRef<SVGPathElement>(null),
    grip = useRef<Grip>(null),
    raf = useRef(0)
  const [miss, warn] = useState<number>()
  const y = m.y ?? 115,
    travel = m.to - m.from
  const quiet = () => !g.motion || matchMedia("(prefers-reduced-motion: reduce)").matches
  const rolling = m.item === "yarn" || m.item === "ball"
  function line(x: number, dy: number) {
    const start = m.item === "needle" ? 101 : m.item === "ball" ? 199 : 177
    const end = m.from + x,
      slack = Math.max(3, 24 - Math.abs(end - start) * 0.17)
    return (
      "M" +
      start +
      " " +
      (y - 9) +
      " Q" +
      (start + end) / 2 +
      " " +
      (y + slack + dy * 0.55) +
      " " +
      end +
      " " +
      (y + dy)
    )
  }
  function draw(x: number, dy: number, held: boolean) {
    const el = btn.current
    if (!el) return
    const sprite = el.firstElementChild as HTMLElement
    const tilt = rolling ? x / 15 : held && m.item !== "patch" ? -0.12 : 0
    // Keep the pointer axes independent of the patch's current rotation.
    sprite.style.translate = (x / 36) * 100 + "% " + (dy / 36) * 100 + "%"
    sprite.style.transform = "rotate(" + tilt + "rad) scale(" + (held ? 1.09 : 1) + ")"
    cord.current?.setAttribute("d", line(x, dy))
    dest.current?.toggleAttribute("data-near", held && near(x, dy) && !blocked)
  }
  function near(x: number, dy: number) {
    return Math.hypot(x - travel, dy) < 23
  }
  function finish(ok: boolean, dx: number, dy: number) {
    grip.current = null
    const el = btn.current
    if (!el) return
    delete el.dataset.held
    dest.current?.removeAttribute("data-near")
    const to = ok ? travel : 0
    const stop = () => {
      raf.current = 0
      draw(0, 0, false)
      if (ok) done()
    }
    if (quiet()) return stop()
    const began = performance.now(),
      duration = ok ? (Math.abs(to - dx) > 25 ? 390 : 140) : 205
    function frame(t: number) {
      const k = Math.max(0, Math.min(1, (t - began) / duration)),
        ease = (1 - k) ** 2
      if (k === 1) return stop()
      draw(to + (dx - to) * ease, dy * ease - (rolling ? 0 : Math.sin(k * Math.PI) * 4), false)
      raf.current = requestAnimationFrame(frame)
    }
    raf.current = requestAnimationFrame(frame)
  }
  function cancel() {
    const a = grip.current
    if (a) finish(false, a.dx, a.dy)
  }
  useEffect(() => {
    function stop() {
      cancelAnimationFrame(raf.current)
      raf.current = 0
      grip.current = null
      if (btn.current) delete btn.current.dataset.held
      draw(0, 0, false)
    }
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (grip.current || raf.current)) {
        e.preventDefault()
        if (grip.current) cancel()
        else stop()
      }
    }
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    media.addEventListener("change", stop)
    window.addEventListener("keydown", esc)
    window.addEventListener("blur", stop)
    window.addEventListener("resize", stop)
    document.addEventListener("visibilitychange", stop)
    return () => {
      stop()
      media.removeEventListener("change", stop)
      window.removeEventListener("keydown", esc)
      window.removeEventListener("blur", stop)
      window.removeEventListener("resize", stop)
      document.removeEventListener("visibilitychange", stop)
    }
  }, [m.from, m.to, g.motion, turn])
  function tap() {
    if (grip.current || raf.current) return
    warn(blocked ? turn : undefined)
    finish(!blocked, 0, 0)
  }
  useImperativeHandle(trigger, () => tap)
  function grab(e: PointerEvent<HTMLButtonElement>) {
    if (!e.isPrimary || e.button !== 0 || grip.current || raf.current) return
    e.preventDefault()
    const b = e.currentTarget
    b.setPointerCapture(e.pointerId)
    grip.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      w: b.parentElement!.getBoundingClientRect().width,
      dx: 0,
      dy: 0,
      moved: false,
    }
    b.dataset.held = ""
    warn(undefined)
    draw(0, 0, true)
  }
  function follow(e: PointerEvent) {
    const a = grip.current
    if (a?.id !== e.pointerId) return
    const dx = e.clientX - a.x,
      dy = e.clientY - a.y
    if (Math.hypot(dx, dy) > 6) a.moved = true
    a.dx = (240 * dx) / a.w
    a.dy = (240 * dy) / a.w
    draw(a.dx, a.dy, true)
  }
  function release(e: PointerEvent) {
    const a = grip.current
    if (a?.id !== e.pointerId) return
    follow(e)
    const ok = !blocked && (!a.moved || near(a.dx, a.dy))
    warn(ok ? undefined : turn)
    finish(ok, a.dx, a.dy)
  }
  return (
    <>
      {m.cord && (
        <svg className="sewing-cord" aria-hidden viewBox="0 0 240 144">
          <path ref={cord} d={line(0, 0)} stroke="#166187" strokeWidth="2.4" fill="none" />
        </svg>
      )}
      <button
        ref={dest}
        className="rug-dest"
        style={position(m.to, y)}
        aria-label={"Đích • " + m.label}
        onClick={tap}
      >
        {m.target !== "patch" && <PieceArt id={m.target} color={color} />}
      </button>
      <button
        ref={btn}
        className="rug-grab"
        style={position(m.from, y)}
        aria-label={"Kéo • " + m.label}
        onPointerDown={grab}
        onPointerMove={follow}
        onPointerUp={release}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
        onClick={(e) => {
          if (!e.detail) tap()
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <PieceArt id={m.item} color={color} turn={turn} />
      </button>
      {miss === turn && (
        <small role="status" className="rug-miss">
          {blocked ? "Xoay mái nhà lên trên nhé!" : "Gần rồi, thử lại nhé!"}
        </small>
      )}
    </>
  )
}
