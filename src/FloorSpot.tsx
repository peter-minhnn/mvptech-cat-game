import { clumps, pendingFloor } from "./careFace"
import { FloorMark } from "./FloorMark"
import { RoomTray } from "./LitterTray"
import { useGame } from "./shared"

export default function FloorSpot({ drawer }: { drawer: number }) {
  const { g, open, panel, preparing } = useGame()
  const c = g.cat!,
    f = pendingFloor(c)
  const watching = !f && panel === "intro" && !preparing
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
      {f ? <FloorMark mark={f.step === "fresh" ? f.kind : "damp"} /> : <RoomTray count={clumps(c)} />}
    </button>
  )
}
