import { useLayoutEffect, useRef, useState } from "react"
import { coatOf } from "./coats"
import { Actions, CatImage, useGame } from "./shared"
import { modelSprite } from "./pixels"
import { useCarry } from "./useCarry"
import { swapYarn, wind } from "./wind"
import { woolStyle } from "./wool"
import { paintBall } from "./woolArt"
import "./wool.css"

const hints = [
  "Bé chọn len cùng màu lông mình. Kéo con thoi tới quả bóng nhé!",
  "Bé giữ đầu sợi giúp bạn. Cuộn thêm một vòng nào!",
  "Còn một vòng nữa. Bé đang chờ để vồ bóng đấy!",
]

export default function WoolGame({ back }: { back: () => void }) {
  const { g, update, panel } = useGame()
  const c = g.cat!
  const coat = coatOf(c)
  const turns = typeof c.wool === "string" ? 3 : c.wool ?? 0
  const done = turns === 3
  const purple = c.wool === "purple"
  const [miss, setMiss] = useState(false)
  const board = useRef<HTMLDivElement>(null)
  const ball = useRef<HTMLCanvasElement>(null)
  const thread = useRef<SVGPathElement>(null)
  const scale = modelSprite ? 5 : 1
  useLayoutEffect(() => {
    paintBall(ball.current!, scale, turns && !purple ? coat : undefined)
  }, [coat, turns, purple, scale])

  function wrap() {
    setMiss(false)
    update((s) => wind(s, turns))
  }
  const near = (x: number, y: number) => Math.abs(x - 0.29) < 0.18 && Math.abs(y - 0.73) < 0.24
  const { handlers, moved } = useCarry(
    (x, y) => {
      if (!near(x, y)) {
        setMiss(true)
        return false
      }
      wrap()
      return true
    },
    board,
    (x, y) => {
      // Keep a little slack until the hand reaches the ball.
      const slack = Math.abs(x - 0.29) * 22
      thread.current!.setAttribute("d", `M29 77 Q${14.5 + x * 50} ${38.5 + y * 50 + slack} ${x * 100} ${y * 100}`)
      board.current!.style.setProperty("--pull", String(Math.min(1, Math.max(0, (0.8 - x) / 0.51))))
      return near(x, y)
    },
  )
  return (
    <>
      <p className="center wool-hint" role="status">
        {done
          ? purple
            ? "Bóng tím đã trở lại. Bé vẫn giữ quả bóng hai bạn vừa cuộn."
            : "Giống hệt lông bé! Về phòng tìm quả bóng mới trên thảm nhé."
          : miss ? "Hụt rồi! Thả con thoi ngay trên quả bóng." : hints[turns]}
      </p>
      <div className="care-scene groom wool" style={woolStyle(coat)} ref={board}>
        <CatImage
          own
          animated={panel === "brush"}
          coat={coat}
          accessory={c.house?.look}
          pose={done ? "happy" : "normal"}
          gaze={{ x: -2, y: 2 }}
          reaction={turns ? { gesture: done ? "knead" : "left" } : undefined}
        />
        {!done && (
          <svg className="loose-wool" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
            <path ref={thread} fill="none" stroke="var(--wool-light)" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        {!done && (
          <button
            className="shuttle"
            aria-label="Con thoi len"
            {...handlers}
            onPointerDown={(event) => {
              board.current!.style.removeProperty("--pull")
              thread.current!.removeAttribute("d")
              handlers.onPointerDown(event)
            }}
            onClick={(event) => {
              if (!event.detail || !moved.current) wrap()
            }}
          >
            <svg viewBox="0 0 52 38" aria-hidden>
              <path fill="#603b32" d="M1 19Q26 -16 51 19Q26 54 1 19Z" />
              <path fill="#edac66" d="M4 19Q26 -10 48 19Q26 48 4 19Z" />
              <rect x="11" y="7" width="30" height="24" rx="7" fill="var(--wool-shadow)" />
              <rect x="11" y="7" width="30" height="20" rx="6" fill="var(--wool-mid)" />
              <path d="M17 9l5 16m1-16 5 16m1-16 5 16" stroke="var(--wool-light)" strokeWidth="3" />
            </svg>
          </button>
        )}
        <button className="wool-ball" aria-label="Cuộn sợi lên bóng" disabled={done} onClick={wrap}>
          <canvas ref={ball} width={25 * scale} height={25 * scale} data-turn={turns} aria-hidden />
        </button>
      </div>
      <Actions>
        <button className="soft" onClick={back}>Lược</button>
        {done ? (
          <button className="gold" onClick={() => update(swapYarn)}>
            {purple ? "Dùng màu lông" : "Dùng bóng tím"}
          </button>
        ) : (
          <button className="gold" onClick={wrap}>Cuộn len {turns + 1}/3</button>
        )}
      </Actions>
    </>
  )
}
