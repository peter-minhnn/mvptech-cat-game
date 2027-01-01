import { coatOf } from "./coats"
import { rallyToday } from "./rally"
import { flagDays } from "./houseState"
import { age } from "./game"
import { openAlbum } from "./albumPage"
import { flagNames, Pennant } from "./Pennant"
import { paintModel } from "./pixels"
import { roundProbe } from "./roundProbe"
import { landing, padIndex, padX, padY, showing, stepHint } from "./stepGame"
import { fishName } from "./boatState"
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent,
  type RefObject,
} from "react"
import {
  bubbleLayout,
  bubbleCount,
  connected,
  startTrace,
  extendTrace,
  endTrace,
  type Trace,
} from "./bubbles"
import { Actions, Sheet, useGame } from "./shared"
import {
  Check,
  Dices,
  MoonStar,
  PawPrint,
  Timer,
  Trophy,
  Start,
  Pause,
  X,
  ChevronRight,
} from "./icons"
import {
  activities,
  aim,
  available,
  boxTiming,
  connectBubbles,
  boxX,
  fishY,
  checkpoint,
  saveStep,
  replaySteps,
  duration,
  endedMatch,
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

function prompt(m: Match, still: boolean, target?: number) {
  if (m.phase === "reveal" && m.hit && m.score === target) {
    return m.practice ? "Đủ điểm tập rồi! Thử thi nhé?" : "Đạt mốc rồi! Thử phá kỷ lục nhé!"
  }
  if (m.mode === "steps") return stepHint(m)
  const streak = m.streak ?? 0
  if (m.phase === "reveal" && m.hit && streak >= 2)
    return streak + " lần liên tiếp! " + (streak >= 4 ? "Bé nhanh như chớp!" : "Thêm lần nữa nhé!")
  if (m.mode === "bubbles") {
    if (m.phase === "reveal") return "Bốp! Bé vồ được quả cuối rồi!"
    const next = connected(m) + 1
    return next === bubbleCount(m)
      ? "Chạm số " + next + " để bé vồ!"
      : "Nối từ số " + next + " đến " + bubbleCount(m) + "."
  }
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
    const row = boxTiming(m, still)
    return row.ready
      ? "Bé ở hộp nào?"
      : row.peek
        ? "Nhớ hộp bé chui vào nhé."
        : still
          ? "Đợi bé nấp nhé…"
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
}: Stage & { saved: Match; choose: (mode?: Activity, practice?: boolean) => void }) {
  const { g, update, meow, open, close, back } = useGame()
  const c = g.cat!
  const { mode, elapsed, score, practice } = saved
  const still = useStill()
  const coat = coatOf(c)
  const grown = c.stamps >= 14
  const modeled = !!paintModel
  const layout = useMemo(() => playLayout(roomWidth, grown, modeled), [roomWidth, grown, modeled])
  const bubbles = useMemo(() => bubbleLayout(layout), [layout])
  const trace = useRef<Trace>(undefined)
  const dirty = useRef(true)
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
  const [playing, setPlaying] = useState(!!practice && !elapsed)
  const [message, say] = useState("")
  const [canReplay, setCanReplay] = useState(false)
  const pressedPad = useRef(-1)
  const ended = endedMatch(saved)
  const events = rallyToday(g)
  const event = events.find((e) => e.mode === mode)
  const target = event?.done ? undefined : event?.target
  const next = ended && event?.done && !saved.report && events.find((e) => !e.done)
  const flags = c.house?.rally?.flags
  const won = flags?.at(-1)?.day === age(g) ? flagNames[flags.length - 1] : undefined
  const best = c.records?.[mode] ?? 0
  const cue = useRef(meow)
  const dropTrace = useCallback(() => {
    if (trace.current && !still) trace.current.cancelled = live.current.elapsed
    else trace.current = undefined
  }, [still])
  useEffect(() => {
    const abort = () => {
      if (drag.current === undefined) return
      drag.current = grip.current = nextWand.current = undefined
      dropTrace()
      dirty.current = true
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault()
        if (drag.current !== undefined) abort()
        else if (!e.repeat) back()
      }
    }
    window.addEventListener("keydown", escape)
    window.addEventListener("resize", abort)
    return () => {
      window.removeEventListener("keydown", escape)
      window.removeEventListener("resize", abort)
    }
  }, [back, dropTrace])
  useLayoutEffect(() => {
    cue.current = meow
  }, [meow])
  useLayoutEffect(() => {
    const pet = stage.current!
    draw.current = makeBoard(canvas.current!.getContext("2d")!, pet, coat, layout, c.house?.look)
    draw.current(live.current, still)
    cursor.current = grip.current = drag.current = nextWand.current = trace.current = undefined
    dirty.current = true
    return () => {
      pet.style.removeProperty("transform")
      pet.style.removeProperty("clip-path")
      pet.parentElement?.style.removeProperty("--shadow")
    }
  }, [stage, layout, coat, still, c.house?.look])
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
      if (!document.hidden)
        draw.current!(live.current, false, { idleTime: performance.now() - start })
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
    const label = activities[m.mode][0] + (m.practice ? " · Tập" : " · Thi")
    field.current?.focus({ preventScroll: true })
    let last = performance.now()
    let lastScore = m.score,
      lastText = "",
      lastStep = saveStep(m)
    let lastPhase: Match["phase"] | undefined
    let lastConnected = m.connected
    let lastCue: number | undefined
    const save = () => update((s) => checkpoint(s, m))
    let stopped = false
    function frame(now = performance.now(), pausing = false) {
      if (stopped) return
      now = Math.max(now, last)
      tick(m, now - last)
      last = now
      if (grip.current?.cancel && m.elapsed - grip.current.cancel.time >= 225)
        grip.current = undefined
      if (!still && timeBar.current)
        timeBar.current.style.transform = "scaleX(" + (1 - m.elapsed / duration) + ")"
      // Finish the current leap, then chase the latest drag without losing it.
      if (nextWand.current && m.phase === "ready") {
        aim(m, nextWand.current, still)
        nextWand.current = undefined
      }
      if (trace.current?.cancelled !== undefined && m.elapsed - trace.current.cancelled >= 180)
        trace.current = undefined
      // Refresh the caption on landings, not on every frame of a jump.
      const cueIndex =
        m.mode === "steps" ? (showing(m) ? landing(m) : 10 + (m.steps ?? 0)) : undefined
      const text =
        lastPhase !== m.phase ||
        lastConnected !== m.connected ||
        m.mode === "boxes" ||
        cueIndex !== lastCue
          ? prompt(m, still, target)
          : lastText
      lastConnected = m.connected
      lastCue = cueIndex
      // A still board only changes on input, a phase/cue transition or the end buzzer.
      if (!still || dirty.current || lastPhase !== m.phase || text !== lastText || endedMatch(m)) {
        draw.current!(m, still, {
          grip: grip.current,
          held: drag.current !== undefined,
          pad: pressedPad.current,
          cursor: cursor.current,
          nextWand: nextWand.current,
          trace: trace.current,
        })
        dirty.current = false
        lastPhase = m.phase
      }
      if (text !== lastText) {
        say(text)
        if (m.mode === "steps") setCanReplay(m.phase === "ready" && !showing(m))
        lastText = text
      }
      const step = saveStep(m)
      if (lastScore !== m.score || step !== lastStep || endedMatch(m) || pausing) {
        if (lastScore !== m.score) cue.current("happy")
        lastScore = m.score
        lastStep = step
        save()
      }
      if (endedMatch(m)) {
        stopped = true
        setPlaying(false)
      }
    }
    const pause = () => {
      if (stopped) return
      grip.current = drag.current = trace.current = nextWand.current = undefined
      frame(performance.now(), true)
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
      if (now - last >= 9.5) {
        frame(now)
        roundProbe?.(label, now)
      }
      if (!stopped) id = requestAnimationFrame(animate)
    }
    id = smooth ? requestAnimationFrame(animate) : window.setInterval(frame, 40)
    document.addEventListener("visibilitychange", hidden)
    window.addEventListener("pagehide", pause)
    frame()
    return () => {
      if (smooth) {
        cancelAnimationFrame(id)
        roundProbe?.(label)
      } else window.clearInterval(id)
      document.removeEventListener("visibilitychange", hidden)
      window.removeEventListener("pagehide", pause)
      if (!stopped) save()
      drag.current = grip.current = cursor.current = nextWand.current = trace.current = undefined
    }
  }, [playing, still, update, target])

  const commit = (count: number) => {
    const m = live.current
    if (!connectBubbles(m, count)) return
    // The normal score checkpoint handles a finished chain.
    if (m.connected) update((s) => checkpoint(s, m))
  }
  const padUnder = (p: Point) => {
    const [x, y] = layout.input("steps", p)!
    return padIndex(x, y)
  }
  const attempt = (p: Point) => {
    dirty.current = true
    const m = live.current
    if (mode === "bubbles") {
      const step = startTrace(m, bubbles, p)
      if (step) commit(step.count)
      return
    }
    if (mode === "ball") return rollBall(m, layout, p, still)
    const target = layout.input(mode, p)
    const ready = m.phase === "ready"
    const previousSteps = m.steps
    aim(m, target, still)
    if (mode === "steps" && m.phase === "ready" && m.steps !== previousSteps)
      update((s) => checkpoint(s, m))
    if (mode === "wand" && target) {
      const [x, y] = wandTarget(target)
      nextWand.current = x === m.x && y === m.y ? undefined : [x, y]
      if (ready && m.phase === "flight" && still)
        draw.current?.(m, still, { cursor: cursor.current, held: drag.current !== undefined })
    }
  }
  const release = (e: PointerEvent<HTMLButtonElement>) => {
    dirty.current = true
    if (drag.current === e.pointerId) area.current = drag.current = grip.current = undefined
  }
  const cancel = (e: PointerEvent<HTMLButtonElement>) => {
    if (drag.current !== e.pointerId) return
    nextWand.current = undefined
    dropTrace()
    const ball = grip.current
    release(e)
    if (ball && !still) {
      ball.cancel = { time: live.current.elapsed, x: ball.x, y: ball.y }
      ball.target = undefined
      grip.current = ball
    }
  }
  const named = mode === "fish" ? fishName(c) : undefined
  const locked =
    mode === "lights" && !practice && !elapsed && !available(mode, new Date().getHours())
  const paused = !playing && !ended && (!!practice || elapsed > 0)
  const caption = ended
    ? (saved.record ? "Kỷ lục mới!" : score ? "Giỏi lắm!" : "Thử lại nhé!") +
      " · " +
      score +
      " điểm"
    : locked
      ? "Đom đóm xuất hiện từ 19 giờ đến trước 6 giờ."
      : paused
        ? practice
          ? "Đang tập · Không tính kỷ lục"
          : "Đã tạm dừng · Còn " + Math.ceil((duration - elapsed) / 1000) + " giây"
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
          {practice ? (
            <span className="accent">Tập thử</span>
          ) : (
            <span className={duration - elapsed <= 5000 ? "accent" : ""}>
              <Timer size={21} /> {Math.ceil((duration - elapsed) / 1000)}s
            </span>
          )}
          <span className="points" key={score} data-hit={score || undefined}>
            <PawPrint size={21} />
            {score} điểm
          </span>
          {!practice && (
            <span title={"Kỷ lục " + best}>
              <Trophy size={22} fill="#ffcf48" />
              <span className="record-label">Kỷ lục </span>
              {best}
            </span>
          )}
        </div>
        {!practice && (
          <i aria-hidden>
            <i ref={timeBar} style={{ transform: "scaleX(" + (1 - elapsed / duration) + ")" }} />
          </i>
        )}
      </div>
      <button
        className="play-board"
        ref={field}
        disabled={!playing}
        aria-label={
          activities[mode][0] +
          (mode === "bubbles"
            ? ". Nhấn lần lượt các phím số từ 1 hoặc dùng mũi tên và Enter."
            : mode === "steps"
              ? ". Nhấn 1, 2, 3 để chọn đệm hoặc dùng mũi tên và Enter."
              : ". Dùng phím mũi tên để nhắm, nhấn Enter để chơi.")
        }
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (!playing || !e.isPrimary || e.button !== 0 || drag.current !== undefined) return
          if (mode === "ball" && live.current.phase !== "ready") return
          e.currentTarget.setPointerCapture(e.pointerId)
          cursor.current = undefined
          drag.current = e.pointerId
          area.current = e.currentTarget.getBoundingClientRect()
          const p = point(e, roomWidth, area.current)
          dirty.current = true
          if (mode === "bubbles") trace.current = startTrace(live.current, bubbles, p)
          else if (mode === "ball") grip.current = grabBall(layout, p, e.timeStamp)
          else if (mode === "steps") pressedPad.current = canReplay ? padUnder(p) : -1
          else attempt(p)
        }}
        onPointerMove={(e) => {
          if (drag.current !== e.pointerId || !e.currentTarget.hasPointerCapture(e.pointerId))
            return
          const p = point(e, roomWidth, area.current!)
          dirty.current = true
          if (mode === "steps" && pressedPad.current !== padUnder(p)) pressedPad.current = -1
          if (trace.current) extendTrace(live.current, bubbles, trace.current, p)
          if (grip.current) pullBall(layout, grip.current, p, e.timeStamp)
          if (mode === "wand" || mode === "lights") attempt(p)
        }}
        onPointerUp={(e) => {
          if (drag.current !== e.pointerId) return
          if (mode === "steps" && pressedPad.current >= 0) {
            const p = point(e, roomWidth, area.current!)
            if (pressedPad.current === padUnder(p)) attempt(p)
          }
          if (trace.current) {
            const p = point(e, roomWidth, area.current!)
            const count = endTrace(live.current, bubbles, trace.current, p)
            if (count === undefined) dropTrace()
            else {
              trace.current = undefined
              commit(count)
            }
          }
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
          if (drag.current !== undefined) return
          if (
            (mode === "bubbles" || mode === "steps") &&
            (mode === "steps" ? /^[1-3]$/ : /^[1-4]$/).test(e.key) &&
            !e.metaKey &&
            !e.ctrlKey &&
            !e.altKey
          ) {
            e.preventDefault()
            if (!e.repeat) {
              cursor.current = undefined
              const i = Number(e.key) - 1
              attempt(
                mode === "steps"
                  ? [layout.xAt(padX(i)), layout.toyY(padY)]
                  : bubbles.at(live.current, i),
              )
            }
            return
          }
          if (e.key.startsWith("Arrow")) {
            dirty.current = true
            e.preventDefault()
            const dx = Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft")
            const dy = Number(e.key === "ArrowDown") - Number(e.key === "ArrowUp")
            if (mode === "bubbles") {
              const slot = cursor.current ? bubbles.slot(x, y) : 0
              const col = dx ? Number(dx > 0) : slot % 2
              const row = dy ? Number(dy > 0) : Math.floor(slot / 2)
              cursor.current = bubbles.corners[row * 2 + col]
              return
            }
            if (mode === "boxes" || mode === "fish" || mode === "steps") {
              const slot = Math.round((layout.fieldX(x) - 44) / 76)
              cursor.current = [
                layout.xAt(boxX(Math.max(0, Math.min(2, slot + dx)))),
                mode === "steps"
                  ? layout.toyY(padY)
                  : mode === "fish"
                    ? layout.toyY(fishY)
                    : pawsY - 16 * layout.boxScale,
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
            attempt(
              cursor.current ??
                (mode === "bubbles"
                  ? bubbles.corners[0]
                  : [
                      layout.centre,
                      mode === "steps"
                        ? layout.toyY(padY)
                        : mode === "fish"
                          ? layout.toyY(fishY)
                          : 145,
                    ]),
            )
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
            {!playing && !practice && !locked && event && (
              <small className="accent">
                {!event.done
                  ? "Hội chân mèo · Cần " + event.target + " điểm"
                  : next
                    ? "Tiếp theo · " + activities[next.mode][0]
                    : won
                      ? "Cờ " + won + " đã vào Album"
                      : "Đã đạt mốc trò này"}
              </small>
            )}
            {ended && (saved.bestStreak ?? 0) >= 2 && (
              <small>Chuỗi dài nhất · {saved.bestStreak} lần</small>
            )}
            {ended && saved.prize && <small>{saved.prize}</small>}
          </div>
        </div>
        <Actions>
          {playing ? (
            <>
              {mode === "steps" && (
                <button
                  className="soft"
                  disabled={!canReplay}
                  onClick={() => {
                    const m = live.current
                    if (!replaySteps(m)) return
                    cursor.current = undefined
                    update((s) => checkpoint(s, m))
                    field.current?.focus({ preventScroll: true })
                  }}
                >
                  Xem lại
                </button>
              )}
              <button className="soft" onClick={() => setPlaying(false)}>
                <Pause size={18} />
                Tạm dừng
              </button>
            </>
          ) : (
            <>
              <button className="soft" onClick={() => choose()}>
                <Dices size={21} />
                {practice ? "Dừng tập" : paused ? "Bỏ lượt" : "Đổi trò"}
              </button>
              {!paused && !ended && !locked && (
                <button
                  className="soft"
                  aria-description="Tập không giới hạn giờ, không tính kỷ lục hay phần thưởng"
                  onClick={() => choose(mode, true)}
                >
                  Tập thử
                </button>
              )}
              {practice && available(mode, new Date().getHours()) && (
                <button className="soft" onClick={() => choose(mode)}>
                  Thi 20s
                </button>
              )}
              {next && (
                <button
                  className="soft"
                  aria-description={activities[next.mode][0]}
                  onClick={() => choose(next.mode)}
                >
                  Trò tiếp
                </button>
              )}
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
                    if (practice || elapsed || available(mode, new Date().getHours()))
                      setPlaying(true)
                  }}
                >
                  <Start size={19} />
                  {paused ? "Tiếp tục" : "Bắt đầu"}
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
  bubbles: "Vuốt theo thứ tự",
  steps: "Nhớ bước nhảy",
}

export default function PlayRoom(stage: Stage) {
  const game = useGame()
  const { g, update, back, open } = game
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
  const choose = (mode?: Activity, practice = false) => {
    if (mode && !available(mode, new Date().getHours())) return
    update((s) => {
      if (!mode) delete s.cat!.match
      else {
        const m: Match = newMatch(mode)
        if (practice) m.practice = true
        s.cat!.match = m
      }
    })
  }
  if (c.match)
    return (
      <Round
        key={c.match.mode + c.match.seed + !!c.match.practice}
        saved={c.match}
        choose={choose}
        {...stage}
      />
    )
  const events = rallyToday(g)
  const complete = events.filter((e) => e.done).length
  const days = c.house?.rally?.days ?? 0
  const flags = c.house?.rally?.flags.length ?? 0
  return (
    <Sheet title="Trò chơi cùng bé">
      <div className="rally-heading">
        <div>
          <b>Hội chân mèo · {complete}/2</b>
          <small>
            {complete === 2 ? c.name + " đã thắng cả hai trò!" : "Đạt mốc ở hai trò có cờ."}
          </small>
        </div>
        {flags ? (
          <button aria-label="Xem cờ trong Album" onClick={() => openAlbum(game)}>
            {flagNames.slice(0, flags).map((name, i) => (
              <Pennant key={name} index={i} />
            ))}
            <ChevronRight size={17} />
          </button>
        ) : (
          <Pennant index={0} />
        )}
      </div>
      <div className="game-shelf">
        {games.map((mode) => {
          const locked = !available(mode, hour)
          const event = events.find((e) => e.mode === mode)
          const goal = event && (event.done ? "Đã đạt" : event.target + " điểm")
          return (
            <button
              key={mode}
              disabled={locked}
              aria-label={activities[mode][0]}
              aria-description={
                locked
                  ? "Mở từ 19 giờ đến trước 6 giờ"
                  : activities[mode][1] + (goal ? " Hội chân mèo · " + goal : "")
              }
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
              {event ? (
                <span className="rally-goal">
                  {event.done ? (
                    <Check size={18} />
                  ) : (
                    <Pennant index={Math.min(flags, flagDays.length - 1)} />
                  )}
                  {goal}
                </span>
              ) : (
                !locked && <ChevronRight size={20} />
              )}
            </button>
          )
        })}
      </div>
      <small className="center">
        {flags < flagDays.length
          ? "Cờ " + flagNames[flags] + " · " + days + "/" + flagDays[flags] + " ngày thắng"
          : days + " ngày thắng"}
        {" · "}
        {c.tasks.includes("play") ? "Bé đã chơi" : "1 điểm để bé vui"}
      </small>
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
