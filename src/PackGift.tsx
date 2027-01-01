import { useLayoutEffect, useRef, type PointerEvent } from "react"
import { coatOf } from "./coats"
import { drawPlaydateRoom } from "./FriendPhoto"
import { gifts, type Gift } from "./guestBook"
import { drawPackGift } from "./packGiftArt"
import { drawHeart, ink, paper, pixels, drawProp, modelSprite } from "./pixels"
import { patrons } from "./regulars"
import { Actions, CatImage, useGame, useSets } from "./shared"
import { giftNames } from "./visitGame"
import "./packGift.css"

export function GiftArt({ gift }: { gift: Gift }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const size = modelSprite ? 112 : 32
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(size / 32, 0, 0, size / 32, 0, 0)
    if (drawProp(ctx, gift, 32, 32)) return
    ctx.clearRect(0, 0, 32, 32)
    drawPackGift(ctx, gift)
  }, [gift, size])
  return <canvas className="gift-art" width={size} height={size} ref={ref} aria-hidden />
}

function drawBag(ctx: CanvasRenderingContext2D) {
  const pen = pixels(ctx)
  const { rect: r, ellipse: e } = pen
  e("#2b1e3055", 32, 59, 30, 4)
  // Loop, folded rim and front pocket.
  r(ink, 17, 8, 30, 17)
  r(ink, 21, 4, 22, 16)
  r("#f9b560", 20, 10, 24, 14)
  r("#ffdf88", 23, 7, 18, 12)
  ctx.clearRect(24, 12, 16, 12)
  r(ink, 5, 21, 54, 37)
  r(ink, 9, 57, 46, 4)
  r("#27757b", 8, 22, 48, 33)
  r("#27757b", 11, 55, 42, 3)
  r("#51b8aa", 8, 22, 43, 30)
  r(ink, 2, 17, 60, 12)
  r("#73d7bc", 5, 20, 54, 6)
  r("#baefd2", 5, 20, 48, 2)
  r("#174c62", 15, 33, 34, 20)
  r("#81d7b0", 17, 35, 30, 16)
  r(paper, 17, 35, 30, 2)
  drawHeart(pen, 32, 38, "#bb394c")
  for (const x of [11, 47]) {
    r(ink, x - 1, 18, 8, 18)
    r("#e48451", x + 1, 19, 4, 15)
    r("#ffcc69", x, 26, 6, 5)
    r("#a65737", x + 2, 27, 2, 3)
  }
}

type Drag = {
  pointer: number
  x: number
  y: number
  icon: HTMLCanvasElement
  centerX: number
  centerY: number
  bag: DOMRect
  moved: boolean
}

type Props = { job: number; letter: string; onPack: (gift: Gift) => void }
type Gesture = PointerEvent<HTMLButtonElement>

export default function PackGift({ job, letter, onPack }: Props) {
  const { g } = useGame()
  const room = useRef<HTMLCanvasElement>(null)
  const bag = useRef<HTMLCanvasElement>(null)
  const drag = useRef<Drag | null>(null)
  const skipClick = useRef(false)
  const follow = useRef({ look: 1, walkingUntil: 0 })

  const sets = useSets()
  useLayoutEffect(() => {
    ;(sets?.friends ?? drawPlaydateRoom)(room.current!.getContext("2d")!)
    const ctx = bag.current!.getContext("2d")!
    const k = sets ? 2 : 1
    ctx.setTransform(k, 0, 0, k, 0, 0)
    if (!drawProp(ctx, "bag", 64, 64)) drawBag(ctx)
  }, [sets])

  function grab(e: Gesture) {
    if (drag.current || !e.isPrimary || e.button !== 0) return
    const button = e.currentTarget
    button.setPointerCapture(e.pointerId)
    const icon = button.querySelector("canvas")!
    const rect = icon.getBoundingClientRect()
    skipClick.current = false
    drag.current = {
      pointer: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      icon,
      centerX: rect.left + rect.width / 2,
      centerY: rect.top + rect.height / 2,
      bag: bag.current!.getBoundingClientRect(),
      moved: false,
    }
  }

  function inside(e: Gesture, b: DOMRect) {
    return e.clientX >= b.left && e.clientX <= b.right && e.clientY >= b.top && e.clientY <= b.bottom
  }

  function move(e: Gesture) {
    const d = drag.current
    if (!d || e.pointerId !== d.pointer) return
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 6) return
    // Keep the gift in view above a fingertip without moving its hit point.
    const x = e.clientX - d.centerX
    const y = e.clientY - d.centerY - (e.pointerType === "touch" ? 18 : 0)
    d.moved = true
    follow.current.look = e.clientX < d.bag.left - d.bag.width ? -2 : 2
    bag.current!.toggleAttribute("data-over", inside(e, d.bag))
    d.icon.style.transform = `translate3d(${x}px,${y}px,0) scale(1.25)`
  }

  function release(e: Gesture, gift?: Gift) {
    const d = drag.current
    if (!d || e.pointerId !== d.pointer) return
    drag.current = null
    skipClick.current = d.moved
    if (!d.moved) return
    const hit = gift && inside(e, bag.current!.getBoundingClientRect())
    d.icon.style.removeProperty("transform")
    bag.current!.removeAttribute("data-over")
    follow.current.look = 1
    if (hit) onPack(gift)
  }

  return (
    <>
      <div className="pack-gift">
        <div className="pack-stage">
          <canvas ref={room} width={sets ? 720 : 240} height={sets ? 360 : 120} aria-hidden />
          <CatImage coat={coatOf(g.cat!)} accessory={g.cat?.house?.look} animated follow={follow} />
          <canvas
            className="pack-bag"
            ref={bag}
            width={sets ? 128 : 64}
            height={sets ? 128 : 64}
            role="img"
            aria-label="Túi quà"
          />
        </div>
        <div className="pack-note">
          <p>“{letter}”</p>
          <h3 className="accent">Quà cho {patrons[job].name}</h3>
          <small>Kéo quà vào túi hoặc chạm để chọn.</small>
        </div>
      </div>
      <Actions>
        <div className="pack-options" role="group" aria-label="Chọn quà mang theo">
          {gifts.map((gift) => (
            <button
              className="soft"
              key={gift}
              data-gift={gift}
              onPointerDown={grab}
              onPointerMove={move}
              onPointerUp={(e) => release(e, gift)}
              onPointerCancel={release}
              onLostPointerCapture={release}
              onClick={(e) => {
                if (!skipClick.current || e.detail === 0) onPack(gift)
              }}
            >
              <GiftArt gift={gift} />
              {giftNames[gift]}
            </button>
          ))}
        </div>
      </Actions>
    </>
  )
}
