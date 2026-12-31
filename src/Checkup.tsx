import { useEffect, useRef, useState } from "react"
import { resumeAudio } from "./audio"
import { useTool } from "./CareTools"
import { coatOf } from "./coats"
import { CatImage, useGame } from "./shared"
import { Heart } from "./icons"
import "./checkup.css"

// A short double thump. Cancel pending audio if the player leaves the sheet.
function usePulse(mute: boolean) {
  const output = useRef<GainNode | null>(null)
  const token = useRef(0)
  function stop() {
    token.current++
    output.current?.disconnect()
    output.current = null
  }
  useEffect(() => {
    document.addEventListener("visibilitychange", stop)
    return () => {
      document.removeEventListener("visibilitychange", stop)
      stop()
    }
  }, [mute])
  return async () => {
    stop()
    if (mute || document.hidden) return
    const id = token.current
    const ctx = await resumeAudio()
    if (!ctx || document.hidden || id !== token.current) return
    const out = (output.current = ctx.createGain())
    out.connect(ctx.destination)
    const at = ctx.currentTime + 0.14
    for (const dt of [0, 0.15, 0.52, 0.67, 1.04, 1.19]) {
      const node = ctx.createOscillator()
      const gain = ctx.createGain()
      const t = at + dt
      node.frequency.setValueAtTime(165, t)
      node.frequency.exponentialRampToValueAtTime(70, t + 0.09)
      gain.gain.setValueAtTime(0, t)
      gain.gain.linearRampToValueAtTime(0.12, t + 0.009)
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.105)
      node.connect(gain).connect(out)
      node.start(t)
      node.stop(t + 0.11)
    }
  }
}

export default function Checkup({ done, price }: { done: boolean; price: number }) {
  const { g } = useGame()
  const c = g.cat!
  const [beats, setBeats] = useState(0)
  const pulse = usePulse(g.mute)
  const scope = useTool("listen", () => {
    setBeats((n) => n + 1)
    void pulse()
    return true
  })
  const sick = c.missed >= 3
  const headline = done
    ? "Bé đã được chăm sóc"
    : c.missed >= 5
      ? "Bé cần nhập viện"
      : sick
        ? "Bé bị ốm nhẹ"
        : price
          ? "Đến lịch khám định kỳ"
          : "Kiểm tra mắt, tai và lông"
  const detail = beats
    ? sick
      ? "Thình thịch… Bé nép vào tay bạn. Cùng đến phòng khám nhé."
      : "Thình thịch… Tiếng rừ rừ át cả tiếng tim!"
    : done
      ? c.recovering
        ? c.tasks.includes("food") && c.tasks.includes("water")
          ? "Ăn xong, bé cuộn đuôi, lim dim bên bạn."
          : "Bé đã chịu ngồi dậy. Mang hạt và nước tới nhé."
        : "Lần khám định kỳ tiếp theo vào ngày " + c.checkup + "."
      : "Kéo ống nghe đến trái tim hoặc chạm để nghe."
  return (
    <section className="checkup center">
      <h3>{headline}</h3>
      <div className="listen-space">
        <div className="listen-pet">
          <CatImage
            coat={coatOf(c)}
            accessory={c.house?.look}
            animated
            pose={sick ? "sick" : done || beats ? "content" : "normal"}
          />
          <button
            type="button"
            aria-label="Nghe tim bé"
            data-drop="listen"
            onClick={(e) => scope.tap(e.currentTarget)}
          >
            <Heart key={beats} size={20} fill="#ea5e55" />
          </button>
        </div>
        {scope.tool(
          "Ống nghe",
          false,
          <svg viewBox="0 0 40 40" shapeRendering="crispEdges" aria-hidden>
            <path
              fill="currentColor"
              d="M8 2h5v5H8V6H6v10h2v3h3v2h5v-2h3v-3h2V6h-2v1h-5V2h5v1h5v15h-2v3h-3v2h-3v7h2v2h8v-2h2V19h4v13h-3v3h-3v2H17v-2h-3v-3h-2v-8H8v-2H5v-4H3V3h5z"
            />
            <path
              fill="#408d93"
              d="M5 12h1v5h2v2h3v2h5v-2h3v-2h2v-5h1v6h-2v2h-2v2h-3v9h2v2h10v-2h2v-8h2v8h-3v3H17v-1h-2v-2h-1v-9h-4v-2H7v-2H5z"
            />
            <path fill="currentColor" d="M26 10h8v2h3v3h2v7h-2v3h-3v2h-8v-2h-3v-3h-2v-7h2v-3h3z" />
            <path fill="#4da59b" d="M27 12h6v2h3v9h-3v2h-6v-2h-3v-9h3z" />
            <path fill="#fcf4cf" d="M28 14h4v2h2v5h-2v2h-4v-2h-2v-5h2z" />
            <path fill="#f48a67" d="M9 3h3v3H9zm6 0h3v3h-3z" />
          </svg>,
        )}
      </div>
      <p aria-live="polite">{detail}</p>
    </section>
  )
}
