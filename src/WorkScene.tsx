import { useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import { coatOf, coats } from "./coats"
import type { Shift } from "./game"
import { Heart } from "./icons"
import { drawProp, modelSprite } from "./pixels"
import { CatImage, useGame, useSets } from "./shared"
import { brushes, laneAt, workPace } from "./shift"
import { orderNames as menu, patrons } from "./regulars"
import { paintTool, tools, workplace, type Tool } from "./workArt"

const favors = ["Chơi cùng bé", "Để bé ngủ", "Cho ăn"]
const needs = ["Khay cát bẩn", "Bát thức ăn trống", "Chén nước cạn"]
const names = ["Mây", "Tép", "Nếp"]
const residents = ["grey", "ginger", "white"] as const
const lanes = ["Trái", "Giữa", "Phải"]

export const hints = [
  "Kéo món khách gọi lên đĩa, hoặc chạm món để phục vụ.",
  "Nhìn dáng bé rồi kéo món phù hợp đến bên bé. Có thể chạm để chọn.",
  "Giữ và rê miếng bọt biển qua từng chùm bong bóng, hoặc chạm vào bọt.",
  "Chờ bé mở mắt. Chạm ống kính hoặc bấm chụp trước khi bé ngủ gật.",
  "Kéo xe sang làn có đồng cá rồi thả. Cũng có thể chạm làn đường để tránh vũng nước.",
  "Nhìn dụng cụ trong tay. Kéo tới đúng chuồng, hoặc chạm vào bé cần giúp.",
]
const cheers = ["Ngon quá!", "Đúng ý bé!", "Sạch bong!", "Đẹp quá!", "Giao kịp rồi!", "Bé cảm ơn!"]
const missed = [
  "Nhầm món rồi",
  "Bé lắc đầu",
  "",
  "Bé nhắm mắt rồi",
  "Ướt chân rồi",
  "Nhầm chuồng rồi",
]
const chores = ["Dọn cát", "Cho ăn", "Thêm nước"]

function Prop({ tool }: { tool: Tool }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const size = modelSprite ? 112 : 32
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(size / 32, 0, 0, size / 32, 0, 0)
    const name = tool === "yarn" ? "ball" : tool === "bed" ? "basket" : tool
    if (!drawProp(ctx, name, 32, 32)) paintTool(ctx, tool)
  }, [tool, size])
  return (
    <canvas
      aria-hidden
      ref={ref}
      width={size}
      height={size}
      className="work-prop"
      data-tool={tool}
    />
  )
}

function Scenery({ job, front = false }: { job: number; front?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const sets = useSets()
  useLayoutEffect(
    () => (sets?.work ?? workplace)(ref.current!.getContext("2d")!, job, front),
    [job, front, sets],
  )
  return (
    <canvas
      ref={ref}
      width={sets ? 576 : 192}
      height={sets ? 312 : 104}
      aria-hidden
      className="work-scenery"
    />
  )
}

function position(i: number) {
  return 18.75 + 31.25 * i + "%"
}

function bubble(seed: number) {
  return { left: 28 + 22 * (seed % 3) + "%", top: 28 + 13 * Math.floor(seed / 3) + "%" }
}

type Move = {
  id: number
  slot: number
  x: number
  y: number
  moved: boolean
  round: number
  startX: number
  startY: number
  bounds: DOMRect
  spot?: DOMRect
}
export type Hit = { good: boolean; slot: number; seed: number; round: number; visitor?: string }
type Props = {
  job: number
  shift?: Shift
  previewGuest?: number
  running?: boolean
  feedback?: Hit
  hit?: (good: boolean, slot: number) => void
}

export function WorkScene({ job, shift, running = false, feedback, hit, previewGuest }: Props) {
  const { g } = useGame()
  const guest = shift?.served ? undefined : (shift?.guest ?? previewGuest)
  const regular = guest === undefined ? undefined : patrons[guest]
  const seed = regular?.order ?? shift?.seed ?? job,
    round = shift?.round ?? 1
  const target = seed % 3
  const stage = useRef<HTMLDivElement>(null)
  const motion = useRef<Move>(undefined)
  const [held, hold] = useState<number>()
  const [landing, land] = useState<{ tool: Tool; delivered: boolean }>()
  const skipClick = useRef(false)
  const score = shift?.score ?? 0
  const reduce = !g.motion || matchMedia("(prefers-reduced-motion: reduce)").matches
  useLayoutEffect(() => {
    if (!running) return
    const cancel = () => {
      land(undefined)
      if (!motion.current) return
      motion.current = undefined
      skipClick.current = true
      hold(undefined)
    }
    window.addEventListener("resize", cancel)
    return () => window.removeEventListener("resize", cancel)
  }, [running])
  const spa = job === 2,
    road = job === 4,
    shelter = job === 5
  const awake = job !== 3 || round % 2 === 1
  const needAt = (slot: number) => (slot + Math.floor(seed / 3)) % 3
  const good = feedback?.good
  const who =
    regular?.coat ?? (job === 1 || spa ? patrons[job].coat : coats[(seed + round) % coats.length])
  const choice = job === 0 ? menu : favors
  const toolFor = (slot: number) => tools[(job === 1 ? 3 : 0) + slot]
  const heldTool = spa ? "sponge" : shelter ? tools[6 + target] : toolFor(held ?? 0)
  const prompt = [
    (regular?.name ?? "Khách") + " gọi " + menu[target].toLowerCase(),
    ["Bé giơ chân đòi chơi", "Bé cuộn tròn ngái ngủ", "Bụng bé réo rồi"][target],
    "Chà những chùm bọt",
    awake ? "Bé mở mắt rồi!" : "Suỵt… bé ngủ gật",
    "Giao pate theo đồng cá",
    chores[target] + " cho bé nào?",
  ][job]

  function choose(slot: number) {
    if (!running || !hit) return
    const correct = spa || (job === 3 ? awake : shelter ? needAt(slot) === target : slot === target)
    hit(correct, slot)
  }
  function tap(e: React.MouseEvent, slot: number) {
    if (e.detail === 0 || !skipClick.current) choose(slot)
    skipClick.current = false
  }
  function press(e: PointerEvent<HTMLElement>, slot: number) {
    if (!running || motion.current || !e.isPrimary || e.button !== 0) return
    skipClick.current = false
    land(undefined)
    e.currentTarget.setPointerCapture(e.pointerId)
    motion.current = {
      id: e.pointerId,
      slot,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      moved: false,
      round,
      bounds: stage.current!.getBoundingClientRect(),
    }
    if (spa && e.currentTarget === stage.current) drag(e)
  }
  function drag(e: PointerEvent<HTMLElement>) {
    const move = motion.current,
      field = stage.current
    if (!field || move?.id !== e.pointerId) return
    if (!move.moved && !spa && Math.hypot(e.clientX - move.x, e.clientY - move.y) < 5) return
    if (!move.moved) {
      move.moved = true
      hold(move.slot)
    }
    const rect = move.bounds
    // Measure a bubble once, before writing the new grip position.
    if (spa && move.round === round && !move.spot)
      move.spot = field.querySelector(".soap-target")!.getBoundingClientRect()
    const x = e.clientX - rect.left,
      y = e.clientY - rect.top
    field.style.setProperty("--grab-x", x + "px")
    field.style.setProperty("--grab-y", y + "px")
    if (road) {
      field.style.setProperty(
        "--bike-x",
        ((Math.max(0.17, Math.min(0.83, x / rect.width)) - 0.5) * 100) / 0.21 + "%",
      )
      field.style.setProperty(
        "--lean",
        Math.max(-12, Math.min(12, (e.clientX - move.x) * 0.65)) + "deg",
      )
    }
    if (move.spot) {
      const spot = move.spot
      if (
        brushes(
          move.x,
          move.y,
          e.clientX,
          e.clientY,
          spot.x + spot.width / 2,
          spot.y + spot.height / 2,
          spot.width * 0.55,
        )
      ) {
        move.spot = undefined
        move.round++
        choose(0)
      }
    }
    move.x = e.clientX
    move.y = e.clientY
  }
  function release(e: PointerEvent<HTMLElement>) {
    const move = motion.current,
      field = stage.current
    if (!move || move.id !== e.pointerId || !field) return
    motion.current = undefined
    hold(undefined)
    skipClick.current = move.moved
    if (!move.moved) return
    const rect = move.bounds
    const slot = laneAt(e.clientX - rect.left, rect.width)
    const x = (e.clientX - rect.left) / rect.width,
      y = (e.clientY - rect.top) / rect.height
    const delivered =
      e.type === "pointerup" &&
      move.round === round &&
      !spa &&
      slot !== undefined &&
      y >= 0 &&
      y <= 1 &&
      (road || shelter || (Math.abs(x - 0.5) <= 0.26 && (job === 0 ? y > 0.59 : y < 0.91)))
    if (!road && !reduce) {
      field.style.setProperty("--start-x", move.startX - rect.left + "px")
      field.style.setProperty("--start-y", move.startY - rect.top + "px")
      land({ tool: heldTool, delivered })
    }
    if (delivered) choose(road || shelter ? slot : move.slot)
  }
  const handlers = {
    onPointerMove: drag,
    onPointerUp: release,
    onPointerCancel: release,
    onLostPointerCapture: release,
  }
  const underWay = running && held !== undefined
  const result = feedback && feedback.round + 1 === round ? feedback : undefined
  const moving = road && underWay
  const coat = job === 3 && g.cat ? coatOf(g.cat) : who
  const pose =
    job === 3
      ? awake
        ? "normal"
        : "sleeping"
      : job === 1
        ? (["bat", "sleeping", "hungry"] as const)[target]
        : good
          ? "happy"
          : "normal"
  const place = road ? (feedback?.slot ?? 1) : 1
  return (
    <>
      <div
        className={"work-scene scene-" + job + (running ? " live" : "") + (underWay ? " held" : "")}
        ref={stage}
        {...(spa && running
          ? { ...handlers, onPointerDown: (e: PointerEvent<HTMLDivElement>) => press(e, 0) }
          : {})}
      >
        <Scenery job={job} />
        {road ? (
          <div className="courier">
            <div className="road-stripes" />
            {[0, 1, 2].map((i) => (
              <div
                key={round + ":" + i}
                className="lane-object"
                style={{
                  left: position(i),
                  animationDuration: workPace(job, round, score) + "ms",
                }}
              >
                <Prop tool={target === i ? "fish" : "puddle"} />
              </div>
            ))}
            <div
              className="scooter"
              style={{
                transform: moving
                  ? "translateX(var(--bike-x))" + (reduce ? "" : " rotate(var(--lean))")
                  : "translateX(" + ((place - 1) * 31.25) / 0.21 + "%)",
              }}
            >
              <CatImage coat={g.cat ? coatOf(g.cat) : "calico"} pose="portrait" />
              <Prop tool="bike" />
            </div>
          </div>
        ) : shelter ? (
          names.map((name, i) => (
            <div key={name} className="rescue-pen" style={{ left: position(i) }}>
              <CatImage
                coat={residents[i]}
                animated={running}
                pose={
                  good && feedback.slot === i
                    ? "happy"
                    : (["sulking", "hungry", "normal"] as const)[needAt(i)]
                }
              />
              <Prop tool={tools[6 + needAt(i)]} />
            </div>
          ))
        ) : (
          <CatImage coat={coat} pose={pose} animated={running && job !== 3} className="work-pet" />
        )}
        {(job === 0 || spa || job === 3) && <Scenery job={job} front />}
        {job === 0 && (
          <div className="order-icon">
            <Prop tool={tools[target]} />
          </div>
        )}
        {regular && shift && (
          <span className="visitor-name">
            <Heart size={16} />
            {regular.name}
          </span>
        )}
        {job === 0 && underWay && <span className="plate-target" aria-hidden />}
        {job === 0 && result?.good && (
          <div key={"serve" + round} className="served">
            <Prop tool={tools[result.slot]} />
          </div>
        )}
        {job === 1 && (
          <div className="cushion">
            <Prop tool={tools[3 + target]} />
          </div>
        )}
        {spa &&
          (running ? (
            <button
              className="soap-target"
              aria-label="Chà bọt"
              style={bubble(seed)}
              onClick={(e) => tap(e, 0)}
            >
              <Prop tool="foam" />
            </button>
          ) : (
            <span className="soap-target" style={bubble(seed)}>
              <Prop tool="foam" />
            </span>
          ))}
        {spa && !underWay && result && (
          <span key={"wash" + round} className="scrub" style={bubble(result.seed)}>
            <Prop tool="sponge" />
          </span>
        )}
        {job === 3 && <span className={"finder" + (awake ? " ready-shot" : "")} />}
        {job === 3 && result?.good && (
          <span key={"photo" + round} className="snapshot">
            <CatImage pose="normal" coat={coat} />
          </span>
        )}
        {running &&
          (road || shelter) &&
          [0, 1, 2].map((i) => (
            <button
              className="work-zone"
              key={i}
              style={{ left: position(i) }}
              aria-label={
                road
                  ? lanes[i] + (target === i ? " · Đồng cá" : " · Vũng nước")
                  : names[i] + " · " + needs[needAt(i)]
              }
              onPointerDown={(e) => {
                if (road) press(e, i)
                else skipClick.current = false
              }}
              {...(road ? handlers : {})}
              onClick={(e) => tap(e, i)}
            >
              <span>{road ? lanes[i] : names[i]}</span>
            </button>
          ))}
        {running && job === 3 && (
          <button className="lens" aria-label="Chạm ống kính" onClick={() => choose(0)} />
        )}
        {result && (
          <div
            key={round}
            aria-hidden
            className={"work-hit " + (good ? "right" : "wrong")}
            style={
              spa ? bubble(result.seed) : road || shelter ? { left: position(result.slot) } : {}
            }
          >
            {good ? (
              <>
                <Heart fill="#f75d59" /> +1
              </>
            ) : (
              "−1"
            )}
          </div>
        )}
        {running && !road && (underWay || landing) && (
          <div
            className="work-ghost"
            data-drop={landing && (landing.delivered ? "place" : "return")}
            onAnimationEnd={(e) => {
              if (e.target === e.currentTarget) land(undefined)
            }}
          >
            <Prop tool={landing?.tool ?? heldTool} />
          </div>
        )}
      </div>
      {running && (
        <>
          <div className="work-prompt" role="status">
            <h3>{prompt}</h3>
            {feedback ? (
              <small className={good ? "correct" : "accent"}>
                {feedback.visitor
                  ? feedback.visitor + (good ? " vẫy đuôi! +1" : " vẫn chờ món cũ.")
                  : good
                    ? cheers[job] + (shift!.streak! > 1 ? " Liên tiếp ×" + shift!.streak : " +1")
                    : missed[job] + "! −1"}
              </small>
            ) : (
              <small>
                {
                  [
                    "Kéo lên đĩa hoặc chạm món.",
                    "Kéo đến bên bé hoặc chạm để chọn.",
                    "Rê tay để kỳ cọ cho bé.",
                    "Canh mắt mở rồi chạm để chụp.",
                    "Kéo xe hoặc chạm vào làn khô.",
                    "Kéo vật dụng hoặc chạm vào chuồng.",
                  ][job]
                }
              </small>
            )}
          </div>
          <footer className="actions work-actions">
            {job <= 1 ? (
              choice.map((_, index) => {
                const i = (index + (reduce ? 0 : Math.floor(score / 2))) % choice.length
                const label = choice[i]
                return (
                  <button
                    key={label}
                    className="soft work-item"
                    onPointerDown={(e) => press(e, i)}
                    {...handlers}
                    onClick={(e) => tap(e, i)}
                  >
                    <Prop tool={toolFor(i)} />
                    {label}
                  </button>
                )
              })
            ) : spa || shelter ? (
              <button
                className="gold work-item single"
                onPointerDown={(e) => press(e, 0)}
                {...handlers}
                onClick={(e) => {
                  if (spa) tap(e, 0)
                  else if (e.detail === 0 || !skipClick.current)
                    stage.current?.querySelector<HTMLButtonElement>(".work-zone")?.focus()
                }}
              >
                <Prop tool={heldTool} />
                {spa ? "Chà cho bé" : chores[target] + " · Chọn chuồng"}
              </button>
            ) : job === 3 ? (
              <button className="gold work-item single" onClick={() => choose(0)}>
                <Prop tool="camera" />
                Chụp ảnh
              </button>
            ) : (
              lanes.map((label, i) => (
                <button key={i} className="soft" onClick={() => choose(i)}>
                  {label}
                </button>
              ))
            )}
          </footer>
        </>
      )}
    </>
  )
}
