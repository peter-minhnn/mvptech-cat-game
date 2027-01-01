import {
  useEffect,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  useImperativeHandle,
  type Ref,
  type PointerEvent,
  type ReactNode,
} from "react"
import { CatImage, RoomPainter, useGame } from "./shared"
import type { Coat } from "./coats"
import type { Look, RoomId } from "./houseState"
import { modelSprite, type Pose, type Gesture } from "./pixels"
import { prop, backdrop, type View } from "./houseArt"
import { season, type Beat, type Item } from "./house"

const modeledItems = new Set<Item>([
  "box",
  "ball",
  "plant",
  "rope",
  "pillow",
  "basket",
  "brush",
  "bird",
  "seeds",
  "soap",
  "fish",
  "chicken",
  "pot",
  "bowl",
  "jug",
  "towel",
  "shower",
  "dryer",
])

export function Sprite({ item, extra = "" }: { item: Item; extra?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const modeled = !!modelSprite && modeledItems.has(item)
  const size = modeled ? 112 : 36
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.clearRect(0, 0, size, size)
    const image = modeled && modelSprite?.(item)
    if (image) ctx.drawImage(image, 0, 0)
    else {
      ctx.save()
      ctx.scale(size / 36, size / 36)
      prop(ctx, item)
      ctx.restore()
    }
  }, [item, modeled, size])
  return <canvas width={size} height={size} ref={ref} className={"house-object " + extra} aria-hidden />
}
export type Actor = {
  stage?: number
  coat: Coat
  look?: Look | "muc"
  pose: Pose
  reaction?: { gesture: Gesture }
}
type Touch = PointerEvent<HTMLElement>
type Grip = {
  id: number
  x: number
  y: number
  move: boolean
  moved?: boolean
  dx: number
  dy: number
  size: number
  tx: number
  ty: number
  over: boolean
  paper?: HTMLElement | null
}
type Props = {
  trigger: Ref<() => void>
  view: View
  nextRoom?: RoomId
  hero: Actor
  other?: Actor
  move?: Beat
  swipe?: (by: number) => void
  onDrop: () => void
  children?: ReactNode
  dark?: boolean
  animation?: string
}

// One pointer owns the scene. Keep layout reads at pickup, all subsequent motion uses transforms.
export default function HouseStage({
  trigger,
  view,
  nextRoom,
  hero,
  other,
  move,
  swipe,
  onDrop,
  children,
  dark,
  animation,
}: Props) {
  const { g } = useGame(),
    s = season(g)
  const bg = useRef<HTMLCanvasElement>(null),
    scene = useRef<HTMLDivElement>(null)
  const tool = useRef<HTMLButtonElement>(null),
    dest = useRef<HTMLButtonElement>(null)
  const grip = useRef<Grip | null>(null)
  const [miss, setMiss] = useState(false)
  const flight = useRef<Animation | null>(null)
  const quiet = () => !g.motion || matchMedia("(prefers-reduced-motion: reduce)").matches
  const wall = g.cat?.house?.furnishing?.wall
  const customPost = !!g.cat?.house?.furnishing?.pieces.rope
  const { paintRoom, warmRoom } = useContext(RoomPainter) ?? {}
  useEffect(() => {
    if (nextRoom) return warmRoom?.(nextRoom, s, wall, customPost, "tour")
  }, [warmRoom, nextRoom, s, wall, customPost])
  const density = paintRoom ? 3 : 1
  useLayoutEffect(() => {
    const ctx = bg.current!.getContext("2d")!
    const night = dark || view === "bed"
    if (paintRoom?.(ctx, view, s, night, wall ?? 0, customPost)) return
    ctx.save()
    ctx.scale(density, density)
    backdrop(ctx, view, s, night, wall, customPost)
    ctx.restore()
  }, [view, s, dark, wall, customPost, density, paintRoom])
  function transform(d: Grip, x: number, y: number, held: boolean) {
    const angle = move?.roll ? (x * 360) / (Math.PI * d.size) : held ? -10 : 0
    return (
      "translate3d(" +
      x +
      "px," +
      (y - (held && !move?.roll ? 6 : 0)) +
      "px,0) rotate(" +
      angle +
      "deg) scale(" +
      (held ? 1.1 : 1) +
      ")"
    )
  }
  function finish() {
    const d = grip.current
    if (d?.paper) d.paper.style.transform = ""
    grip.current = null
    if (dest.current) delete dest.current.dataset.over
    if (tool.current) delete tool.current.dataset.held
    if (scene.current) delete scene.current.dataset.swiping
    return d
  }
  function stop() {
    const d = finish()
    flight.current?.cancel()
    if (!d) return
    const el = d.move ? (tool.current?.firstElementChild as HTMLElement | null) : scene.current
    if (el) el.style.transform = ""
  }
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && grip.current) {
        e.preventDefault()
        stop()
      }
    }
    window.addEventListener("keydown", escape)
    window.addEventListener("resize", stop)
    window.addEventListener("blur", stop)
    document.addEventListener("visibilitychange", stop)
    return () => {
      window.removeEventListener("keydown", escape)
      window.removeEventListener("resize", stop)
      window.removeEventListener("blur", stop)
      document.removeEventListener("visibilitychange", stop)
      flight.current?.cancel()
    }
  }, [])
  function busy() {
    if (grip.current) return true
    if (flight.current?.playState !== "running") return false
    if (!miss) return true
    flight.current.cancel()
    return false
  }
  function pickup(e: Touch) {
    if (!e.isPrimary || e.button !== 0 || busy()) return
    const moving = !!tool.current?.contains(e.target as Node)
    if (!moving && (!swipe || dest.current?.contains(e.target as Node))) return
    e.preventDefault()
    const el = moving ? tool.current! : scene.current!
    el.setPointerCapture(e.pointerId)
    const a = el.getBoundingClientRect(),
      b = dest.current?.getBoundingClientRect() ?? a
    const size = moving ? tool.current!.firstElementChild!.getBoundingClientRect().width : a.width
    grip.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      move: moving,
      paper: move?.item === "roll" ? scene.current?.querySelector<HTMLElement>(".paper-strip") : null,
      dx: 0,
      dy: 0,
      size,
      tx: b.left + b.width / 2 - a.left - a.width / 2,
      ty: b.top + b.height / 2 - a.top - a.height / 2,
      over: false,
    }
    setMiss(false)
    if (moving) el.dataset.held = ""
    else el.dataset.swiping = ""
    follow(e)
  }
  function follow(e: Touch) {
    const d = grip.current
    if (!d || d.id !== e.pointerId) return
    const x = e.clientX - d.x,
      y = e.clientY - d.y
    d.dx = x
    d.dy = y
    if (x * x + y * y >= 81) d.moved = true
    if (!d.move) {
      scene.current!.style.transform = "translateX(" + Math.max(-d.size, Math.min(d.size, x)) + "px)"
      return
    }
    const img = tool.current!.firstElementChild as HTMLElement
    img.style.transform = transform(d, x, y, true)
    if (d.paper && d.tx)
      d.paper.style.transform = "scaleX(" + Math.min(1, Math.max(0, 1 - x / d.tx)) + ")"
    const over = Math.hypot(x - d.tx, y - d.ty) < Math.max(29, d.size * 0.82)
    if (d.over !== over) {
      d.over = over
      dest.current!.toggleAttribute("data-over", over)
    }
  }
  function put(d: Grip, ok: boolean) {
    const el = tool.current?.firstElementChild as HTMLElement
    if (!el) return
    const start = el.style.transform || transform(d, 0, 0, false)
    el.style.transform = ""
    setMiss(!ok)
    if (quiet()) {
      if (ok) onDrop()
      return
    }
    const end = transform(d, ok ? d.tx : 0, ok ? d.ty : 0, false)
    const timing = {
      duration: ok ? (d.over ? 135 : move?.roll ? 450 : 290) : 230,
      easing: "cubic-bezier(.18,.78,.28,1)",
    }
    const anim = el.animate({ transform: [start, end] }, timing)
    if (move?.item === "roll" && d.tx) {
      const paper = scene.current?.querySelector<HTMLElement>(".paper-strip")
      const left = Math.min(1, Math.max(0, 1 - d.dx / d.tx))
      const strip = paper?.animate(
        { transform: ["scaleX(" + left + ")", ok ? "scaleX(0)" : "scaleX(1)"] },
        timing,
      )
      anim.oncancel = () => strip?.cancel()
    }
    flight.current = anim
    anim.onfinish = () => {
      if (ok) onDrop()
    }
  }
  function release(e: Touch, cancel = false) {
    if (grip.current?.id !== e.pointerId) return
    if (!cancel) follow(e)
    const d = finish()!
    if (d.move) put(d, !cancel && (d.over || (!d.moved && Math.hypot(d.dx, d.dy) < 9)))
    else {
      scene.current!.style.transform = ""
      if (!cancel && Math.abs(d.dx) > Math.max(35, d.size * 0.16) && Math.abs(d.dx) > Math.abs(d.dy))
        swipe?.(d.dx < 0 ? 1 : -1)
    }
  }
  function tap() {
    if (!tool.current || !dest.current || busy()) return
    const a = tool.current.getBoundingClientRect(),
      b = dest.current.getBoundingClientRect()
    put(
      {
        id: 0,
        x: 0,
        y: 0,
        dx: 0,
        dy: 0,
        move: true,
        over: false,
        size: tool.current.firstElementChild!.getBoundingClientRect().width,
        tx: b.x + b.width / 2 - a.x - a.width / 2,
        ty: b.y + b.height / 2 - a.y - a.height / 2,
      },
      true,
    )
  }
  useImperativeHandle(trigger, () => tap)
  const petTarget = move?.target === "cat" || move?.target === "friend"
  const night = dark || view === "bed"
  return (
    <div className="room-frame" data-night={night || undefined}>
      <div
        className={"house-scene " + (other ? "duo " : "") + (animation ?? "")}
        ref={scene}
        onPointerDown={pickup}
        onPointerMove={follow}
        onPointerUp={(e) => release(e)}
        onPointerCancel={(e) => release(e, true)}
        onLostPointerCapture={(e) => release(e, true)}
        onContextMenu={(e) => e.preventDefault()}
      >
        <canvas className="house-bg" ref={bg} aria-hidden width={240 * density} height={144 * density} />
        {children}
        <CatImage
          className="actor main-cat"
          own
          maturity={hero.stage}
          animated
          pose={hero.pose}
          reaction={hero.reaction}
          coat={hero.coat}
          accessory={hero.look}
        />
        {other && (
          <CatImage
            className="actor side-cat"
            animated
            pose={other.pose}
            reaction={other.reaction}
            coat={other.coat}
            accessory={other.look}
          />
        )}
        {move && (
          <>
            <button
              ref={dest}
              className={"place-here " + (move.target === "box" ? "toy-box" : move.target)}
              aria-label={"Đích • " + move.label}
              onClick={tap}
            >
              {petTarget ? <span aria-hidden /> : <Sprite item={move.target as Item} />}
            </button>
            <button
              ref={tool}
              className={"hold-this " + (move.item === "box" ? "toy-box" : move.item)}
              aria-label={"Kéo • " + move.label}
              onClick={(e) => {
                if (!e.detail) tap()
              }}
            >
              <Sprite item={move.item} />
            </button>
          </>
        )}
      </div>
      {miss && (
        <small className="try-drop" role="status">
          Chưa tới rồi!
        </small>
      )}
    </div>
  )
}
