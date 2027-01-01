import { coatOf } from "./coats"
import { paintModel } from "./pixels"
import { fishName } from "./boatState"
import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent, type RefObject } from "react"
import { Actions, Sheet, useGame } from "./shared"
import { Check, Dices, MoonStar, PawPrint, Timer, Trophy, Start, Pause, X, ChevronRight } from "./icons"
import {
  activities,
  aim,
  available,
  boxes,
  boxX,
  fishY,
  checkpoint,
  duration,
  games,
  newMatch,
  tick,
  wandTarget,
  type Activity,
  type Match,
} from "./play"
import { icon, makeBoard } from "./playArt"
import { pawsY, playLayout, roomHeight, serveY } from "./playLayout"
import { grabBall, pullBall, rollBall, type Grip } from "./toyMotion"
import type { Point } from "./pixels"
import "./play.css"

type Stage = { stage: RefObject<HTMLCanvasElement | null>; roomWidth: number }

function Preview({ mode }: { mode: Activity }) {
  const coat = coatOf(useGame().g.cat!)
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => icon(ref.current!.getContext("2d")!, mode, coat), [mode, coat])
  return <canvas ref={ref} width={56} height={44} aria-hidden />
}

function useStill() {
  const { g } = useGame()
  const [reduced, set] = useState(() => matchMedia("(prefers-reduced-motion: reduce)").matches)
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const change = () => set(media.matches)
    media.addEventListener("change", change)
    return () => media.removeEventListener("change", change)
  }, [])
  return reduced || !g.motion
}

function point(e: PointerEvent<HTMLButtonElement>, roomWidth: number, rect: DOMRect): Point {
  return [
    ((e.clientX - rect.left) * roomWidth) / rect.width,
    ((e.clientY - rect.top) * roomHeight) / rect.height,
  ]
}

function prompt(m: Match, still: boolean) {
  const streak = m.streak ?? 0
  if (m.phase === "reveal" && m.hit && streak >= 2)
    return streak + " lần liên tiếp! " + (streak >= 4 ? "Bé nhanh như chớp!" : "Thêm lần nữa nhé!")
  if (m.mode === "fish" && m.phase === "reveal")
    return m.hit ? "Bắt được cá sọc rồi!" : "Cá chấm bi đấy! Tìm hai vạch trắng nhé."
  if (m.phase === "reveal") {
    if (!m.hit) return m.mode === "boxes" ? "Bé nấp ở đây cơ!" : "Hụt rồi, thử lại nhé!"
    if (m.mode === "hide") return "Ú òa! Tìm thấy bé rồi!"
    if (m.mode === "ball") return "Đỡ bóng nè!"
    if (m.mode === "lights") return "Đốm sáng đậu lên chân bé!"
    return m.mode === "wand" ? "Tóm được lông vũ rồi!" : "Đúng hộp rồi!"
  }
  if (m.mode === "boxes") {
    const row = boxes(m, still)
    return row.ready
      ? "Bé ở hộp nào?"
      : row.peek || still
        ? "Nhớ hộp bé chui vào nhé."
        : "Đang trộn · " + row.swaps + " lần"
  }
  if (m.mode === "wand") return m.cat < 120 ? "Đưa lông vũ sang phải." : "Đưa lông vũ sang trái."
  return activities[m.mode][1]
}

function Round({
  saved,
  choose,
  stage,
  roomWidth,
}: Stage & { saved: Match; choose: (mode?: Activity) => void }) {
  const { g, update, meow, open, close, back } = useGame()
  const c = g.cat!
  const { mode, elapsed, score } = saved
  const still = useStill()
  const coat = coatOf(c)
  const grown = c.stamps >= 14
  const layout = playLayout(roomWidth, grown, !!paintModel)
  const live = useRef({ ...saved })
  const field = useRef<HTMLButtonElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const timeBar = useRef<HTMLElement>(null)
  const draw = useRef<ReturnType<typeof makeBoard>>(undefined)
  const drag = useRef<number>(undefined)
  const area = useRef<DOMRect>(undefined)
  const grip = useRef<Grip>(undefined)
  const cursor = useRef<Point>(undefined)
  const nextWand = useRef<Point>(undefined)
  const [playing, setPlaying] = useState(false)
  const [message, say] = useState("")
  const ended = elapsed >= duration
  const best = c.records?.[mode] ?? 0
  const cue = useRef(meow)
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        if (!e.repeat) back()
      }
    }
    window.addEventListener("keydown", escape)
    return () => window.removeEventListener("keydown", escape)
  }, [back])
  useLayoutEffect(() => {
    cue.current = meow
  }, [meow])
  useLayoutEffect(() => {
    const pet = stage.current!
    draw.current = makeBoard(
      canvas.current!.getContext("2d")!,
      pet,
      coat,
      playLayout(roomWidth, grown, !!paintModel),
      c.house?.look,
    )
    draw.current(live.current, still)
    cursor.current = grip.current = drag.current = nextWand.current = undefined
    return () => {
      pet.style.removeProperty("transform")
      pet.style.removeProperty("clip-path")
      pet.parentElement?.style.removeProperty("--shadow")
    }
  }, [stage, roomWidth, grown, coat, still, c.house?.look])
  useEffect(() => {
    if (playing || elapsed || still) return
    const start = performance.now()
    let animation = 0
    if (paintModel) {
      animation = requestAnimationFrame(function loop(now) {
        if (!document.hidden) draw.current!(live.current, false, { idleTime: now - start })
        animation = requestAnimationFrame(loop)
      })
      return () => cancelAnimationFrame(animation)
    }
    const id = window.setInterval(() => {
      if (!document.hidden) draw.current!(live.current, false, { idleTime: performance.now() - start })
    }, 100)
    return () => window.clearInterval(id)
  }, [playing, elapsed, still])
  useLayoutEffect(() => {
    if (!playing) {
      // A pause can interrupt a grip. Redraw the grounded toy without its guide.
      if (live.current.elapsed) draw.current?.(live.current, still)
      return
    }
    const m = live.current
    field.current?.focus({ preventScroll: true })
    let last = performance.now()
    let lastScore = m.score,
      lastText = "",
      lastSecond = Math.floor(m.elapsed / 1000)
    const save = () => update((s) => checkpoint(s, m))
    let stopped = false
    function frame(now = performance.now()) {
      if (stopped) return
      now = Math.max(now, last)
      tick(m, now - last)
      last = now
      if (grip.current?.cancel && m.elapsed - grip.current.cancel.time >= 225) grip.current = undefined
      if (!still && timeBar.current)
        timeBar.current.style.transform = "scaleX(" + (1 - m.elapsed / duration) + ")"
      // Finish the current leap, then chase the latest drag without losing it.
      if (nextWand.current && m.phase === "ready") {
        aim(m, nextWand.current, still)
        nextWand.current = undefined
      }
      draw.current!(m, still, {
        grip: grip.current,
        held: drag.current !== undefined,
        cursor: cursor.current,
        nextWand: nextWand.current,
      })
      const text = prompt(m, still)
      if (text !== lastText) {
        say(text)
        lastText = text
      }
      const second = Math.floor(m.elapsed / 1000)
      if (lastScore !== m.score || second !== lastSecond || m.elapsed >= duration) {
        if (lastScore !== m.score) cue.current("happy")
        lastScore = m.score
        lastSecond = second
        save()
      }
      if (m.elapsed >= duration) {
        stopped = true
        setPlaying(false)
      }
    }
    const pause = () => {
      if (stopped) return
      grip.current = drag.current = undefined
      frame()
      if (!stopped) save()
      stopped = true
      setPlaying(false)
    }
    const hidden = () => {
      if (document.hidden) pause()
    }
    // Use the display clock. Comparing successive performance.now() readings
    // dropped frames whenever input or rendering delayed one callback.
    const smooth = !still
    let id: number
    const animate = (now: number) => {
      if (stopped) return
      // Keep 90 Hz displays at native cadence (11.1 ms). Skip duplicate
      // half-frames at 120 Hz, leaving simulation time independent of refresh.
      if (now - last >= 9.5) frame(now)
      id = requestAnimationFrame(animate)
    }
    id = smooth ? requestAnimationFrame(animate) : window.setInterval(frame, 40)
    document.addEventListener("visibilitychange", hidden)
    window.addEventListener("pagehide", pause)
    frame()
    return () => {
      if (smooth) cancelAnimationFrame(id)
      else window.clearInterval(id)
      document.removeEventListener("visibilitychange", hidden)
      window.removeEventListener("pagehide", pause)
      if (!stopped) save()
      drag.current = grip.current = cursor.current = nextWand.current = undefined
    }
  }, [playing, still, update])

  const attempt = (p: Point) => {
    const m = live.current
    if (mode === "ball") return rollBall(m, layout, p, still)
    const target = layout.input(mode, p)
    const ready = m.phase === "ready"
    aim(m, target, still)
    if (mode === "wand" && target) {
      const [x, y] = wandTarget(target)
      nextWand.current = x === m.x && y === m.y ? undefined : [x, y]
      if (ready && m.phase === "flight" && still)
        draw.current?.(m, still, { cursor: cursor.current, held: drag.current !== undefined })
    }
  }
  const release = (e: PointerEvent<HTMLButtonElement>) => {
    if (drag.current === e.pointerId) area.current = drag.current = grip.current = undefined
  }
  const cancel = (e: PointerEvent<HTMLButtonElement>) => {
    if (drag.current !== e.pointerId) return
    nextWand.current = undefined
    const ball = grip.current
    release(e)
    if (ball && !still) {
      ball.cancel = { time: live.current.elapsed, x: ball.x, y: ball.y }
      ball.target = undefined
      grip.current = ball
    }
  }
  const named = mode === "fish" ? fishName(c) : undefined
  const locked = mode === "lights" && !elapsed && !available(mode, new Date().getHours())
  const paused = !playing && !ended && elapsed > 0
  const caption = ended
    ? (saved.record ? "Kỷ lục mới!" : score ? "Giỏi lắm!" : "Thử lại nhé!") + " · " + score + " điểm"
    : locked
      ? "Đom đóm xuất hiện từ 19 giờ đến trước 6 giờ."
      : paused
        ? "Đã tạm dừng · Còn " + Math.ceil((duration - elapsed) / 1000) + " giây"
        : playing
          ? message
          : mode === "boxes" && still
            ? "Nhớ vị trí của bé. Chờ hộp đóng rồi chọn."
            : activities[mode][1]
  return (
    <section
      className={"round-stage mode-" + mode + (playing ? " running" : "")}
      aria-label={activities[mode][0]}
    >
      <button className="round leave-game" aria-label="Đóng" title="Về phòng" onClick={close}>
        <X />
      </button>
      <div className="game-counts box" aria-label="Kết quả lượt chơi">
        <h2>
          <Preview mode={mode} />
          {activities[mode][0]}
        </h2>
        <div className="game-numbers">
          <span className={duration - elapsed <= 5000 ? "accent" : ""}>
            <Timer size={21} /> {Math.ceil((duration - elapsed) / 1000)}s
          </span>
          <span className="points" key={score} data-hit={score || undefined}>
            <PawPrint size={21} />
            {score} điểm
          </span>
          <span title={"Kỷ lục " + best}>
            <Trophy size={22} fill="#ffcf48" />
            <span className="record-label">Kỷ lục </span>
            {best}
          </span>
        </div>
        <i aria-hidden>
          <i ref={timeBar} style={{ transform: "scaleX(" + (1 - elapsed / duration) + ")" }} />
        </i>
      </div>
      <button
        className="play-board"
        ref={field}
        disabled={!playing}
        aria-label={activities[mode][0] + ". Dùng phím mũi tên để nhắm, nhấn Enter để chơi."}
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (!playing || !e.isPrimary || e.button !== 0 || drag.current !== undefined) return
          if (mode === "ball" && live.current.phase !== "ready") return
          e.currentTarget.setPointerCapture(e.pointerId)
          cursor.current = undefined
          drag.current = e.pointerId
          area.current = e.currentTarget.getBoundingClientRect()
          const p = point(e, roomWidth, area.current)
          if (mode === "ball") grip.current = grabBall(layout, p, e.timeStamp)
          else attempt(p)
        }}
        onPointerMove={(e) => {
          if (drag.current !== e.pointerId || !e.currentTarget.hasPointerCapture(e.pointerId)) return
          const p = point(e, roomWidth, area.current!)
          if (grip.current) pullBall(layout, grip.current, p, e.timeStamp)
          if (mode === "wand" || mode === "lights") attempt(p)
        }}
        onPointerUp={(e) => {
          if (drag.current !== e.pointerId) return
          if (grip.current) {
            const p = point(e, roomWidth, area.current!)
            pullBall(layout, grip.current, p, e.timeStamp)
            rollBall(live.current, layout, p, still, grip.current)
          }
          release(e)
        }}
        onPointerCancel={cancel}
        onLostPointerCapture={cancel}
        onKeyDown={(e) => {
          const [x, y] = cursor.current ?? [layout.centre, mode === "ball" ? serveY : 143]
          if (e.key.startsWith("Arrow")) {
            e.preventDefault()
            const dx = Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft")
            const dy = Number(e.key === "ArrowDown") - Number(e.key === "ArrowUp")
            if (mode === "boxes" || mode === "fish") {
              const slot = Math.round((layout.fieldX(x) - 44) / 76)
              cursor.current = [
                layout.xAt(boxX(Math.max(0, Math.min(2, slot + dx)))),
                mode === "fish" ? layout.toyY(fishY) : pawsY - 16 * layout.boxScale,
              ]
              return
            }
            cursor.current = [
              Math.max(7, Math.min(roomWidth - 7, x + dx * Math.min(18, roomWidth / 10))),
              Math.max(68, Math.min(serveY, y + dy * 12)),
            ]
          }
        }}
        onClick={(e) => {
          if (e.detail === 0 && drag.current === undefined)
            attempt(cursor.current ?? [layout.centre, mode === "fish" ? layout.toyY(fishY) : 145])
        }}
      >
        <canvas ref={canvas} width={roomWidth} height={roomHeight} aria-hidden />
      </button>
      <div className="round-bottom">
        <div className="round-caption box" role="status">
          <PawPrint className="accent" size={20} />
          <div>
            {named && !playing && !paused && !ended
              ? "Tìm " + named + " có hai sọc trắng nhé!"
              : caption}
            {ended && (saved.bestStreak ?? 0) >= 2 && (
              <small>Chuỗi dài nhất · {saved.bestStreak} lần</small>
            )}
            {ended && saved.prize && <small>{saved.prize}</small>}
          </div>
        </div>
        <Actions>
          {playing ? (
            <button className="soft" onClick={() => setPlaying(false)}>
              <Pause size={18} />
              Tạm dừng
            </button>
          ) : (
            <>
              <button className="soft" onClick={() => choose()}>
                <Dices size={21} />
                {paused ? "Bỏ lượt" : "Đổi trò"}
              </button>
              {saved.report && (
                <button className="soft" onClick={() => open("report")}>
                  Báo cáo
                </button>
              )}
              {ended ? (
                <button
                  className="gold"
                  disabled={!available(mode, new Date().getHours())}
                  onClick={() => choose(mode)}
                >
                  <Start size={19} />
                  Chơi lại
                </button>
              ) : (
                <button
                  className="gold"
                  disabled={locked}
                  onClick={() => {
                    if (elapsed || available(mode, new Date().getHours())) setPlaying(true)
                  }}
                >
                  <Start size={19} />
                  {elapsed ? "Tiếp tục" : "Bắt đầu"}
                </button>
              )}
            </>
          )}
        </Actions>
      </div>
    </section>
  )
}

const hints: Record<Activity, string> = {
  wand: "Kéo lông vũ",
  hide: "Tìm đôi tai",
  ball: "Lăn cuộn len",
  boxes: "Nhớ vị trí",
  fish: "Tìm hai sọc trắng",
  lights: "Đuổi đốm sáng",
}

export default function PlayRoom(stage: Stage) {
  const { g, update, back, open } = useGame()
  const c = g.cat!
  const [hour, setHour] = useState(() => new Date().getHours())
  useEffect(() => {
    const check = () => setHour(new Date().getHours())
    const id = window.setInterval(check, 15000)
    document.addEventListener("visibilitychange", check)
    return () => {
      clearInterval(id)
      document.removeEventListener("visibilitychange", check)
    }
  }, [])
  const choose = (mode?: Activity) => {
    if (mode && !available(mode, new Date().getHours())) return
    update((s) => {
      if (mode) s.cat!.match = newMatch(mode)
      else delete s.cat!.match
    })
  }
  if (c.match) return <Round key={c.match.seed} saved={c.match} choose={choose} {...stage} />
  return (
    <Sheet title="Trò chơi cùng bé">
      <p className="center">
        {c.tasks.includes("play") ? (
          <>
            <Check size={18} /> Bé đã chơi. Phá kỷ lục nhé!
          </>
        ) : (
          "20 giây · Đạt 1 điểm để bé vui"
        )}
      </p>
      <div className="game-shelf">
        {games.map((mode) => {
          const locked = !available(mode, hour)
          return (
            <button
              key={mode}
              disabled={locked}
              aria-label={activities[mode][0]}
              aria-description={locked ? "Mở từ 19 giờ đến trước 6 giờ" : activities[mode][1]}
              onClick={() => choose(mode)}
            >
              <Preview mode={mode} />
              <span>
                <b>{activities[mode][0]}</b>
                <small>
                  {locked ? (
                    <>
                      <MoonStar size={16} /> 19 giờ – 6 giờ
                    </>
                  ) : c.records?.[mode] ? (
                    <>
                      <Trophy size={17} fill="#ffcf48" /> Kỷ lục {c.records[mode]} điểm
                    </>
                  ) : (
                    hints[mode]
                  )}
                </small>
              </span>
              {!locked && <ChevronRight size={20} />}
            </button>
          )
        })}
      </div>
      <Actions>
        <button className="soft" onClick={back}>
          Quay lại
        </button>
        <button className="gold" onClick={() => open("theatre")}>
          <MoonStar size={19} /> Rạp bóng
        </button>
      </Actions>
    </Sheet>
  )
}
