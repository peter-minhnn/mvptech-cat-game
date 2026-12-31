import { age } from "./game"
import { CatImage, useGame } from "./shared"
import { pranks, residents } from "./house"
import { prankIndex, pieces } from "./houseState"
import type { Trip } from "./room"
import { Sprite } from "./HouseStage"
import "./guestsAtHome.css"

export default function HouseGuests({ trick, trip }: { trick: boolean; trip?: Trip }) {
  const { g, panel, open, update } = useGame()
  const c = g.cat!,
    h = c.house,
    idx = h?.mess ? 2 : prankIndex(c, age(g))
  function visit(page: "family" | "tent" | "prank", focus?: number) {
    update((s) => {
      const a = (s.cat!.house ??= {})
      a.page = page
      if (page === "prank") a.prank = idx
      a.focus = focus
    })
    open("house")
  }
  return (
    <>
      {trick && idx >= 0 && (
        <button className="loose-thing" aria-label={pranks[idx].name} onClick={() => visit("prank")}>
          <Sprite item={pranks[idx].move.item} />
        </button>
      )}
      {pieces.map((p) => {
        const pos = h?.furnishing?.pieces[p]
        return (
          pos && (
            <span
              key={p}
              className={"home-piece item-" + p}
              style={{ left: pos[0] + "%", top: 60 + (pos[1] - 64) * 0.84 + "%" }}
            >
              <Sprite item={p} />
            </span>
          )
        )
      })}
      {h?.camp?.days[1] && (
        <button className="home-tent" aria-label="Lều của hai đứa" onClick={() => visit("tent")}>
          <Sprite item="tent" />
        </button>
      )}
      {h?.friends?.map((f, i) => {
        const v = residents[f.id]
        return (
          <button
            className={
              "house-friend buddy-" +
              i +
              (trip === "welcome" ? " come-home" : trip === "huddle" ? " curl-up" : "")
            }
            key={f.id}
            aria-label={"Chăm " + v.name}
            onClick={() => visit("family", i + 1)}
          >
            <CatImage
              animated={panel === "intro"}
              pose={
                trip === "huddle"
                  ? "sleeping"
                  : trip === "welcome"
                    ? "happy"
                    : f.needs === 31
                      ? "lying"
                      : f.needs & 1
                        ? "happy"
                        : "normal"
              }
              coat={v.coat}
              accessory={f.look}
            />
          </button>
        )
      })}
    </>
  )
}
