import { useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import { coatOf } from "./coats"
import { flags, ornament, square } from "./fairArt"
import {
  greeting,
  hangGift,
  keepsake,
  newGroups,
  stringFlags,
  swapGifts,
  takeGroupPhoto,
} from "./fairGame"
import FairPhoto from "./FairPhoto"
import type { Gift } from "./guestBook"
import { Camera, ChevronRight, Heart, PawPrint } from "./icons"
import { patrons } from "./regulars"
import { Actions, CatImage, Sheet, useGame, useSets } from "./shared"
import "./fair.css"

type Press = PointerEvent<HTMLButtonElement>
function Ornament({ gift }: { gift: Gift }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const scale = useSets() ? 3 : 1
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    ctx.clearRect(0, 0, 32, 40)
    ornament(ctx, gift)
  }, [gift, scale])
  return <canvas ref={ref} width={32 * scale} height={40 * scale} aria-hidden />
}

function Garland({ tied, tie }: { tied: boolean; tie: () => void }) {
  const flagsRef = useRef<HTMLCanvasElement>(null)
  const pull = useRef<{ pointer: number; left: number; width: number; start: number }>(null)
  const moved = useRef(false)
  const sets = useSets()
  const scale = sets ? 2 : 1
  useLayoutEffect(() => {
    const ctx = flagsRef.current!.getContext("2d")!
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    const draw = sets?.bunting ?? flags
    draw(ctx)
  }, [scale, sets])
  function grab(e: Press) {
    if (!e.isPrimary || e.button !== 0) return
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    const { left, width } = el.getBoundingClientRect()
    pull.current = {
      pointer: e.pointerId,
      left: left + width / 12,
      width: (width * 5) / 6,
      start: e.clientX,
    }
    moved.current = false
  }
  function slide(e: Press) {
    const drag = pull.current
    if (!drag || drag.pointer !== e.pointerId) return
    if (!moved.current && Math.abs(e.clientX - drag.start) < 5) return
    moved.current = true
    const f = Math.max(0, Math.min(1, (e.clientX - drag.left) / drag.width))
    e.currentTarget.style.setProperty("--tip", ((1 + 10 * f) / 12) * 100 + "%")
  }
  function end(e: Press) {
    const drag = pull.current
    if (!drag || drag.pointer !== e.pointerId) return
    pull.current = null
    e.currentTarget.style.removeProperty("--tip")
    if (e.type === "pointerup" && moved.current && e.clientX >= drag.left + drag.width * 0.82) tie()
  }
  return (
    <button
      className="fair-rope"
      disabled={tied}
      aria-label="Kéo dây cờ"
      onPointerDown={grab}
      onPointerMove={slide}
      onPointerUp={end}
      onLostPointerCapture={end}
      onPointerCancel={end}
      onClick={(e) => {
        if (!moved.current || !e.detail) tie()
      }}
    >
      <canvas ref={flagsRef} width={288 * scale} height={54 * scale} aria-hidden />
      {!tied && (
        <span>
          <ChevronRight size={20} />
        </span>
      )}
    </button>
  )
}

type Drag = {
  id: number
  x: number
  y: number
  icon: HTMLCanvasElement
  cx: number
  cy: number
  targets: DOMRect[]
  moved: boolean
}
function dropAt(e: Press, targets: DOMRect[]) {
  return targets.findIndex(
    (r) => e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom,
  )
}

// Keep the pointer and the picture together without re-rendering the whole room on a drag.
function Present({
  gift,
  name,
  stage,
  hang,
  freeRight,
}: {
  gift: Gift
  name: string
  stage: React.RefObject<HTMLDivElement | null>
  hang: (right: boolean) => void
  freeRight: boolean
}) {
  const drag = useRef<Drag>(null)
  const moved = useRef(false)
  function grab(e: Press) {
    if (!e.isPrimary || e.button !== 0 || drag.current) return
    const el = e.currentTarget
    el.setPointerCapture(e.pointerId)
    const icon = el.querySelector("canvas")!,
      rect = icon.getBoundingClientRect()
    moved.current = false
    drag.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      icon,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      moved: false,
      targets: Array.from(stage.current!.querySelectorAll(".fair-hook"), (s) =>
        s.getBoundingClientRect(),
      ),
    }
  }
  function slide(e: Press) {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return
    d.moved = true
    d.icon.style.transform =
      "translate3d(" +
      (e.clientX - d.cx) +
      "px," +
      (e.clientY - d.cy - (e.pointerType === "touch" ? 15 : 0)) +
      "px,0) scale(1.35)"
    stage.current!.dataset.over = String(dropAt(e, d.targets))
  }
  function end(e: Press) {
    const d = drag.current
    if (!d || d.id !== e.pointerId) return
    drag.current = null
    moved.current = d.moved
    d.icon.style.removeProperty("transform")
    delete stage.current!.dataset.over
    if (e.type !== "pointerup" || !d.moved) return
    const i = dropAt(e, d.targets)
    if (i >= 0) hang(i === 1)
  }
  return (
    <button
      className="gold fair-present"
      onPointerDown={grab}
      onPointerMove={slide}
      onPointerUp={end}
      onPointerCancel={end}
      onLostPointerCapture={end}
      onClick={(e) => {
        if (!moved.current || !e.detail) hang(freeRight)
      }}
    >
      <Ornament gift={gift} />
      Treo quà của {name}
    </button>
  )
}

function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const sets = useSets()
  useLayoutEffect(() => (sets?.festival ?? square)(canvas.current!.getContext("2d")!), [sets])
  return <canvas ref={canvas} width={sets ? 576 : 288} height={sets ? 360 : 180} aria-hidden />
}

export default function Fair() {
  const { g, update, meow, close } = useGame()
  const cat = g.cat!,
    book = cat.regulars!,
    setup = book.fair
  const pairs = newGroups(book)
  const [index, select] = useState(0)
  const [printed, show] = useState(false)
  const [caller, call] = useState<number>()
  const [crossing, cross] = useState(false)
  const [miss, retry] = useState(false)
  const stage = useRef<HTMLDivElement>(null)
  if (printed || !pairs.length)
    return (
      <Sheet title="Ngày hội khu phố">
        <FairPhoto cat={cat} />
        {printed && book.groups?.length === 1 && (
          <small className="center accent">Đã mở Quầy bánh chợ đêm trong mục Đi làm thêm!</small>
        )}
        <Actions>
          <button className="soft" onClick={close}>
            Về phòng
          </button>
          {!!pairs.length && (
            <button
              className="gold"
              onClick={() => {
                select(0)
                show(false)
              }}
            >
              Mời nhóm khác
            </button>
          )}
        </Actions>
      </Sheet>
    )
  const pair = setup?.guests ?? pairs[index % pairs.length]
  const [a, b] = pair
  const step = setup?.step ?? 0
  const right = !!setup?.firstRight
  const active = step === 1 ? a : step === 2 ? b : undefined
  const order = right ? [b, a] : [a, b]
  const speaker = caller ?? active
  const story =
    speaker === undefined
      ? step === 3
        ? "Đèn lên rồi! Chạm vào bé bạn muốn giơ chân chào trong ảnh nhé."
        : patrons[a].name + " và " + patrons[b].name + " mang quà đến. Cùng bé giăng cờ đón bạn nhé!"
      : speaker === -1
        ? cat.name + " ngẩng đầu, khẽ kêu meo. Hai bạn cũng dỏng tai nghe!"
        : greeting(book, speaker)
  const hint =
    step === 0
      ? "Kéo từ trái sang phải hoặc chạm dây cờ."
      : step === 3
        ? caller === undefined
          ? "Ba, hai, một… meo!"
          : (caller === -1 ? cat.name : patrons[caller].name) + " sẽ giơ chân chào!"
        : miss
          ? "Chỗ này có quà rồi. Thử bên kia nhé!"
          : "Kéo quà lên móc sáng hoặc chạm vào móc."
  function tie() {
    call(undefined)
    update((s) => stringFlags(s, pair))
  }
  function hang(side: boolean) {
    if (active === undefined) return
    if (step === 2 && side === right) {
      retry(true)
      return
    }
    retry(false)
    call(undefined)
    update((s) => hangGift(s, active, side))
  }
  return (
    <Sheet title="Ngày hội khu phố">
      <div className="fair" data-step={step}>
        <div className="fair-stage" ref={stage}>
          <Backdrop />
          <Garland tied={!!step} tie={tie} />
          {step > 0 &&
            order.map((job, i) => {
              const placed = step === 3 || (step === 2 && job === a)
              return (
                <button
                  key={i}
                  className="fair-hook"
                  data-side={i}
                  disabled={placed}
                  aria-label={i ? "Móc bên phải" : "Móc bên trái"}
                  onClick={() => hang(i === 1)}
                >
                  {placed ? <Ornament gift={keepsake(book, job)!} /> : <PawPrint size={22} />}
                </button>
              )
            })}
          {/* Keep both guests mounted in place so both sides of the crossing can animate. */}
          {[a, -1, b].map((job) => {
            const self = job === -1
            const name = self ? cat.name : patrons[job].name
            const called = caller === job
            const walking = crossing && !self
            return (
              <button
                key={job}
                className="fair-cat"
                data-place={self ? 1 : job === order[0] ? 0 : 2}
                data-walk={walking ? "" : undefined}
                onTransitionRun={(e) => {
                  if (job === a && e.nativeEvent.propertyName === "transform") cross(true)
                }}
                onTransitionEnd={(e) => {
                  if (job === a && e.nativeEvent.propertyName === "transform") cross(false)
                }}
                onTransitionCancel={(e) => {
                  if (job === a && e.nativeEvent.propertyName === "transform") cross(false)
                }}
                aria-label={"Gọi " + name}
                onClick={() => {
                  call(called ? undefined : job)
                  meow("happy")
                }}
              >
                <CatImage
                  coat={self ? coatOf(cat) : patrons[job].coat}
                  pose={
                    walking
                      ? "walking"
                      : called
                        ? "bat"
                        : step === 3
                          ? "happy"
                          : active === job
                            ? "pounce"
                            : "normal"
                  }
                  animated={walking}
                />
                {called && <Heart fill="#e35561" size={23} />}
              </button>
            )
          })}
        </div>
        <div className="fair-dialog" role="status">
          <div className="fair-progress">
            <span>
              {patrons[order[0]].name} · {cat.name} · {patrons[order[1]].name}
            </span>
            <span aria-label={step + "/3 bước"}>
              {[1, 2, 3].map((n) => (
                <PawPrint key={n} size={18} color={n <= step ? "#ab403c" : "#ccb997"} />
              ))}
            </span>
          </div>
          <p>{story}</p>
          <small className="accent">{hint}</small>
        </div>
      </div>
      <Actions>
        {step === 0 ? (
          <>
            {pairs.length > 1 && (
              <button
                className="soft"
                onClick={() => {
                  call(undefined)
                  select((index + 1) % pairs.length)
                }}
              >
                Đổi bạn
              </button>
            )}
            <button className="gold" onClick={tie}>
              Giăng cờ
            </button>
          </>
        ) : active !== undefined ? (
          <Present
            key={active}
            stage={stage}
            gift={keepsake(book, active)!}
            name={patrons[active].name}
            hang={hang}
            freeRight={step === 2 && !right}
          />
        ) : (
          <>
            <button
              className="soft"
              onClick={() => {
                call(undefined)
                update((s) => swapGifts(s))
              }}
            >
              Đổi bên
            </button>
            <button
              className="gold"
              onClick={() => {
                call(undefined)
                cross(false)
                update((s) => takeGroupPhoto(s, caller))
                show(true)
                meow("happy")
              }}
            >
              <Camera size={19} /> Chụp ảnh
            </button>
          </>
        )}
      </Actions>
    </Sheet>
  )
}
