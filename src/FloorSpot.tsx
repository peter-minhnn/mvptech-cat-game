import { useLayoutEffect } from "react"
import { pendingFloor, spill } from "./floor"
import { FloorMark } from "./FloorMark"
import { useGame } from "./shared"

export default function FloorSpot({ drawer }: { drawer: number }) {
  const { g, open, update, panel, preparing } = useGame()
  const c = g.cat!,
    f = pendingFloor(c)
  const day = g.day
  // A lazy panel keeps the room visible until its tools load. Pause from the tap.
  const watching = !f && panel === "intro" && !preparing
  useLayoutEffect(() => {
    if (!watching) return
    let id: number
    const pause = () => window.clearTimeout(id)
    const resume = () => {
      pause()
      if (!document.hidden)
        id = window.setTimeout(() => {
          if (!document.hidden) update((s) => spill(s, day))
        }, 15000)
    }
    resume()
    document.addEventListener("visibilitychange", resume)
    window.addEventListener("pagehide", pause)
    window.addEventListener("pageshow", resume)
    return () => {
      pause()
      document.removeEventListener("visibilitychange", resume)
      window.removeEventListener("pagehide", pause)
      window.removeEventListener("pageshow", resume)
    }
  }, [watching, day, update])
  const vet = c.missed >= 3
  return (
    <button
      type="button"
      className="floor-spot"
      data-place={f?.spot ?? (watching ? "tray" : "idle")}
      style={f?.spot === "drawer" ? { left: drawer + "%" } : undefined}
      aria-label={
        f
          ? "Dọn sàn " + (f.spot === "drawer" ? "cạnh chân tủ" : "cạnh thảm")
          : vet
            ? "Đưa bé đi khám"
            : "Kiểm tra khay cát"
      }
      onClick={() => open(f ? "floor" : vet ? "vet" : "clean")}
    >
      <FloorMark mark={!f ? "tray" : f.step === "fresh" ? f.kind : "damp"} />
    </button>
  )
}
