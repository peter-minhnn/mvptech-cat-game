import { useEffect, useRef, useState, type PointerEvent } from "react"
import { age } from "./game"
import { coatOf } from "./coats"
import { ringBell } from "./audio"
import { Bell, Fish, PawPrint } from "./icons"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import { finishKnocks, knockOrder, knockRound, paneAt, panes } from "./knocks"
import { openAlbum } from "./albumPage"
import "./knocks.css"

const marks = [Fish, PawPrint, Bell]

function Attic() {
  return (
    <svg className="attic" viewBox="0 0 240 156" aria-hidden shapeRendering="crispEdges">
      <rect width="240" height="156" fill="#db8062" />
      {[12, 32, 52, 72, 92].map((y) => (
        <path key={y} stroke="#b56555" strokeWidth="2" d={"M0 " + y + "h240"} />
      ))}
      <path fill="#883f45" d="M0 0h240v9H0zm0 107h240v49H0z" />
      <path fill="#ffbe7b" d="M0 5h240v3H0zm0 104h240v3H0z" />
      <path fill="#e79b65" d="M0 111h240v45H0z" />
      <path
        stroke="#be6850"
        strokeWidth="2"
        d="M0 127h240M0 146h240M17 111l-14 45m79-45-6 45m81-45 7 45m60-45 14 45"
      />
      <path fill="#ffd587" d="M15 112h66l-6 34H4zm72 0h66l6 34H81zm72 0h65l11 34h-70z" />
      <path stroke="#da9363" strokeWidth="2" d="M0 127h240" />
      <path fill="#8a4841" d="M7 144h41v4H7zm188 0h37v4h-37z" />
      {[5, 210].map((x) => (
        <g key={x} transform={"translate(" + x + " 111)"}>
          <path fill="#789754" d="M12 21H6V14H2V5h6v4h4V0h6v13h4V8h5v10h-6v5h-9z" />
          <path fill="#3c7056" d="M6 10h5v5h4v5h4v-4h6v5h-6v5h-8v-6H6z" />
          <path fill="#5a688e" d="M5 22h19v5h-3v7H8v-7H5z" />
          <path fill="#859cbd" d="M5 22h19v4H5z" />
        </g>
      ))}
    </svg>
  )
}

// Keep pointer samples outside React. One release chooses at most one window.
function useKittenDrag(enabled: boolean, choose: (i: number) => void) {
  const board = useRef<HTMLDivElement>(null)
  const grip = useRef<
    { id: number; x: number; y: number; area: DOMRect; el: HTMLElement } | undefined
  >(undefined)
  function reset() {
    const held = grip.current
    if (!held) return
    grip.current = undefined
    delete held.el.dataset.held
    held.el.style.removeProperty("transform")
    if (board.current) delete board.current.dataset.over
    if (held.el.hasPointerCapture(held.id)) held.el.releasePointerCapture(held.id)
  }
  useEffect(() => {
    if (!enabled) return
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && grip.current) {
        e.preventDefault()
        reset()
      }
    }
    window.addEventListener("resize", reset)
    window.addEventListener("keydown", escape)
    document.addEventListener("visibilitychange", reset)
    return () => {
      window.removeEventListener("resize", reset)
      window.removeEventListener("keydown", escape)
      document.removeEventListener("visibilitychange", reset)
      reset()
    }
  }, [enabled])
  function down(e: PointerEvent<HTMLDivElement>) {
    if (!enabled || !board.current || !e.isPrimary || e.button !== 0 || grip.current) return
    const el = e.currentTarget
    el.querySelector("canvas")
      ?.getAnimations()
      .forEach((anim) => anim.cancel())
    el.setPointerCapture(e.pointerId)
    grip.current = {
      id: e.pointerId,
      el,
      x: e.clientX,
      y: e.clientY,
      area: board.current.getBoundingClientRect(),
    }
    el.dataset.held = ""
  }
  function move(e: PointerEvent<HTMLDivElement>) {
    const held = grip.current
    if (!held || held.id !== e.pointerId || !board.current) return
    const r = held.area
    const x = Math.max(-r.width * 0.36, Math.min(r.width * 0.36, e.clientX - held.x))
    const y = Math.max(-r.height * 0.57, Math.min(0, e.clientY - held.y))
    held.el.style.transform = "translate3d(" + x + "px," + y + "px,0) scale(1.06)"
    const target = paneAt((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    if (target === undefined) delete board.current.dataset.over
    else if (board.current.dataset.over !== String(target))
      board.current.dataset.over = String(target)
  }
  function up(e: PointerEvent<HTMLDivElement>) {
    const held = grip.current
    if (!held || held.id !== e.pointerId) return
    const r = held.area
    reset()
    if (e.type !== "pointerup" || Math.hypot(e.clientX - held.x, e.clientY - held.y) < 5) return
    const target = paneAt((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
    if (target !== undefined) choose(target)
  }
  return {
    board,
    handlers: {
      onPointerDown: down,
      onPointerMove: move,
      onPointerUp: up,
      onPointerCancel: up,
      onLostPointerCapture: up,
    },
  }
}

export default function Knocks() {
  const game = useGame()
  const { g, update, meow, back } = game
  const day = age(g)
  const cat = g.cat!
  const path = cat.house!.bellTrail!.path
  const [practice, rehearse] = useState<number>()
  const round = practice ?? knockRound(g)
  const won = round === 3
  const order = knockOrder(path, day, Math.min(round, 2))
  const [cue, show] = useState(-1)
  const [answer, reply] = useState<number[]>([])
  const [miss, missed] = useState(false)
  const watching = cue >= 0 && cue < order.length
  const ready = cue === order.length && !won
  const peek = watching ? order[cue] : -1
  const photos = cat.house?.knocks?.photos ?? []
  const latest = photos.at(-1)
  const hint = ready ? order[answer.length] : -1
  function reset() {
    show(-1)
    reply([])
    missed(false)
  }
  useEffect(() => {
    if (!watching) return
    if (!g.mute) void ringBell()
    const id = window.setTimeout(() => show(cue + 1), 920 - round * 90)
    const pause = () => {
      if (document.hidden) show(-1)
    }
    document.addEventListener("visibilitychange", pause)
    return () => {
      clearTimeout(id)
      document.removeEventListener("visibilitychange", pause)
    }
  }, [watching, cue, round, g.mute])
  function choose(i: number) {
    if (!ready) return
    if (i !== hint) {
      missed(true)
      return
    }
    missed(false)
    const next = [...answer, i]
    if (next.length < order.length) {
      reply(next)
      if (!g.mute) void ringBell()
      return
    }
    if (practice !== undefined) rehearse(practice + 1)
    else
      update((s) => {
        finishKnocks(s, day, round, next)
      })
    meow("happy")
    reset()
  }
  const { board, handlers } = useKittenDrag(ready, choose)
  function tapPane(i: number) {
    if (i === hint && g.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const kitten = board.current?.querySelector(".knock-kitten canvas")
      kitten?.animate(
        [
          { transform: "translate(0,0)" },
          {
            transform: "translate(" + (i - 1) * 90 + "%,-52%) rotate(" + (i - 1) * 9 + "deg)",
            offset: 0.43,
          },
          { transform: "translate(0,0)" },
        ],
        { duration: 370, easing: "ease-in-out" },
      )
    }
    choose(i)
  }
  const status = watching
    ? cue + 1 + ". " + panes[peek] + "!"
    : ready
      ? miss
        ? "Suỵt… thử ô " + panes[hint].toLowerCase() + " nhé."
        : "Chạm ô cửa hoặc kéo " + cat.name + " tới theo thứ tự."
      : round === 0
        ? "Sỏi sẽ ló đầu qua từng ô cửa. Nhớ thứ tự để đáp lại nhé!"
        : "Đúng rồi! Sỏi bảo lần này sẽ có " + order.length + " tiếng gõ."
  return (
    <Sheet title="Mật hiệu cửa sổ">
      {won ? (
        <>
          <div className="soi-reunion">
            <CatImage own animated coat={coatOf(cat)} accessory={cat.house?.look} pose="happy" />
            <CatImage
              animated
              coat="blue"
              accessory={path.endsWith("1") ? "bow" : undefined}
              pose="content"
            />
          </div>
          <p className="center" role="status">
            {practice !== undefined
              ? "Hai đứa thuộc làu mật hiệu rồi!"
              : latest?.day === day
                ? "Sỏi nhận ra " + cat.name + " rồi! Đã lưu ảnh hai đứa vào Album."
                : "Hai đứa lại gặp nhau trên mái ngói."}
          </p>
          <small className="center">
            {photos.length}/3 ảnh •{" "}
            {photos.length < 3 ? "Ngày mai Sỏi có mật hiệu mới." : "Đã đủ bộ ảnh của hai đứa."}
          </small>
        </>
      ) : (
        <>
          <div className="knock-board" ref={board} data-ready={ready}>
            <Attic />
            {panes.map((name, i) => {
              const Mark = marks[i]
              return (
                <button
                  key={name}
                  className="knock-pane"
                  disabled={!ready}
                  aria-label={"Cửa " + name.toLowerCase()}
                  data-peek={peek === i}
                  data-hit={ready && answer.at(-1) === i}
                  onClick={() => tapPane(i)}
                >
                  <Mark fill="#ffe1a0" />
                  {peek === i && (
                    <CatImage
                      coat="blue"
                      pose="normal"
                      accessory={path.endsWith("1") ? "bow" : undefined}
                    />
                  )}
                </button>
              )
            })}
            <div className="knock-kitten" aria-hidden {...handlers}>
              <CatImage
                own
                animated
                coat={coatOf(cat)}
                accessory={cat.house?.look}
                pose={answer.length ? "bat" : "normal"}
                gaze={{ x: (peek < 0 ? (answer.at(-1) ?? 1) : peek) * 2 - 2, y: -2 }}
              />
            </div>
          </div>
          <div className="knock-score" aria-label={"Đã đáp " + answer.length + "/" + order.length}>
            Vòng {round + 1}/3
            {order.map((_, i) => (
              <PawPrint key={i} fill={i < answer.length ? "#bf493c" : "#ceb793"} size={20} />
            ))}
          </div>
          <p className="knock-prompt center" role="status">
            {status}
          </p>
        </>
      )}
      <Actions>
        {won ? (
          <>
            <button
              className="soft"
              onClick={() => {
                reset()
                rehearse(0)
              }}
            >
              Chơi lại
            </button>
            {!!photos.length && (
              <button className="gold" data-open-album onClick={() => openAlbum(game)}>
                Album
              </button>
            )}
            <button className="soft" onClick={back}>
              Quay lại
            </button>
          </>
        ) : (
          <button
            className={ready ? "soft" : "gold"}
            disabled={watching}
            onClick={() => {
              missed(false)
              show(0)
            }}
          >
            {watching
              ? "Đang gõ…"
              : ready
                ? "Xem lại mật hiệu"
                : round
                  ? "Vòng tiếp theo"
                  : "Bắt đầu"}
          </button>
        )}
      </Actions>
    </Sheet>
  )
}
