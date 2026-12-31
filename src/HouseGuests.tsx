import { age } from "./game"
import { CatImage, useGame } from "./shared"
import { pranks, residents } from "./house"
import { prankIndex } from "./houseState"
import { Sprite } from "./HouseStage"
import "./guestsAtHome.css"

export default function HouseGuests({ trick, roaming }: { trick: boolean; roaming: boolean }) {
  const { g, panel, open, update } = useGame()
  const c = g.cat!,
    h = c.house,
    idx = prankIndex(c, age(g))
  function visit(page: "family" | "tent" | "prank", focus?: number) {
    update((s) => {
      const a = (s.cat!.house ??= {})
      a.page = page
      if (page === "prank") a.prank = idx
      a.focus = focus
    })
    open("house")
  }
  if (trick && idx >= 0)
    return (
      <button className="loose-thing" aria-label={pranks[idx].name} onClick={() => visit("prank")}>
        <Sprite item={pranks[idx].move.item} />
      </button>
    )
  if (roaming) return null
  return (
    <>
      {h?.camp?.days[1] && (
        <button className="home-tent" aria-label="Lều của hai đứa" onClick={() => visit("tent")}>
          <Sprite item="tent" />
        </button>
      )}
      {h?.friends?.map((f, i) => {
        const v = residents[f.id]
        return (
          <button
            className={"house-friend buddy-" + i}
            key={f.id}
            aria-label={"Chăm " + v.name}
            onClick={() => visit("family", i + 1)}
          >
            <CatImage
              animated={panel === "intro"}
              pose={f.needs === 31 ? "lying" : f.needs & 1 ? "happy" : "normal"}
              coat={v.coat}
              accessory={f.look}
            />
          </button>
        )
      })}
    </>
  )
}
