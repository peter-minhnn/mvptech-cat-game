import { useEffect, useReducer } from "react"
import { appetiteStep, canExplore, needs, serving } from "./game"
import { useGame } from "./shared"

const meters = [
  ["Bụng", "food", "M1 7H3V5H6V4H10V5H12V7H13V6H14V5H16V13H14V12H13V11H12V13H9V14H6V13H3V11H1Z"],
  ["Sạch", "clean", "M7 1H9V4H11V6H13V8H14V13H12V15H4V13H2V8H3V6H5V4H7Z"],
  ["Khỏe", "vet", "M6 1H10V6H15V10H10V15H6V10H1V6H6Z"],
  [
    "Vui",
    "play",
    "M5 2H7V5H5ZM9 2H11V5H9ZM1 6H3V9H1ZM13 6H15V9H13ZM6 8H10V10H12V12H13V14H10V13H6V14H3V12H4V10H6Z",
  ],
] as const

export function CareMeters() {
  const { g, open, panel } = useGame()
  const c = g.cat!
  const until = canExplore(c) ? c.nextMealAt : undefined
  // At most one tick every 4½ minutes. The independent wave is CSS only.
  const [, refresh] = useReducer((n) => n + 1, 0)
  useEffect(() => {
    if (!until) return
    let timer: number | undefined
    function schedule() {
      clearTimeout(timer)
      if (document.hidden) return
      const ms = until! - Date.now()
      if (ms > 0) timer = window.setTimeout(tick, ((ms - 1) % appetiteStep) + 1)
    }
    function tick() {
      refresh()
      schedule()
    }
    schedule()
    document.addEventListener("visibilitychange", tick)
    window.addEventListener("pageshow", tick)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("visibilitychange", tick)
      window.removeEventListener("pageshow", tick)
    }
  }, [until])
  const bars = needs(g)
  const { food, water } = serving(c)
  const hints = [
    food && water ? "Bé đã ăn uống" : food ? "Bé đang khát" : water ? "Bé đang đói" : "Bé đói và khát",
    "Dọn cát",
    "Kiểm tra sức khỏe",
    "Chơi cùng bé",
  ]
  return (
    <div className="stats" data-pause={panel !== "intro" || c.asleep || undefined}>
      {meters.map(([label, route, path], i) => (
        <button className="stat" key={label} onClick={() => open(route)} aria-description={hints[i]}>
          <span>{label}</span>
          <span>{bars[i]}</span>
          <i className="gauge" aria-hidden>
            <i className="meter-fill" style={{ transform: "translateY(" + (100 - bars[i]) + "%)" }} />
            <svg viewBox="0 0 17 17" shapeRendering="crispEdges">
              <path
                d={path}
                stroke="var(--ink)"
                strokeWidth="2"
                fill="var(--paper)"
                paintOrder="stroke fill"
              />
              {i === 0 && <path d="M4 7h2v2H4zM9 6h1v5H9z" fill="var(--ink)" />}
              {i === 1 && <path d="M5 8h2v3H5zM6 11h2v1H6z" fill="var(--blue)" />}
            </svg>
          </i>
        </button>
      ))}
    </div>
  )
}
