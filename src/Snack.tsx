import { useEffect, useMemo, useRef, useState } from "react"
import { resumeAudio } from "./audio"
import { imprint } from "./houseState"
import { coatOf } from "./coats"
import { canInviteMuc, chooseFlavor, feedSnack, flavorFor, flavors } from "./flavor"
import { LunchInvite } from "./LunchInvite"
import { catPose, type Flavor } from "./game"
import { CatImage, useGame } from "./shared"
import { Pantry, useProp, type Act } from "./CareTools"
import "./snack.css"

// A few short, uneven bursts of filtered noise from the bag. No extra audio request.
export function useRustle(mute: boolean) {
  const playing = useRef<AudioBufferSourceNode | null>(null)
  const request = useRef(0)
  useEffect(() => {
    const stop = () => {
      request.current++
      playing.current?.stop()
      playing.current = null
    }
    document.addEventListener("visibilitychange", stop)
    return () => {
      document.removeEventListener("visibilitychange", stop)
      stop()
    }
  }, [mute])
  return async () => {
    if (mute || document.hidden) return
    const id = ++request.current
    const ctx = await resumeAudio()
    if (!ctx || id !== request.current || document.hidden) return
    playing.current?.stop()
    const sound = ctx.createBuffer(1, 4800, 24000)
    const samples = sound.getChannelData(0)
    for (const [start, len, amp] of [
      [0, 850, 0.056],
      [420, 320, 0.04],
      [1320, 1680, 0.08],
      [2410, 620, 0.043],
      [3230, 1340, 0.046],
    ]) {
      for (let i = 0; i < len; i++) samples[start + i] += (Math.random() - 0.5) * amp * (1 - i / len)
    }
    const node = ctx.createBufferSource()
    const filter = ctx.createBiquadFilter()
    filter.type = "bandpass"
    filter.frequency.value = 3600
    node.buffer = sound
    node.connect(filter).connect(ctx.destination)
    playing.current = node
    node.start()
  }
}

export function Bag({ flavor }: { flavor: Flavor }) {
  const fish = flavor === "tuna"
  return (
    <svg viewBox="0 0 36 38" shapeRendering="crispEdges" aria-hidden>
      <path fill="#482d3980" d="M1 34h34v3H1z" />
      <path
        fill="currentColor"
        d="M5 1h26v6h-1v3h1v4h1v6h1v11h-1v2h1v3H3v-3h1v-2H3V20h1v-6h1v-4h1V7H5z"
      />
      <path
        fill={fish ? "#478ba7" : "#e07c3e"}
        d="M7 3h22v2H7zm1 4h20v5h1v4h1v5h1v9h-2v2h2v2H5v-2h2v-2H5v-9h1v-5h1v-4h1z"
      />
      <path fill={fish ? "#88d7d7" : "#ffc66a"} d="M7 3h17v2H7zm1 4h16v5h1v17H7v-9h1zM7 31h17v2H7z" />
      <path fill="#fff0c2" d="M9 8h13v2H9zm1 4h15v2h3v3h2v8h-2v2H8v-2H6v-8h2v-3h2z" />
      {fish ? (
        <>
          <path fill="#28526b" d="M9 17h2v1h2v1h2v-2h3v-2h5v2h2v2h2v3h-2v2H15v-2h-2v1h-2v1H9z" />
          <path fill="#54a2be" d="M15 19h3v-2h4v2h-2v3h-5z" />
          <path fill="#fffefa" d="M22 18h2v2h-2z" />
        </>
      ) : (
        <>
          <path fill="#873c32" d="M11 20h2v1h2v-3h2v-3h7v1h2v6h-2v1h-6v-1h-2v3h-5v-1H9v-2h2z" />
          <path fill="#ed8a3b" d="M16 19h2v-3h5v1h2v4h-3v1h-4v-1h-2z" />
          <path fill="#fff8da" d="M12 22h3v2h-3zm7-5h3v2h-3z" />
        </>
      )}
      <path fill="#fff7de" d="M10 5h3v1h-3zm7 0h4v1h-4z" />
    </svg>
  )
}

// Fly to the chosen bag once. The player's next grab always takes over immediately.
function scoopFrom(bag: HTMLButtonElement) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  if (reduce.matches) return
  const scene = bag.parentElement!
  const spoon = scene.querySelector<SVGSVGElement>(".food svg")
  if (!spoon?.animate || scene.querySelector("[data-grab]")) return
  const start = spoon.getBoundingClientRect()
  const end = bag.getBoundingClientRect()
  const x = end.x + end.width / 2 - start.x - start.width * 0.68
  const y = end.y + end.height * 0.56 - start.y - start.height * 0.4
  const arc = spoon.animate(
    [
      { transform: "none" },
      { transform: "translate(" + x + "px," + y + "px) rotate(24deg)", offset: 0.35 },
      { transform: "translate(" + x + "px," + (y - 8) + "px) rotate(-10deg)", offset: 0.55 },
      { transform: "none" },
    ],
    { duration: 470, easing: "ease-in-out" },
  )
  const stop = () => arc.cancel()
  const events = new AbortController()
  for (const type of ["pointerdown", "keydown", "resize"])
    window.addEventListener(type, stop, { signal: events.signal, capture: true })
  reduce.addEventListener("change", stop, { signal: events.signal })
  arc.oncancel = arc.onfinish = () => events.abort()
}

function Spoon({ loaded }: { loaded: boolean }) {
  const image = useProp(loaded ? "loaded" : "spoon")
  if (image)
    return (
      <svg viewBox="0 0 100 100" aria-hidden>
        <image href={image} width="100" height="100" />
      </svg>
    )
  return (
    <svg viewBox="0 0 40 40" shapeRendering="crispEdges" aria-hidden>
      <path
        fill="currentColor"
        d="M2 29h2v-2h3v-2h3v-2h3v-2h3v-2h3v-2h2v-2h16v8h-2v3h-3v2H21v-2h-3v2h-3v2h-3v2H9v2H4v-1H2z"
      />
      <path fill="#f17655" d="M4 30h2v-2h3v-2h3v-2h3v-2h2v3h-2v2h-3v2H9v2H7v1H4z" />
      <path fill="#ffdd90" d="M5 29h2v2H5z" />
      <path fill="#92b4c4" d="M16 22h2v-2h3v-2h14v5h-2v2H21v-2h-5z" />
      <path fill="#fffce8" d="M20 18h15v2H20zm3 2h4v3h-4z" />
      {loaded && (
        <g className="scoop-grains">
          <path fill="#713d32" d="M20 18v-4h3v-3h4V9h5v3h3v3h2v3z" />
          <path
            fill="var(--crumb)"
            d="M22 15h3v2h-3zm3-3h3v2h-3zm4-2h2v3h-2zm2 4h3v2h-3zm-4 1h2v2h-2z"
          />
        </g>
      )}
    </svg>
  )
}

type Reaction = "sniff" | "love" | "sip" | "eat"

export default function Snack({ act }: { act: Act }) {
  const { g, update, meow } = useGame()
  const c = g.cat!,
    meal = c.refill!
  const flavor = flavorFor(c)
  const rustle = useRustle(g.mute)
  const [reaction, react] = useState<{ kind: Reaction }>()
  const scooped = useRef(false)
  const favorite = c.taste?.found ? flavors[c.taste.favorite].toLowerCase() : undefined
  const full = meal.water && meal.food
  const invite = full && canInviteMuc(g)
  const follow = useMemo(
    () => ({ current: { look: flavor === "tuna" ? -2 : 2, walkingUntil: 0 } }),
    [flavor],
  )
  useEffect(() => {
    if (!reaction) return
    const id = window.setTimeout(() => react(undefined), 1450)
    return () => clearTimeout(id)
  }, [reaction])
  function choose(f: Flavor, bag: HTMLButtonElement) {
    if (meal.food) return
    update((s) => chooseFlavor(s.cat!, f))
    void rustle()
    scooped.current = true
    if (g.motion) scoopFrom(bag)
    react({ kind: c.taste?.favorite === f ? "love" : "sniff" })
  }
  const serve: Act = (task) => {
    if (task !== "food") {
      if (!act(task)) return false
      react({ kind: "sip" })
      return true
    }
    let ok = false,
      favorite = false
    update((s) => {
      ok = feedSnack(s, meal.round)
      favorite = s.cat!.taste?.favorite === flavor
      if (ok) imprint(s.cat!, favorite ? "food" : "picky")
    })
    if (ok) {
      if (!scooped.current) void rustle()
      meow(favorite ? "happy" : "normal")
      react({ kind: favorite ? "love" : "eat" })
    }
    return ok
  }
  const bags = (["tuna", "chicken"] as const).map((f) => (
    <button
      key={f}
      type="button"
      className={"kibble " + f}
      onClick={(e) => choose(f, e.currentTarget)}
      aria-pressed={f === flavor}
      disabled={meal.food}
      data-favorite={!!favorite && c.taste?.favorite === f}
    >
      <Bag flavor={f} />
      {flavors[f]}
    </button>
  ))
  const pose =
    reaction?.kind === "love"
      ? flavor === "tuna" && !meal.food
        ? "batLeft"
        : "happy"
      : reaction || !meal.food
        ? "normal"
        : catPose(g, full)
  function hint() {
    if (invite)
      return c.lunch
        ? "Mực vẫn chờ bên cửa sổ. Đẩy tô tiếp nhé!"
        : "Bé mê " + favorite + "! Mời Mực ăn cùng nhé?"
    if (full && meal.round === 3)
      return favorite
        ? "Bé đã ăn đủ ba bữa. Món tủ là " + favorite + "!"
        : "Bé đã ăn đủ ba bữa. Mai thử vị còn lại nhé!"
    if (full)
      return favorite
        ? "Bé mê " + favorite + " nhất! Xem trong Nhật ký nhé."
        : "Bé no rồi! Bữa tới thử thêm vị còn lại nhé."
    if (meal.food)
      return favorite
        ? "Món tủ của bé là " + favorite + "! Thêm nước nhé."
        : "Bé ăn xong rồi. Rót thêm nước nhé!"
    if (reaction?.kind === "love") return "Bé nhón chân khều túi " + flavors[flavor].toLowerCase() + "!"
    if (reaction?.kind === "sniff")
      return favorite
        ? "Bé hít hà rồi quay mặt đi. Thử " + favorite + " nhé?"
        : "Bé hít hà… Đưa muỗng đến tô đỏ nhé."
    if (favorite) return "Bé thích " + favorite + ". Kéo muỗng tới tô đỏ nhé!"
    return "Chọn vị hạt, kéo muỗng đến tô đỏ hoặc chạm Đổ hạt."
  }
  return (
    <Pantry
      act={serve}
      tasting={{
        invite: invite ? <LunchInvite /> : undefined,
        bags,
        flavor,
        hint: hint(),
        spoon: <Spoon loaded={!meal.food || reaction?.kind === "love" || reaction?.kind === "eat"} />,
        cat: (
          <div className="snack-cat" data-reaction={reaction?.kind}>
            <CatImage
              coat={coatOf(c)}
              animated
              pose={pose}
              follow={meal.food ? undefined : follow}
              accessory={c.house?.look}
              reaction={
                reaction?.kind === "sniff" && favorite
                  ? { gesture: "avoid" }
                  : reaction?.kind === "love" && meal.food
                    ? { gesture: "eat" }
                    : reaction && reaction.kind !== "love"
                      ? { gesture: reaction.kind }
                      : undefined
              }
            />
          </div>
        ),
      }}
    />
  )
}
