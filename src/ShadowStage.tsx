import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useImperativeHandle,
  useRef,
  useState,
  type KeyboardEvent,
  type PointerEvent,
  type Ref,
} from "react"
import { coatOf } from "./coats"
import type { Point } from "./houseState"
import { Actions, CatImage, Sheet, useGame, useSets } from "./shared"
import { Camera } from "./icons"
import { actAt, aligned, perform, type Action, type Act } from "./theatre"
import { puppet, stageArt } from "./theatreArt"
import "./house.css"
import "./theatre.css"

const NightLight = lazy(() => import("./NightLight"))

function position([x, y]: Point) {
  // A rod is 48 units wide and as tall as the stage. Its origin is the puppet's centre.
  return "translate3d(" + (x / 48) * 100 + "%," + (y / 144) * 100 + "%,0)"
}
const size = (y: number) => 1.38 - y / 140
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))
type Hold = { id: number; box: DOMRect; start: Point; origin: Point; pickup: Point; moved: boolean }
function Projection({
  act,
  lit,
  ending,
  light,
  assist,
}: {
  act: Act
  lit: boolean
  ending?: 0 | 1
  light: (p: Point) => void
  assist: Ref<() => void>
}) {
  const { g } = useGame()
  const bg = useRef<HTMLCanvasElement>(null),
    mark = useRef<HTMLCanvasElement>(null),
    shape = useRef<HTMLCanvasElement>(null)
  const rod = useRef<HTMLSpanElement>(null),
    stage = useRef<HTMLButtonElement>(null)
  const hold = useRef<Hold>(null)
  const focus = useRef({ look: 1, walkingUntil: 0 })
  const friend = useRef({ look: -1, walkingUntil: 0 })
  const point = useRef(lit ? act.goal : act.start)
  const [instruction, hint] = useState("")
  const guest = act.puppet === "kitten"
  const sets = useSets()
  const scale = sets ? 3 : 1

  useLayoutEffect(() => {
    const ctx = bg.current!.getContext("2d")!
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    const draw = sets?.theatre ?? stageArt
    draw(ctx, act.puppet, lit, ending)
    if (mark.current) puppet(mark.current.getContext("2d")!, act.puppet, "guide")
    puppet(shape.current!.getContext("2d")!, act.puppet, lit ? "lit" : "shadow")
  }, [act.puppet, lit, ending, scale, sets])

  function move(v: Point) {
    const p: Point = [clamp(v[0], 54, 186), clamp(v[1], 36, 85)]
    point.current = p
    rod.current!.style.transform = position(p)
    shape.current!.style.scale = String(size(p[1]))
    focus.current.look = Math.round((p[0] - 35) / 50)
    friend.current.look = Math.round((p[0] - 205) / 50)
    stage.current!.toggleAttribute("data-fit", aligned(p, act.goal))
  }
  function cancel() {
    if (!hold.current) return
    const old = hold.current.origin
    hold.current = null
    stage.current!.removeAttribute("data-held")
    move(old)
    hint("")
  }
  useEffect(() => {
    if (lit) return
    function escape(e: globalThis.KeyboardEvent) {
      if (e.key === "Escape" && hold.current) {
        e.preventDefault()
        cancel()
      }
    }
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    media.addEventListener("change", cancel)
    window.addEventListener("keydown", escape)
    window.addEventListener("resize", cancel)
    window.addEventListener("blur", cancel)
    document.addEventListener("visibilitychange", cancel)
    return () => {
      media.removeEventListener("change", cancel)
      window.removeEventListener("keydown", escape)
      window.removeEventListener("resize", cancel)
      window.removeEventListener("blur", cancel)
      document.removeEventListener("visibilitychange", cancel)
    }
  }, [lit])
  function interrupt(e: PointerEvent) {
    if (hold.current?.id === e.pointerId) cancel()
  }
  function grab(e: PointerEvent<HTMLButtonElement>) {
    if (lit || hold.current || !e.isPrimary || e.button !== 0) return
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    // A second grab can interrupt the return animation. Sample the visible
    // position once, but keep the last stable position for cancellation.
    const box = el.getBoundingClientRect()
    const visible = rod.current!.getBoundingClientRect()
    const pickup: Point = [
      ((visible.x - box.x) * 240) / box.width,
      ((visible.y - box.y) * 144) / box.height,
    ]
    hold.current = {
      id: e.pointerId,
      box,
      pickup,
      origin: point.current,
      start: [e.clientX, e.clientY],
      moved: false,
    }
    el.dataset.held = ""
    move(pickup)
  }
  function track(e: PointerEvent) {
    const a = hold.current
    if (!a || a.id !== e.pointerId) return
    const dx = e.clientX - a.start[0],
      dy = e.clientY - a.start[1]
    if (!a.moved && Math.hypot(dx, dy) < 4) return
    a.moved = true
    move([a.pickup[0] + (dx * 240) / a.box.width, a.pickup[1] + (dy * 144) / a.box.height])
  }
  function direction(p: Point) {
    const dx = act.goal[0] - p[0],
      dy = act.goal[1] - p[1]
    if (aligned(p, act.goal)) return "Vừa khít rồi! Nhấn Enter để diễn."
    if (Math.abs(dx) > Math.abs(dy))
      return dx > 0 ? "Dịch que sang phải một chút." : "Dịch que sang trái một chút."
    return dy > 0 ? "Hạ que để bóng nhỏ lại." : "Nâng que để bóng to lên."
  }
  function drop(p: Point, origin: Point) {
    const hit = aligned(p, act.goal)
    move(hit ? act.goal : origin)
    if (hit) light(p)
    else hint("Chưa khớp. " + direction(origin))
  }
  useImperativeHandle(assist, () => () => {
    if (hold.current || lit) return
    const [x, y] = point.current
    if (Math.abs(x - act.goal[0]) > 5) {
      move([act.goal[0], y])
      hint("Đã căn ngang. Bấm thêm lần nữa để khớp bóng.")
    } else drop(act.goal, point.current)
  })
  function release(e: PointerEvent) {
    const a = hold.current
    if (!a || a.id !== e.pointerId) return
    track(e)
    hold.current = null
    stage.current!.removeAttribute("data-held")
    const tap: Point = [
      ((e.clientX - a.box.x) * 240) / a.box.width,
      ((e.clientY - a.box.y) * 144) / a.box.height,
    ]
    drop(a.moved ? point.current : aligned(point.current, act.goal) ? point.current : tap, a.origin)
  }
  function key(e: KeyboardEvent) {
    if (hold.current) return
    const delta: Record<string, Point> = {
      ArrowLeft: [-6, 0],
      ArrowRight: [6, 0],
      ArrowUp: [0, -5],
      ArrowDown: [0, 5],
    }
    const d = delta[e.key]
    if (!d) return
    e.preventDefault()
    move([point.current[0] + d[0], point.current[1] + d[1]])
    hint(direction(point.current))
  }
  return (
    <>
      <div className="panorama" data-dir="0">
        <div className="room-frame">
          <div className="house-scene shadow-stage" data-lit={lit || undefined}>
            <canvas className="house-bg" ref={bg} width={240 * scale} height={144 * scale} aria-hidden />
            {!lit && (
              <span className="shadow-mark" style={{ transform: position(act.goal) }}>
                <canvas
                  aria-hidden
                  ref={mark}
                  width={48}
                  height={48}
                  style={{ scale: String(size(act.goal[1])) }}
                />
              </span>
            )}
            <span ref={rod} className="shadow-rod" style={{ transform: position(point.current) }}>
              <canvas
                aria-hidden
                ref={shape}
                width={48}
                height={48}
                style={{ scale: String(size(point.current[1])) }}
              />
            </span>
            <CatImage
              className="shadow-actor"
              own
              animated
              coat={coatOf(g.cat!)}
              accessory={g.cat!.house?.look}
              pose={lit ? (guest ? "happy" : "bat") : "normal"}
              follow={focus}
            />
            {guest && (
              <CatImage
                className="shadow-guest"
                animated
                coat="blue"
                accessory="va"
                maturity={0}
                follow={friend}
                pose={lit ? "batLeft" : "peeking"}
              />
            )}
            {lit && ending !== undefined && (
              <Suspense fallback={null}>
                <NightLight fish={!!ending} star={g.cat!.house?.theatre?.star} />
              </Suspense>
            )}
            {!lit && (
              <button
                className="shadow-grip"
                aria-label={"Căn bóng • " + act.name}
                aria-description="Kéo que, chạm hình nhạt hoặc dùng phím mũi tên rồi nhấn Enter."
                ref={stage}
                onPointerDown={grab}
                onPointerMove={track}
                onPointerUp={release}
                onPointerCancel={interrupt}
                onLostPointerCapture={interrupt}
                onKeyDown={key}
                onClick={(e) => {
                  if (!e.detail && !hold.current) drop(point.current, point.current)
                }}
                onContextMenu={(e) => e.preventDefault()}
              />
            )}
          </div>
        </div>
      </div>
      {!lit && (
        <small className="shadow-hint" role="status">
          {instruction || "Kéo que cho khớp hình nhạt rồi thả. Bạn cũng có thể chạm vào hình."}
        </small>
      )}
    </>
  )
}

export default function Theatre() {
  const { g, back, update, meow, open } = useGame()
  const assist = useRef<() => void>(null)
  const c = g.cat!,
    h = c.house,
    show = h?.theatre,
    cue = show?.cue ?? 0
  const guest = cue >= 7
  const act = actAt(cue, !!h?.va?.photo?.spot)
  const lit = cue === 6 || cue === 8 || (!guest && cue % 2 === 1)
  const ending = cue >= 6 ? show?.lamp : undefined
  const finish = cue === 6 || cue === 8
  function play(action: Action, p?: Point) {
    let ok = false
    update((state) => {
      ok = perform(state, cue, action, p)
    })
    if (ok && action === "light") meow("happy")
  }
  const caption =
    cue === 6
      ? ending
        ? "Cá chép giữ trăng dưới ao. Đêm nay, đèn cá sẽ bơi vào giấc mơ của " + c.name + "."
        : "Thỏ đưa trăng về trời. Một mảnh trăng nhỏ theo " + c.name + " về làm đèn ngủ."
      : lit
        ? act.after
        : act.before
  return (
    <Sheet title="Rạp bóng tí hon">
      <section className="dayhouse shadow-show">
        <Projection
          key={cue}
          act={act}
          lit={lit}
          ending={ending}
          light={(p) => play("light", p)}
          assist={assist}
        />
        <div className="house-info">
          <h3>
            {cue === 6
              ? "Trăng rơi xuống ao"
              : guest
                ? act.name
                : act.name + " • " + (Math.floor(cue / 2) + 1) + "/3"}
          </h3>
          <p role="status">{caption}</p>
          {finish && (
            <div className="house-choices">
              <button onClick={() => open("theatrePrint")}>
                <Camera size={18} /> Làm bưu thiếp
              </button>
            </div>
          )}
        </div>
      </section>
      <Actions>
        <button className="soft" onClick={back}>
          Quay lại
        </button>
        {!lit ? (
          <button className="gold" onClick={() => assist.current?.()}>
            Căn giúp bé
          </button>
        ) : finish ? (
          <>
            <button className={h?.va?.photo ? "soft" : "gold"} onClick={() => play("replay")}>
              Diễn lại
            </button>
            {h?.va?.photo && (
              <button className="gold" onClick={() => play("encore")}>
                {cue === 8 ? "Diễn với Vá" : "Gọi Vá"}
              </button>
            )}
          </>
        ) : cue === 5 ? (
          <>
            <button className="gold" onClick={() => play("moon")}>
              Về trời
            </button>
            <button className="soft" onClick={() => play("fish")}>
              Dưới ao
            </button>
          </>
        ) : (
          <button className="gold" onClick={() => play("next")}>
            Cảnh sau
          </button>
        )}
      </Actions>
    </Sheet>
  )
}
