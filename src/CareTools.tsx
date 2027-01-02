import {
  lazy,
  useTransition,
  useContext,
  useLayoutEffect,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from "react"
import { coatOf } from "./coats"
import { careSigns, catPose, serving, type Task, type Flavor } from "./game"
import { clumps, traySigns } from "./careFace"
import { canExplore, steps, visitRoom, nature } from "./room"
import { contactSound } from "./audio"
import { Brush, Droplets, Heart } from "./icons"
import { Actions, CatImage, PropPainter, useGame } from "./shared"
import "./care.css"

type Tool = "food" | "water" | "brush" | "litter" | "listen"
export type Act = (task: Task) => boolean
type Touch = PointerEvent<HTMLButtonElement>
type Drag = {
  id: number
  x: number
  y: number
  origin: DOMRect
  fromCat: boolean
  moved?: boolean
  targets: { button: HTMLButtonElement; bounds: DOMRect }[]
  over?: HTMLButtonElement
}

// Keep the hit area stationary while the transparent sprite follows the hand.
// All measurements happen at pickup, never inside the move loop.
export function useTool(type: Tool, apply: (index: number) => boolean) {
  const ref = useRef<HTMLButtonElement>(null)
  const hand = useRef<Drag | null>(null)
  function targets() {
    return Array.from(
      ref.current!.parentElement!.querySelectorAll<HTMLButtonElement>(
        '[data-drop="' + type + '"]:enabled',
      ),
    )
  }
  function finish(target: HTMLButtonElement, origin: DOMRect, dest: DOMRect) {
    const el = ref.current!
    if (!apply(Number(target.dataset.index ?? 0))) return
    el.style.setProperty(
      "--pour-x",
      Math.round(dest.x + dest.width / 2 - origin.x - origin.width / 2) + "px",
    )
    el.style.setProperty(
      "--pour-y",
      Math.round(dest.y + dest.height / 2 - origin.y - origin.height / 2) + "px",
    )
    el.dataset.using = ""
  }
  function pickup(e: Touch) {
    const el = ref.current!
    if (!e.isPrimary || e.button !== 0 || el.disabled || hand.current) return
    el.parentElement!.dataset.touched = ""
    e.currentTarget.setPointerCapture(e.pointerId)
    delete el.dataset.using
    const origin = el.getBoundingClientRect()
    const fromCat = e.currentTarget !== el
    hand.current = {
      id: e.pointerId,
      x: fromCat ? origin.x + origin.width / 2 : e.clientX,
      y: fromCat ? origin.y + origin.height / 2 : e.clientY,
      origin,
      fromCat,
      targets: targets().map((button) => ({ button, bounds: button.getBoundingClientRect() })),
    }
    el.dataset.grab = ""
    move(e)
  }
  function move(e: Touch) {
    const d = hand.current
    if (!d || d.id !== e.pointerId) return
    const el = ref.current!
    const x = e.clientX - d.x,
      y = e.clientY - d.y
    if (!d.moved && x * x + y * y >= 100) d.moved = true
    el.style.setProperty("--hold-x", Math.round(x) + "px")
    el.style.setProperty("--hold-y", Math.round(y) + "px")
    const over = d.targets.find(
      ({ bounds: b }) =>
        e.clientX >= b.left - 6 &&
        e.clientX <= b.right + 6 &&
        e.clientY >= b.top - 6 &&
        e.clientY <= b.bottom + 6,
    )
    if (over?.button !== d.over) {
      if (d.over) delete d.over.dataset.over
      d.over = over?.button
      if (d.over) d.over.dataset.over = ""
    }
    return over ?? (!d.fromCat && !d.moved ? d.targets[0] : undefined)
  }
  function reset() {
    const d = hand.current
    if (!d) return
    if (d.over) delete d.over.dataset.over
    delete ref.current!.dataset.grab
    hand.current = null
  }
  // Rotation invalidates both the origin and the drop targets cached at pickup.
  useEffect(() => {
    const cancelGrab = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || !hand.current) return
      event.preventDefault()
      reset()
    }
    window.addEventListener("keydown", cancelGrab)
    window.addEventListener("pagehide", reset)
    document.addEventListener("visibilitychange", reset)
    window.addEventListener("resize", reset)
    window.addEventListener("blur", reset)
    return () => {
      window.removeEventListener("keydown", cancelGrab)
      window.removeEventListener("pagehide", reset)
      document.removeEventListener("visibilitychange", reset)
      window.removeEventListener("resize", reset)
      window.removeEventListener("blur", reset)
    }
  }, [])
  function cancel(e: Touch) {
    if (hand.current?.id === e.pointerId) reset()
  }
  function release(e: Touch) {
    const d = hand.current
    if (!d || d.id !== e.pointerId) return
    const over = move(e)
    cancel(e)
    if (over) finish(over.button, d.origin, over.bounds)
  }
  function tap(target = targets()[0]) {
    const el = ref.current!
    if (el.disabled || !target || hand.current) return
    el.parentElement!.dataset.touched = ""
    delete el.dataset.using
    el.style.setProperty("--hold-x", "0px")
    el.style.setProperty("--hold-y", "0px")
    finish(target, el.getBoundingClientRect(), target.getBoundingClientRect())
  }
  const drag = {
    onPointerDown: pickup,
    onPointerMove: move,
    onPointerUp: release,
    onPointerCancel: cancel,
    onLostPointerCapture: cancel,
    onClick: (e: React.MouseEvent) => {
      if (e.detail === 0) tap()
    },
  }
  const tool = (label: string, disabled: boolean, sprite?: ReactNode) => (
    <button ref={ref} aria-label={label} className={"care-tool " + type} disabled={disabled} {...drag}>
      <span className="tool-art" aria-hidden>
        {sprite ?? <Prop type={type} />}
      </span>
    </button>
  )
  return { tool, drag, tap }
}

export function useProp(name: string) {
  const paint = useContext(PropPainter)
  const [image, set] = useState<string>()
  useLayoutEffect(() => {
    if (paint) set(paint(name))
  }, [name, paint])
  return image
}
function Prop({ type }: { type: Tool }) {
  const image = useProp(type)
  if (image)
    return (
      <svg viewBox="0 0 100 100" aria-hidden>
        <image href={image} width="100" height="100" />
      </svg>
    )
  return (
    <svg viewBox="0 0 32 32" shapeRendering="crispEdges" aria-hidden>
      {type === "food" ? (
        <>
          <path fill="currentColor" d="M5 1h22v5h-1v3h1v3h1v12h-1v2h1v5H4v-5h1v-2H4V12h1V9h1V6H5z" />
          <path fill="#f58155" d="M7 3h18v1H7zm1 3h16v4h1v4h1v9h-1v4h1v2H6v-2h1v-4H6v-9h1v-4h1z" />
          <path fill="#b64e41" d="M21 6h3v5h1v4h1v8h-1v4H9v-2h12z" />
          <path fill="#ffe699" d="M9 7h11v2H9zM7 12h18v10H7z" />
          <path fill="#c94947" d="M9 15h3v1h2v-1h2v-1h5v1h1v1h1v2h-1v1h-1v1h-5v-1h-2v-1h-2v1H9z" />
          <path d="M19 16h2v2h-2z" />
        </>
      ) : type === "water" ? (
        <>
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M2 7h20v3h6v2h2v10h-2v2h-6v3h-2v2H8v-2H6V13H4v-2H2zm20 7v6h4v-6z"
          />
          <path fill="#c7f3ff" d="M5 9h15v17H8V12H6v-2H5z" />
          <path fill="#5185c6" d="M8 15h5v-1h4v1h3v11H8z" />
          <path fill="#7cd6ed" d="M8 16h5v-1h4v9H8z" />
          <path fill="white" d="M10 10h2v12h-2zm5 8h1v2h-1z" />
        </>
      ) : type === "brush" ? (
        <>
          <path fill="currentColor" d="M1 9h2V8h14v1h2v2h4v-1h6v1h2v8h-2v1h-6v-1h-4v5H1z" />
          <path fill="#df6151" d="M3 10h14v3h7v-1h5v6h-5v-1H3z" />
          <path fill="#ffb583" d="M3 10h14v2H3zm16 3h10v1H19z" />
          <path
            fill="#ffe698"
            d="M3 18h2v5H3zm4 0h2v5H7zm4 0h2v5h-2zm4 0h2v5h-2zM7 13h2v1h2v-1h2v2h-2v1H9v-1H7z"
          />
          <path fill="currentColor" d="M26 14h2v2h-2z" />
        </>
      ) : (
        <>
          <path
            fill="currentColor"
            d="M1 10h2V8h13v2h2v7h2v2h2v2h2v2h3v2h2v5h-5v-2h-2v-2h-2v-2h-2v-2h-2v-2H6v-2H4v-3H1z"
          />
          <path fill="#65b79a" d="M3 10h13v8H7v-2H6v-2H3z" />
          <path fill="#a9eccc" d="M3 10h12v2H3z" />
          <path fill="#24756b" d="M7 12h1v3H7zm3 0h1v4h-1zm3 0h1v4h-1z" />
          <path fill="#ffbc72" d="M17 18h1v1h2v2h2v2h2v2h3v3h-2v-2h-2v-2h-2v-2h-2v-2h-2z" />
        </>
      )}
    </svg>
  )
}

function Portion({ blue }: { blue: boolean }) {
  const image = useProp(blue ? "bowl-blue-full" : "bowl-red-full")
  const half = useProp(blue ? "bowl-blue-half" : "bowl-red-half")
  return (
    <>
      {half && <image className="portion half" href={half} width="100" height="100" />}
      {image && <image className="portion full" href={image} width="100" height="100" />}
    </>
  )
}

export function Bowl({
  water = false,
  full,
  blue = water,
  served = false,
  eating = false,
}: {
  water?: boolean
  full: boolean
  blue?: boolean
  served?: boolean
  eating?: boolean
}) {
  const fill = served && full ? (water ? "low" : "empty") : full ? "full" : "empty"
  const image = useProp("bowl-" + (blue ? "blue" : "red") + fill)
  if (image)
    return (
      <svg viewBox="0 20 100 65" aria-hidden>
        <image href={image} width="100" height="100" />
        {eating && <Portion blue={blue} />}
      </svg>
    )
  return (
    <svg viewBox="0 0 32 20" shapeRendering="crispEdges" aria-hidden>
      <path fill="currentColor" d="M3 7h2V5h22v2h2v3h1v4h2v4H0v-4h2v-4h1z" />
      <path fill={blue ? "#5185c6" : "#d45f53"} d="M5 8h22v3h1v4h2v1H2v-1h2v-4h1z" />
      <path fill={blue ? "#87d2ef" : "#ff9680"} d="M5 11h16v4H4v-3h1z" />
      <path fill="#fff8da" d="M6 7h20v2H6zm8 6h1v-1h2v1h1v2h-4z" />
      {full &&
        (water ? (
          <path fill="#61c9eb" d="M7 7h18v2H7z" />
        ) : (
          <>
            <path fill="#804032" d="M7 6h2V4h3V3h2V1h4v2h3v1h3v3h1v2H7z" />
            <path
              fill="var(--crumb, #e0984e)"
              d="M9 6h3v2H9zm6-3h2v2h-2zm1 4h3v2h-3zm4-2h2v2h-2z"
            />
          </>
        ))}
    </svg>
  )
}

type Tasting = {
  invite?: ReactNode
  flavor: Flavor
  hint?: string
  cat: ReactNode
  bags: ReactNode
  spoon: ReactNode
}

export function Pantry({ act, tasting }: { act: Act; tasting?: Tasting }) {
  const { g, open, update } = useGame(),
    c = g.cat!
  const { round, food: fed, water: fresh } = serving(c)
  const meal = c.choices?.[8]
  const sneaky = c.house?.friends?.[0]
  const scatter = nature(c) === "clumsy"
  const [reaction, react] = useState<{ gesture: "sip" | "eat" }>()
  useEffect(() => {
    if (!reaction) return
    const id = window.setTimeout(() => react(undefined), 1350)
    return () => clearTimeout(id)
  }, [reaction])
  const food = useTool("food", () => {
    if (!act("food")) return false
    react({ gesture: "eat" })
    if (!g.mute) void contactSound("crunch")
    return true
  })
  const water = useTool("water", () => {
    if (!act("water")) return false
    react({ gesture: "sip" })
    if (!g.mute) void contactSound("lap")
    return true
  })
  const full = fed && fresh
  const at = c.nextMealAt && new Date(c.nextMealAt)
  const next =
    at && at.toDateString() === new Date().toDateString()
      ? "Bữa sau khoảng " +
        String(at.getHours()).padStart(2, "0") +
        " giờ " +
        String(at.getMinutes()).padStart(2, "0") +
        " hoặc sớm hơn nếu bé chơi."
      : "Bé no rồi. Chơi thêm có thể làm bé đói trước giờ ngủ."
  const visit = c.room?.visit
  const canRoll =
    full && round < 3 && canExplore(c) && (!visit || visit.place === "toy" || visit.step === steps)
  return (
    <>
      <div className="meal-count">
        <b>Bữa {round}/3</b>
        <span aria-hidden>
          {[1, 2, 3].map((n) => (
            <i key={n} data-full={n < round || (n === round && full)} data-current={n === round} />
          ))}
        </span>
        {c.sitterUntil >= g.day
          ? "Đã nhờ trông"
          : round === 1 && !fed
            ? "20 xu cả ngày"
            : "Đã có sẵn hạt"}
      </div>
      <p className="center meal-hint" role="status">
        {tasting?.hint ??
          (c.recovering && round === 1
            ? full
              ? "Ăn xong, bé tựa cằm vào lòng bàn tay bạn."
              : fed
                ? "Bé ngẩng lên tìm tô nước xanh."
                : fresh
                  ? "Bé uống từng ngụm rồi ngửi túi hạt."
                  : "Vừa về từ phòng khám, bé chờ bạn mang hai tô lại gần."
            : full
              ? round === 3
                ? "Bé đã ăn uống đủ ba bữa hôm nay."
                : next
              : fed
                ? "Bé khát rồi. Rót nước vào tô xanh nhé!"
                : fresh
                  ? "Bé còn đói. Đổ hạt vào tô đỏ nhé!"
                  : round === 1
                    ? "Kéo hạt và nước đến tô cùng màu, hoặc chạm từng món."
                    : "Bé đói và khát rồi. Thêm hạt và nước nhé!")}
      </p>
      <div
        className="care-scene supper"
        data-flavor={tasting?.flavor}
        data-meal={reaction?.gesture}
      >
        {reaction?.gesture === "eat" && sneaky && (
          <span aria-hidden className="sneak-bite">
            <CatImage
              coat={(["white", "tuxedo", "siamese"] as const)[sneaky.id]}
              animated
              pose="normal"
              reaction={{ gesture: "eat" }}
              accessory={sneaky.look}
            />
          </span>
        )}
        {tasting?.bags}
        {tasting?.cat ?? (
          <CatImage
            own
            animated
            reaction={reaction}
            coat={coatOf(c)}
            accessory={c.house?.look}
            signs={reaction || full ? undefined : careSigns(g)}
            pose={reaction ? "normal" : catPose(g, full)}
          />
        )}
        {food.tool(tasting ? "Muỗng hạt" : "Cho ăn", fed, tasting?.spoon)}
        <button data-drop="food" disabled={fed} onClick={(e) => food.tap(e.currentTarget)}>
          <span>
            {Array.from({ length: meal === 1 ? 2 : 1 }, (_, i) => (
              <Bowl key={i} full={fed} served eating={reaction?.gesture === "eat"} />
            ))}
            {reaction?.gesture === "eat" && (
              <i aria-hidden className={"kibble-bounce" + (scatter ? " scattered" : "")} />
            )}
          </span>
          {fed ? "Đã ăn no" : meal === 0 ? "Khay tìm hạt" : meal === 1 ? "Hai đĩa" : "Tô trống"}
        </button>
        <button data-drop="water" disabled={fresh} onClick={(e) => water.tap(e.currentTarget)}>
          <span>
            <Bowl water full={fresh} served eating={reaction?.gesture === "sip"} />
          </span>
          {fresh ? "Nước mới" : "Tô nước"}
        </button>
        {water.tool("Bình nước", fresh)}
      </div>
      <Actions>
        {!fed && (
          <button className="gold" onClick={() => food.tap()}>
            Đổ hạt
          </button>
        )}
        {tasting?.invite ??
          (tasting && full ? (
            <button className={canRoll ? "soft" : "gold"} onClick={() => open("book")}>
              Xem Nhật ký
            </button>
          ) : (
            <button
              className={canRoll || !fed ? "soft" : "gold"}
              disabled={fresh}
              onClick={() => water.tap()}
            >
              <Droplets />
              {fresh ? "Đã thay nước" : "Thay nước"}
            </button>
          ))}
        {canRoll && (
          <button
            className={tasting?.invite ? "soft" : "gold"}
            onClick={() => {
              update((s) => visitRoom(s, "toy"))
              open("explore")
            }}
          >
            Lăn bóng
          </button>
        )}
      </Actions>
    </>
  )
}

const WoolGame = lazy(() => import("./WoolGame"))

function Groom({ act }: { act: Act }) {
  const { g } = useGame(),
    c = g.cat!
  const done = c.tasks.includes("brush")
  const [winding, setWinding] = useState(false)
  const [opening, startOpening] = useTransition()
  const unlocked = typeof c.wool === "string"
  const [reaction, stroke] = useState<{ gesture: "right" }>()
  const brush = useTool("brush", () => {
    if (!act("brush")) return false
    stroke({ gesture: "right" })
    return true
  })
  if (winding) return <WoolGame back={() => setWinding(false)} />
  return (
    <>
      <p className="center">
        {done ? "Lông bé mềm mượt rồi!" : "Cầm lược kéo dọc lưng bé hoặc vuốt nhẹ lên bộ lông."}
      </p>
      <div className="care-scene groom">
        <button
          className="stroke"
          data-drop="brush"
          aria-label="Vuốt lưng"
          disabled={done}
          {...brush.drag}
        >
          <CatImage
            animated
            coat={coatOf(c)}
            accessory={c.house?.look}
            signs={done ? undefined : careSigns(g)}
            pose={catPose(g, done)}
            reaction={reaction}
          />
        </button>
        {brush.tool("Lược của bé", done)}
        {done && <Heart className="brush-heart" fill="#df554f" />}
      </div>
      <Actions>
        <button className={done ? "soft" : "gold"} onClick={() => brush.tap()} disabled={done}>
          <Brush />
          {done ? "Đã chải lông" : "Chải lông"}
        </button>
        {(done || c.wool) && c.missed < 3 && (
          <button
            className={done ? "gold" : "soft"}
            disabled={opening}
            onClick={() => startOpening(() => setWinding(true))}
          >
            {opening ? "Đang lấy len…" : unlocked ? "Màu bóng len" : c.wool ? "Cuộn tiếp" : "Cuộn len"}
          </button>
        )}
      </Actions>
    </>
  )
}

function Clean({ act }: { act: Act }) {
  const { g, update, open } = useGame(),
    c = g.cat!
  const scooped = c.scooped ?? []
  const done = c.tasks.includes("litter")
  const left = clumps(c)
  const scoop = useTool("litter", (i) => {
    if (scooped.length === 2) return act("litter")
    update((s) => {
      s.cat!.scooped = [...scooped, i]
    })
    return true
  })
  return (
    <>
      <div className="tray-report" data-left={left}>
        <CatImage
          own
          coat={coatOf(c)}
          accessory={c.house?.look}
          pose={done ? "happy" : "normal"}
          signs={done ? undefined : traySigns(careSigns(g))}
          gaze={done ? undefined : { x: (scooped.at(-1) ?? 1) * 2 - 2, y: 2 }}
        />
        <p role="status">
          {done
            ? "Khay cát đã sạch."
            : "Còn " + left + " cục cát. Kéo xẻng hoặc chạm để xúc."}{" "}
          {!done &&
            (c.sitterUntil >= g.day ? "Người trông đã chuẩn bị cát mới." : "Cát mới hết 10 xu.")}
        </p>
      </div>
      <div className="care-scene clean-tray">
        {[0, 1, 2].map((i) => (
          <button
            key={i}
            aria-label={"Xúc cát " + (i + 1)}
            data-drop="litter"
            data-index={i}
            disabled={done || scooped.includes(i)}
            onClick={(e) => scoop.tap(e.currentTarget)}
          >
            <svg viewBox="0 0 20 16" shapeRendering="crispEdges" aria-hidden>
              <path fill="#723f31" d="M1 9h2V6h2V3h4V1h4v2h2v3h3v3h1v4h-3v2H4v-2H1z" />
              <path fill="#ba7246" d="M3 10h2V7h2V4h6v3h2v2h2v3H3z" />
              <path fill="#ffd390" d="M7 5h4v2H7zM5 9h2v2H5zm7-1h2v2h-2z" />
            </svg>
          </button>
        ))}
        {scoop.tool("Xẻng xúc cát", done)}
        {done && <strong>Sạch bong!</strong>}
      </div>
      <Actions>
        {!!c.floor?.prints?.length && (
          <button className="soft" onClick={() => open("floor")}>
            Lau dấu chân
          </button>
        )}
        <button className="soft" disabled={c.tasks.includes("brush")} onClick={() => open("brush")}>
          <Brush />
          Chải lông
        </button>
      </Actions>
    </>
  )
}

export default function CareTools({ act }: { act: Act }) {
  const { panel } = useGame()
  if (panel === "food") return <Pantry act={act} />
  if (panel === "brush") return <Groom act={act} />
  return <Clean act={act} />
}
