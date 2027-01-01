import { useLayoutEffect, useRef } from "react"
import { drawProp, modelSprite } from "./pixels"
import { useGame } from "./shared"

// The dock stays pixel art in both modes. Only room props use the 3D painter.
export function LitterTray({ count }: { count: number }) {
  return (
    <svg viewBox="0 0 24 24" shapeRendering="crispEdges" aria-hidden>
      <path fill="currentColor" d="M3 9h18v3h2v5h-2v5H3v-5H1v-5h2z" />
      <path fill="#ffdb9c" d="M5 11h14v5H5z" />
      {[5, 15, 10].slice(0, count).map((x, i) => (
        <g key={x} transform={`translate(${x - 1} ${i === 2 ? 6 : 9})`}>
          <path fill="#793f35" d="M0 2h2V0h3v2h2v5H0z" />
          <path fill="#ce8052" d="M1 3h2V1h2v2h1v2H1z" />
        </g>
      ))}
      <path fill="#437893" d="M5 15h14v5H5z" />
      <path fill="#8cdece" d="M3 14h18v2H3z" />
      <path fill="#fff4cf" d="M10 17h4v1h-4z" />
      {count === 3 && (
        <path className="tray-scent" fill="#946242" d="M6 7H4V4h2V1h2v4H6zm12 0h-2V4h2V1h2v4h-2z" />
      )}
    </svg>
  )
}

export function RoomTray({ count }: { count: number }) {
  const active = useGame().panel === "intro"
  const ref = useRef<HTMLCanvasElement>(null)
  // Copy the cached sprite directly. No PNG encoding or extra renders while scooping.
  useLayoutEffect(() => {
    const canvas = ref.current
    if (!active || !canvas) return
    const ctx = canvas.getContext("2d")
    canvas.hidden = !ctx || !drawProp(ctx, "sand-" + count, 112, 112)
  }, [active, count])
  return (
    <>
      {modelSprite && (
        <canvas className="sand-art" ref={ref} width={112} height={112} hidden aria-hidden />
      )}
      <LitterTray count={count} />
    </>
  )
}
