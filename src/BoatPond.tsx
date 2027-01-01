import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import { age } from "./game"
import { coatOf } from "./coats"
import { sky } from "./room"
import { Actions, CatImage, useGame } from "./shared"
import { launchBoat, lightLantern, readBoat, wave, wishes } from "./boatGame"
import { lotus, vessel, waterside } from "./boatArt"
import { drawMuc } from "./mucArt"
import { modelSprite } from "./pixels"
import type { Wish } from "./boatState"
import BoatPhoto from "./BoatPhoto"

type Touch = PointerEvent<HTMLButtonElement>
type Hold = { id: number; box: DOMRect; startX: number; startY: number; moved?: boolean }
const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x))
const dock = { x: 17, y: 34 }
function position(distance: number) {
  return distance ? { x: 23 + distance * 0.43, y: 66 } : dock
}

export default function BoatPond({ night = false }: { night?: boolean }) {
  const { g, update, meow, back } = useGame()
  const c = g.cat!
  const [wish, pick] = useState<Wish>("home")
  const [floating, float] = useState(false)
  const photo = night && c.boat?.photo
  const distance = night ? (photo ? 40 : 0) : (c.boat?.distance ?? 0)
  const caught = distance === 100
  const wet = !night && sky(age(g), 12).rain
  const wall = useRef<HTMLCanvasElement>(null)
  const craft = useRef<HTMLSpanElement>(null)
  const companion = useRef<HTMLCanvasElement>(null)
  const hold = useRef<Hold | null>(null)
  const look = useRef({ look: -3, walkingUntil: 0 })
  const done = !!photo && !floating
  const reduced = () => !g.motion || matchMedia("(prefers-reduced-motion: reduce)").matches

  // The same 224 × 144 grid underlies the terrace, tub and both draggable objects.
  function move(x: number, y: number, tilt = 0) {
    const el = craft.current!
    el.style.transform =
      "translate(" + x + "cqw," + (y * 144) / 224 + "cqw) translate(-50%,-50%) rotate(" + tilt + "deg)"
    look.current.look = x < 40 ? -3 : -1
  }
  function rest() {
    const pos = position(distance)
    move(pos.x, pos.y)
  }
  useLayoutEffect(() => {
    if (done) return
    const ctx = wall.current!.getContext("2d")!
    ctx.imageSmoothingEnabled = false
    waterside(ctx, night ? "night" : "pond", wet)
    if (night) drawMuc(ctx, 106, 29, "happy", 55)
  }, [wet, night, done])
  useLayoutEffect(() => {
    if (done) return
    const brush = craft.current!.querySelector("canvas")!.getContext("2d")!
    const scale = brush.canvas.width / 48
    brush.setTransform(scale, 0, 0, scale, 0, 0)
    brush.clearRect(0, 0, 48, 40)
    if (night) {
      lotus(brush, 24, 30, wish === "home")
      const other = companion.current!.getContext("2d")!
      other.setTransform(scale, 0, 0, scale, 0, 0)
      other.clearRect(0, 0, 48, 40)
      lotus(other, 24, 30, wish !== "home")
    } else vessel(brush)
    rest()
  }, [distance, wish, done, night])
  useEffect(() => {
    if (!floating) return
    const stop = () => float(false)
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const id = window.setTimeout(stop, 1200)
    media.addEventListener("change", stop)
    return () => {
      clearTimeout(id)
      media.removeEventListener("change", stop)
    }
  }, [floating])
  function reset() {
    if (!hold.current) return
    hold.current = null
    delete craft.current!.dataset.lift
    rest()
  }
  useEffect(() => {
    // WebKit leaves focus on the sheet title when the player grabs the boat.
    const cancel = (e: KeyboardEvent) => {
      if (e.key === "Escape" && hold.current) {
        e.preventDefault()
        reset()
      }
    }
    window.addEventListener("keydown", cancel)
    window.addEventListener("resize", reset)
    window.addEventListener("blur", reset)
    document.addEventListener("visibilitychange", reset)
    return () => {
      window.removeEventListener("keydown", cancel)
      window.removeEventListener("resize", reset)
      window.removeEventListener("blur", reset)
      document.removeEventListener("visibilitychange", reset)
    }
  }, [distance])
  function step(push = 34) {
    if (hold.current || photo) return
    if (night) {
      if (!reduced()) float(true)
      update((s) => lightLantern(s, wish))
      meow("happy")
    } else if (caught) {
      update(readBoat)
    } else if (!distance) {
      update(launchBoat)
    } else {
      update((s) => wave(s, push))
      if (distance + push >= 100) meow("happy")
    }
  }
  function press(e: Touch) {
    if (hold.current || photo || !e.isPrimary || e.button !== 0) return
    const box = e.currentTarget.getBoundingClientRect()
    const x = (100 * (e.clientX - box.x)) / box.width,
      y = (100 * (e.clientY - box.y)) / box.height
    if (!distance && (Math.abs(x - dock.x) > 14 || Math.abs(y - dock.y) > 17)) return
    if (distance && !caught && y < 48) return
    e.currentTarget.setPointerCapture(e.pointerId)
    hold.current = { id: e.pointerId, box, startX: e.clientX, startY: e.clientY }
    if (!caught) {
      craft.current!.dataset.lift = ""
      if (!distance) move(dock.x, dock.y - 4, -5)
    }
  }
  function drag(e: Touch) {
    const h = hold.current
    if (h?.id !== e.pointerId) return
    if (!h.moved && Math.hypot(e.clientX - h.startX, e.clientY - h.startY) >= 8) h.moved = true
    if (caught) return
    const x = ((e.clientX - h.startX) * 100) / h.box.width
    const y = ((e.clientY - h.startY) * 100) / h.box.height
    if (!distance) {
      move(clamp(dock.x + x, 9, 91), clamp(dock.y + y - 4, 12, 87), clamp(x / 5, -9, 9))
    } else {
      const p = position(distance)
      move(clamp(p.x + x * 0.26, 18, 66), p.y + clamp(y * 0.12, -2, 2), clamp(x * 0.32, -10, 10))
    }
  }
  function release(e: Touch) {
    const h = hold.current
    if (h?.id !== e.pointerId) return
    const { left, top, width, height } = h.box
    const x = ((e.clientX - left) * 100) / width,
      y = ((e.clientY - top) * 100) / height
    const dx = e.clientX - h.startX,
      dy = e.clientY - h.startY
    const tap = !h.moved && Math.hypot(dx, dy) < 8
    const water = ((x - 50) / 47) ** 2 + ((y - 71) / 19) ** 2 <= 1
    const swipe = dx >= 8 && dx > Math.abs(dy) * 0.7 && y >= 45 && y <= 99 && x <= 102
    if (!tap && (caught || !(distance ? swipe : water))) return reset()
    hold.current = null
    delete craft.current!.dataset.lift
    step(tap ? 34 : clamp(Math.round((110 * dx) / width), 18, 50))
  }
  if (done) return <BoatPhoto cat={c} full />
  const action = night ? "Thả đèn" : caught ? "Mở thư" : distance ? "Tạo sóng" : "Thả thuyền"
  const hint = night
    ? floating
      ? "Hai chiếc đèn trôi sát bên nhau."
      : "Chọn điều ước rồi thả đèn xuống nước."
    : caught
      ? "Bé giữ được thuyền rồi! Có thư của Mực."
      : distance
        ? "Vuốt mặt nước sang phải để đưa thuyền đến chỗ bé."
        : "Mực để lại một chiếc thuyền. Kéo thuyền xuống chậu nước nhé!"
  return (
    <>
      <section className="river-play">
        <button
          className="river-scene"
          aria-label={
            night
              ? "Đèn hoa sen"
              : caught
                ? "Thư trong thuyền"
                : distance
                  ? "Mặt nước"
                  : "Thuyền trên ghế"
          }
          onPointerDown={press}
          onPointerMove={drag}
          onPointerUp={release}
          onPointerCancel={(e) => {
            if (hold.current?.id === e.pointerId) reset()
          }}
          onLostPointerCapture={(e) => {
            if (hold.current?.id === e.pointerId) reset()
          }}
          onClick={(e) => {
            if (!e.detail) step()
          }}
        >
          <canvas ref={wall} width={224} height={144} aria-hidden />
          {wet && (
            <span className="river-rain">
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <i key={i} style={{ animationDelay: -i * 0.29 + "s" }} />
              ))}
            </span>
          )}
          <span className="river-cat" data-catch={caught}>
            <CatImage
              coat={coatOf(c)}
              accessory={c.house?.look}
              animated
              pose={caught ? "batLeft" : photo ? "happy" : "normal"}
              follow={look}
            />
          </span>
          {night && (
            <span className="pond-piece companion" data-afloat={floating}>
              <canvas
                ref={companion}
                width={modelSprite ? 144 : 48}
                height={modelSprite ? 120 : 40}
                aria-hidden
              />
            </span>
          )}
          <span ref={craft} className="pond-piece" data-afloat={distance > 0}>
            {!!distance && <i key={distance} className="water-ring" />}
            <canvas width={modelSprite ? 144 : 48} height={modelSprite ? 120 : 40} aria-hidden />
          </span>
          {!distance && <i className="pickup-tip" />}
        </button>
        <div className="river-info">
          <p role="status">{hint}</p>
          {night && (
            <div className="river-choices" role="group" aria-label="Điều ước">
              {(["home", "travel"] as const).map((w) => (
                <button key={w} aria-pressed={w === wish} disabled={floating} onClick={() => pick(w)}>
                  {wishes[w]}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>
      <Actions>
        <button className="soft" onClick={back}>
          Trở lại
        </button>
        <button className="gold" disabled={floating} onClick={() => step()}>
          {action}
        </button>
      </Actions>
    </>
  )
}
