import {
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"
import { coatOf } from "./coats"
import { Actions, CatImage, RoomPainter, Sheet, useGame } from "./shared"
import { CloudMoonRain, Heart, PawPrint, Trophy } from "./icons"
import { sky } from "./room"
import { age } from "./game"
import {
  cueMatches,
  cueRotation,
  goal,
  learned,
  levelOf,
  names,
  nextRain,
  practice,
  rainyInvitation,
  selectTrick,
  startRain,
  tricks,
  type Trick,
} from "./skills"
import { TrickCat } from "./TrickCat"
import { drawPracticeRoom } from "./trainingArt"
import "./training.css"

const cues = {
  five: [
    "Đưa tay",
    "Chạm vào tranh để đập tay với bé.",
    "Bé chỉ ngửi tay bạn. Thử lại nhé!",
    "Nhấc được chân rồi! Cao thêm tí nữa…",
    "Bốp! Hai bàn tay chạm nhau rồi!",
  ],
  turn: [
    "Ra hiệu xoay",
    "Vẽ một vòng quanh bé.",
    "Ơ, bé đi thẳng luôn rồi!",
    "Bé quay được nửa vòng rồi dừng lại!",
    "Tròn một vòng, đuôi còn vẫy nữa!",
  ],
  down: [
    "Hạ tay",
    "Vuốt từ đầu bé xuống thảm.",
    "Bé lăn ra khoe bụng mất rồi!",
    "Hai chân đã duỗi. Bé còn ngẩng đầu ngó bạn.",
    "Nằm gọn trên thảm, hai chân xinh xinh!",
  ],
  pretend: [
    "Nói khẽ",
    "Chạm và giữ trên tranh một chút.",
    "Suỵt… Bé lại vẫy chân chào bạn!",
    "Vừa nhắm mắt đã hé ra nhìn lén!",
    "Khò khò… Suýt nữa thì mình tin bé ngủ thật!",
  ],
}

function Mat({ rain, print, children }: { rain: boolean; print: boolean; children: ReactNode }) {
  const scene = useRef<HTMLCanvasElement>(null)
  const painter = useContext(RoomPainter)
  useLayoutEffect(() => {
    const ctx = scene.current!.getContext("2d")!
    if (painter?.paintRoom(ctx, print ? "pawprint" : "practice", 0, rain, 0, false)) return
    ctx.save()
    ctx.scale(ctx.canvas.width / 224, ctx.canvas.height / 128)
    drawPracticeRoom(ctx, rain, print)
    ctx.restore()
  }, [rain, print, painter])
  return (
    <span className="lesson-mat">
      <canvas aria-hidden ref={scene} width={painter ? 720 : 224} height={painter ? 432 : 128} />
      {rain && <span className="lesson-drizzle" aria-hidden />}
      {children}
    </span>
  )
}

function SceneInRain() {
  const { g, update, meow, back } = useGame()
  const c = g.cat!
  const step = c.lessons!.rain!
  const lines = [
    [
      "Mưa rơi lộp bộp như tối bạn nhặt được " +
        c.name +
        ". Nhưng có tiếng gì gõ vào kính từ bên trong…",
      "Mưa làm bạn nhớ những ngày đợi " + c.name + " về nhà. Hình như có ai gõ vào kính…",
      "Cơn mưa gợi nhớ hôm bạn đón " + c.name + " về. Cộc, cộc… Tiếng gõ phát ra từ trong nhà!",
    ][c.origin],
    "Trên kính mờ có dấu chân tí xíu. Hóa ra bé vẫn lén tập đập tay! Chạm vào chân bé nhé.",
    "Bốp! Lần này bé chủ động chạm vào tay bạn. Mai nắng lên, mình vẫn giữ một dấu chân trên ô cửa nhé.",
  ]
  const action = () => {
    if (step === 3) return back()
    update(nextRain)
    if (step === 2) meow("happy")
  }
  return (
    <Sheet title="Bí mật ngày mưa">
      <div className="lesson-story">
        <button
          className="rain-scene"
          aria-label={["Nhìn ra cửa sổ", "Chạm vào chân bé", "Cất kỷ niệm"][step - 1]}
          onClick={action}
        >
          <Mat rain print={step > 1}>
            {step === 1 ? (
              <CatImage animated coat={coatOf(c)} pose="peeking" />
            ) : (
              <TrickCat key={step} coat={coatOf(c)} trick="five" rank={step} />
            )}
          </Mat>
        </button>
        <p role="status">{lines[step - 1]}</p>
      </div>
      <Actions>
        <span className="lesson-count">
          <CloudMoonRain size={21} /> {step}/3
        </span>
        <button className="gold" onClick={action}>
          {["Ghé nhìn", "Đập tay", "Khép lại"][step - 1]}
        </button>
      </Actions>
    </Sheet>
  )
}

function Lessons() {
  const { g, meow, update, open } = useGame()
  const c = g.cat!
  const selected = c.lessons?.choice ?? "five"
  const level = levelOf(c, selected)
  const cue = cues[selected]
  const [response, show] = useState<{ rank: number; at: number; direction: number }>()
  const [miss, setMiss] = useState(false)
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    if (!response) return
    const timer = window.setTimeout(() => setBusy(false), response.rank === goal ? 1550 : 1100)
    return () => clearTimeout(timer)
  }, [response])
  const trail = useRef<HTMLCanvasElement>(null)
  const pointer = useRef<{ id: number; at: number; points: [number, number][]; rect: DOMRect }>(
    undefined,
  )
  const invitation = rainyInvitation(g)
  function tryCue(direction = 1) {
    const now = performance.now()
    if (busy) return
    let rank: number | undefined
    update((s) => {
      rank = practice(s, selected)
    })
    if (!rank) return
    show({ rank, at: now, direction })
    setBusy(true)
    setMiss(false)
    if (rank === goal) meow("happy")
    else if (rank === 1) meow("normal")
  }
  function trace(e: PointerEvent<HTMLButtonElement>) {
    const drag = pointer.current
    if (!drag || e.pointerId !== drag.id) return
    const { rect, points } = drag
    const x = Math.round((224 * (e.clientX - rect.left)) / rect.width)
    const y = Math.round((128 * (e.clientY - rect.top)) / rect.height)
    const last = points.at(-1)
    if (last && Math.hypot(x - last[0], y - last[1]) < 2) return
    points.push([x, y])
    if (points.length > 512) points.shift()
    const pen = trail.current!.getContext("2d")!
    if (last) {
      pen.beginPath()
      pen.lineCap = "round"
      pen.moveTo(last[0], last[1])
      pen.lineTo(x, y)
      pen.lineWidth = 5
      pen.strokeStyle = "#824044"
      pen.stroke()
      pen.lineWidth = 3
      pen.strokeStyle = "#ffe76c"
      pen.stroke()
      return
    }
    pen.fillStyle = "#824044"
    pen.fillRect(x - 2, y - 2, 5, 5)
    pen.fillStyle = "#ffe76c"
    pen.fillRect(x - 1, y - 1, 3, 3)
  }
  function clear() {
    pointer.current = undefined
    trail.current?.getContext("2d")?.clearRect(0, 0, 224, 128)
  }
  useEffect(() => {
    const cancel = () => {
      if (pointer.current) clear()
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && pointer.current) {
        e.preventDefault()
        clear()
      }
    }
    window.addEventListener("keydown", escape)
    document.addEventListener("visibilitychange", cancel)
    window.addEventListener("resize", cancel)
    window.addEventListener("blur", cancel)
    return () => {
      window.removeEventListener("keydown", escape)
      document.removeEventListener("visibilitychange", cancel)
      window.removeEventListener("resize", cancel)
      window.removeEventListener("blur", cancel)
    }
  }, [])
  function choose(t: Trick) {
    if (t === selected) return
    clear()
    setMiss(false)
    setBusy(false)
    show(undefined)
    update((s) => selectTrick(s.cat!, t))
  }
  const coat = coatOf(c)
  return (
    <Sheet title={"Dạy " + c.name}>
      <div className="lesson">
        <div className="lesson-view">
          <button
            className="lesson-field"
            aria-disabled={busy}
            aria-label={cue[1]}
            onContextMenu={(e) => e.preventDefault()}
            onPointerDown={(e) => {
              if (busy || !e.isPrimary || e.button !== 0 || pointer.current) return
              e.currentTarget.setPointerCapture(e.pointerId)
              pointer.current = {
                id: e.pointerId,
                at: performance.now(),
                points: [],
                rect: e.currentTarget.getBoundingClientRect(),
              }
              trace(e)
            }}
            onPointerMove={trace}
            onPointerCancel={(e) => {
              if (pointer.current?.id === e.pointerId) clear()
            }}
            onPointerUp={(e) => {
              const d = pointer.current
              if (!d || d.id !== e.pointerId) return
              trace(e)
              clear()
              if (cueMatches(selected, d.points, performance.now() - d.at))
                tryCue(selected === "turn" && cueRotation(d.points) > 0 ? -1 : 1)
              else setMiss(true)
            }}
            onLostPointerCapture={(e) => {
              if (pointer.current?.id === e.pointerId) clear()
            }}
            onClick={(e) => {
              if (e.detail === 0) tryCue()
            }}
          >
            <Mat rain={sky(age(g), 12).rain} print={!!c.lessons?.keepsake}>
              {response ? (
                <TrickCat
                  key={response.at}
                  coat={coat}
                  trick={selected}
                  rank={response.rank}
                  direction={response.direction}
                />
              ) : (
                <CatImage animated coat={coat} pose="normal" accessory={c.house?.look} />
              )}
              <canvas ref={trail} className="lesson-trail" width="224" height="128" aria-hidden />
            </Mat>
          </button>
          <div className="lesson-hint" role="status">
            {miss ? "Thử lại nhé! " + cue[1] : response ? cue[response.rank + 1] : cue[1]}
          </div>
        </div>
        <div className="lesson-choices" role="group" aria-label="Chọn kỹ năng">
          {tricks.map((t) => {
            const n = levelOf(c, t)
            return (
              <button
                key={t}
                aria-pressed={selected === t}
                aria-label={names[t] + ", " + n + "/" + goal}
                className="soft"
                onClick={() => choose(t)}
              >
                {names[t]}
                <span aria-hidden>
                  {[1, 2, 3].map((i) => (
                    <PawPrint key={i} size={16} className={i <= n ? "earned" : ""} />
                  ))}
                </span>
              </button>
            )
          })}
        </div>
        {invitation && (
          <button
            className="lesson-letter"
            onClick={() => {
              update(startRain)
              open("rainPaw")
            }}
          >
            <CloudMoonRain size={22} /> Bí mật ngày mưa ›
          </button>
        )}
      </div>
      <Actions>
        <span className="lesson-count">
          <Trophy size={20} fill="#ffce54" /> {learned(c).length}/4 trò
        </span>
        <button className="gold" aria-disabled={busy} onClick={() => tryCue()}>
          {busy ? (
            "Chờ bé…"
          ) : level === goal ? (
            <>
              <Heart size={19} fill="#e15751" />
              Diễn lại
            </>
          ) : (
            cue[0]
          )}
        </button>
      </Actions>
    </Sheet>
  )
}

export default function Training() {
  const { panel } = useGame()
  return panel === "rainPaw" ? <SceneInRain /> : <Lessons />
}
