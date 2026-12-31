import { inviteMuc } from "./flavor"
import { useGame } from "./shared"

export function LunchInvite({ journal = false }: { journal?: boolean }) {
  const { g, open, update } = useGame()
  const lunch = g.cat!.lunch
  return (
    <button
      className={journal ? "soft" : "gold"}
      onClick={() => {
        if (!lunch) update(inviteMuc)
        open("lunch")
      }}
    >
      {lunch?.day ? "Xem lại" : lunch ? "Tiếp tục" : "Mời Mực"}
    </button>
  )
}
