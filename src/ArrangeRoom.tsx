import { useEffect, useRef, useState, type PointerEvent } from "react"
import { Actions, Sheet, useGame } from "./shared"
import { backdrop } from "./houseArt"
import { getHouse, season } from "./house"
import { Sprite } from "./HouseStage"
import { pieces, freeSpot, type Page, type Piece, type Point } from "./houseState"
import { arrange, furnitureNames } from "./living"

type Grip = {
  id: number
  item: Piece
  el: HTMLButtonElement
  rect: DOMRect
  start: DOMRect
  offset: Point
  moved: boolean
  spot?: Point
  ok?: boolean
}
type Touch = PointerEvent<HTMLElement>
const themes = ["Đào", "Bạc hà", "Mây", "Mật ong"]

export default function ArrangeRoom({ go }: { go: (p: Page) => void }) {
  const { g, update, meow } = useGame()
  const room = g.cat!.house?.furnishing,
    placed = room?.pieces ?? {},
    wall = room?.wall ?? 0
  const [item, pick] = useState<Piece>("basket")
  const [msg, say] = useState("")
  const mat = useRef<HTMLDivElement>(null),
    bg = useRef<HTMLCanvasElement>(null),
    grip = useRef<Grip | null>(null)
  const s = season(g)
  const customPost = !!placed.rope
  useEffect(() => {
    backdrop(bg.current!.getContext("2d")!, "hall", s, false, wall, customPost)
  }, [s, wall, customPost])
  const quiet = () => !g.motion || matchMedia("(prefers-reduced-motion: reduce)").matches
  function put(piece: Piece, [x, y]: Point) {
    let ok = false
    update((game) => {
      ok = arrange(game.cat!, piece, x, y)
    })
    say(
      ok
        ? "Bé ghé mũi ngửi " + furnitureNames[piece].toLowerCase() + "."
        : "Đặt trên sàn, cách món khác một chút nhé.",
    )
    if (ok) meow("happy")
  }
  function finish(cancel: boolean) {
    const d = grip.current
    if (!d) return
    grip.current = null
    const el = d.el
    delete el.dataset.grab
    delete mat.current?.dataset.valid
    const old = el.style.transform
    el.style.transform = ""
    if (!cancel && d.moved && d.ok && d.spot) {
      put(d.item, d.spot)
    } else {
      if (!quiet() && d.moved)
        el.animate({ transform: [old, "translate3d(0,0,0)"] }, { duration: 210, easing: "ease-out" })
      if (!cancel)
        say(
          d.moved
            ? "Trượt rồi! Thử chỗ trống trên sàn nhé."
            : "Chạm lên sàn để đặt " + furnitureNames[d.item].toLowerCase() + ".",
        )
    }
  }
  useEffect(() => {
    const reset = () => finish(true)
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && grip.current) {
        e.preventDefault()
        reset()
      }
    }
    window.addEventListener("resize", reset)
    window.addEventListener("blur", reset)
    window.addEventListener("keydown", esc)
    document.addEventListener("visibilitychange", reset)
    return () => {
      window.removeEventListener("resize", reset)
      window.removeEventListener("blur", reset)
      window.removeEventListener("keydown", esc)
      document.removeEventListener("visibilitychange", reset)
    }
  }, [g.motion])
  function begin(e: PointerEvent<HTMLButtonElement>, p: Piece) {
    if (grip.current || !e.isPrimary || e.button !== 0) return
    const el = e.currentTarget
    el.getAnimations().forEach((a) => a.cancel())
    const start = el.getBoundingClientRect()
    el.setPointerCapture(e.pointerId)
    grip.current = {
      id: e.pointerId,
      el,
      item: p,
      start,
      rect: mat.current!.getBoundingClientRect(),
      offset: [e.clientX, e.clientY],
      moved: false,
    }
    el.dataset.grab = ""
    pick(p)
    follow(e)
  }
  function follow(e: Touch) {
    const d = grip.current
    if (!d || d.id !== e.pointerId) return
    const { start, rect, offset } = d,
      dx = e.clientX - offset[0],
      dy = e.clientY - offset[1]
    const spin = d.item === "ball" ? (dx * 360) / (Math.PI * start.width) : 0
    d.el.style.transform = "translate3d(" + dx + "px," + dy + "px,0) rotate(" + spin + "deg) scale(1.12)"
    d.moved ||= Math.hypot(dx, dy) > 6
    const x = Math.round(((start.x + start.width / 2 + dx - rect.x) * 100) / rect.width),
      y = Math.round(((start.y + start.height / 2 + dy - rect.y) * 100) / rect.height)
    d.spot = [x, y]
    const ok = freeSpot(placed, d.item, x, y)
    if (d.ok !== ok) {
      d.ok = ok
      mat.current!.dataset.valid = String(ok)
    }
  }
  function tool(p: Piece, inRoom: boolean) {
    const pos = placed[p],
      name = furnitureNames[p]
    return (
      <button
        key={p}
        className={inRoom ? "placed-piece" : "loose-piece"}
        style={inRoom && pos ? { left: pos[0] + "%", top: pos[1] + "%" } : undefined}
        aria-label={(inRoom ? "Di chuyển " : "Chọn ") + name}
        aria-pressed={item === p}
        onPointerDown={(e) => begin(e, p)}
        onPointerMove={follow}
        onPointerUp={(e) => {
          if (grip.current?.id === e.pointerId) {
            follow(e)
            finish(false)
          }
        }}
        onLostPointerCapture={(e) => {
          if (grip.current?.id === e.pointerId) finish(true)
        }}
        onPointerCancel={(e) => {
          if (grip.current?.id === e.pointerId) finish(true)
        }}
        onClick={(e) => {
          e.stopPropagation()
          if (!e.detail) {
            pick(p)
            say("Dùng phím mũi tên để di chuyển món đã đặt.")
          }
        }}
        onKeyDown={(e) => {
          if (!inRoom || !pos || !e.key.startsWith("Arrow")) return
          e.preventDefault()
          put(p, [
            pos[0] + (e.key === "ArrowLeft" ? -5 : e.key === "ArrowRight" ? 5 : 0),
            pos[1] + (e.key === "ArrowUp" ? -4 : e.key === "ArrowDown" ? 4 : 0),
          ])
        }}
      >
        <Sprite item={p} />
      </button>
    )
  }
  function placeNext() {
    for (const y of [76, 64, 87])
      for (let x = 12; x <= 90; x += 3)
        if ((placed[item]?.[0] !== x || placed[item]?.[1] !== y) && freeSpot(placed, item, x, y)) {
          put(item, [x, y])
          return
        }
    say("Hãy dời một món trước nhé.")
  }
  return (
    <Sheet title="Sắp xếp phòng khách">
      <section className="dayhouse room-edit">
        <div className="panorama">
          <div className="room-frame" ref={mat}>
            <canvas width={240} height={144} ref={bg} className="house-bg" aria-hidden />
            <button
              className="floor-place"
              aria-label="Đặt lên sàn"
              onClick={(e) => {
                if (!e.detail) {
                  placeNext()
                  return
                }
                const r = mat.current!.getBoundingClientRect()
                put(item, [
                  Math.round(((e.clientX - r.left) * 100) / r.width),
                  Math.round(((e.clientY - r.top) * 100) / r.height),
                ])
              }}
            />
            {pieces.map((p) => placed[p] && tool(p, true))}
          </div>
        </div>
        <div className="house-info">
          <div className="house-choices">
            {themes.map((name, i) => (
              <button
                key={name}
                aria-pressed={wall === i}
                onClick={() => {
                  update((a) => {
                    const h = getHouse(a.cat!)
                    ;(h.furnishing ??= { wall: 0, pieces: {} }).wall = i
                  })
                  say("Giấy dán tường • " + name)
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div className="furniture-tray">{pieces.map((p) => tool(p, false))}</div>
          <p role="status">{msg || "Kéo đồ lên sàn, hoặc chọn món rồi chạm chỗ muốn đặt."}</p>
        </div>
      </section>
      <Actions>
        <button className="soft" onClick={() => go("rooms")}>
          Về phòng
        </button>
        {placed[item] && (
          <button
            className="soft"
            onClick={() => {
              update((a) => {
                const t = a.cat!.house!.furnishing!
                delete t.pieces[item]
                if (t.sniff === item) delete t.sniff
              })
              say("Đã cất " + furnitureNames[item].toLowerCase() + ".")
            }}
          >
            Cất món
          </button>
        )}
        <button className="gold" onClick={placeNext}>
          {placed[item] ? "Dời" : "Đặt"} {furnitureNames[item].toLowerCase()}
        </button>
      </Actions>
    </Sheet>
  )
}
