import { coatOf } from "./coats"
import { lazy, Suspense, useCallback, useEffect, useRef, useState, type CSSProperties } from "react"
import { age, level, type Cat } from "./game"
import { greeting } from "./trust"
import { CatImage, useGame } from "./shared"
import { Scene } from "./scenes"
import { drawRoom, pairCanvas } from "./roomArt"
import { furniture } from "./furniture"
import { CarriedWand } from "./Wand"
import { windowCharm } from "./events"
import { WindowCharm } from "./WindowCharm"
import {
  canExplore,
  isPair,
  nextTrip,
  personality,
  places,
  sky,
  type Place,
  type Trip,
  type Sky,
} from "./room"
import type { Pose } from "./pixels"
import "./room.css"

const PlayRoom = lazy(() => import("./PlayRoom"))
type Phase = "out" | "stay" | "back"
type Roam = { trip: Trip; phase: Phase }
const invitations: Record<Trip, string> = {
  basket: "Mơ thấy gì trong giỏ nhỉ?",
  window: "Có gì ngoài cửa sổ kìa!",
  drawer: "Ngăn kéo vừa động đậy!",
  plant: "Ai làm đất vương ra thế?",
  toy: "Lăn bóng với bé nhé?",
  hide: "Tìm thấy bé rồi!",
  bowl: "Meo… Có gì ăn không?",
  scratch: "Mài móng một chút nào!",
  dash: "Bắt được bé không?",
  welcome: "Bạn về rồi! Meo!",
  paw: "Khều khều… Vuốt bé chút đi!",
  wand: "Bé tha cần câu đến rủ chơi!",
  knock: "Ơ… ai làm rơi đồ thế?",
}
export const tripPlace: Partial<Record<Trip, Place>> = {
  window: "window",
  drawer: "drawer",
  plant: "plant",
  basket: "basket",
  toy: "toy",
  hide: "basket",
  bowl: "drawer",
  scratch: "scratch",
  dash: "toy",
  knock: "drawer",
}
export function invitationText(place: Trip, weather: Sky, cat: Cat) {
  if (place === "welcome") return greeting(cat).text
  if (weather.storm && place === "hide") return "Sấm rồi! Ngồi gần bé nhé?"
  if (weather.rain && place === "window") return "Cùng bé ngắm mưa nhé?"
  return invitations[place]
}

export function useWeather(day: number) {
  const [hour, setHour] = useState(() => new Date().getHours())
  useEffect(() => {
    const check = () => {
      if (!document.hidden) setHour(new Date().getHours())
    }
    const id = setInterval(check, 60000)
    document.addEventListener("visibilitychange", check)
    return () => {
      clearInterval(id)
      document.removeEventListener("visibilitychange", check)
    }
  }, [])
  return sky(day, hour)
}

// Only phase changes render React. The gait lives on the cat's pixel canvas.
export function useRoaming(cat: Cat | null, weather: Sky) {
  const { g, panel } = useGame()
  const [roam, move] = useState<Roam | null>(null)
  const turn = useRef(0)
  const welcome = useRef(true)
  const fed = cat?.tasks.includes("food")
  const enabled = !!(cat && canExplore(cat) && (fed || age(g) > 1) && panel === "intro" && g.motion)
  const { light, storm, rain } = weather
  const trait = cat && personality(cat)
  const post = cat?.items.post
  const runsToYou = !!cat && level(cat) >= 3
  useEffect(() => {
    if (!cat || !enabled) return
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let id: number
    function start() {
      const trip = welcome.current ? "welcome" : nextTrip(cat!, { light, storm, rain }, turn.current++)
      welcome.current = false
      const duration = trip === "dash" ? 600 : trip === "welcome" ? 900 : trip === "paw" ? 380 : 1400
      function rest() {
        move(null)
        id = window.setTimeout(start, trip === "welcome" ? 5900 : 10500 + Math.random() * 5500)
      }
      if (trip === "welcome" && !runsToYou) {
        move({ trip, phase: "stay" })
        id = window.setTimeout(rest, 1700)
        return
      }
      move({ trip, phase: "out" })
      id = window.setTimeout(() => {
        move({ trip, phase: "stay" })
        if (trip === "welcome") {
          id = window.setTimeout(rest, 1700)
          return
        }
        id = window.setTimeout(
          () => {
            move({ trip, phase: "back" })
            id = window.setTimeout(rest, duration)
          },
          trip === "dash" ? 300 : 4200,
        )
      }, duration)
    }
    const reset = () => {
      clearTimeout(id)
      move(null)
      if (document.hidden) welcome.current = true
      if (!reduced.matches && !document.hidden)
        id = window.setTimeout(start, welcome.current ? 120 : 8500)
    }
    reset()
    document.addEventListener("visibilitychange", reset)
    reduced.addEventListener("change", reset)
    return () => {
      clearTimeout(id)
      document.removeEventListener("visibilitychange", reset)
      reduced.removeEventListener("change", reset)
    }
  }, [enabled, fed, trait, post, light, storm, rain, g.day, runsToYou])
  return enabled ? roam : null
}

type Spot = [x: number, y: number, w: number, h: number]
function area(w: number, [x, y, width, height]: Spot): CSSProperties {
  return {
    left: (x / w) * 100 + "%",
    top: (y / 270) * 100 + "%",
    width: (width / w) * 100 + "%",
    height: (height / 270) * 100 + "%",
  }
}

function destination(w: number, trip: Trip): [number, number, number, Pose] {
  const { win, basket, drawer, scale, windowY, compact } = furniture(w)
  switch (trip) {
    case "welcome":
    case "paw":
    case "wand":
      return [w / 2, 200, 1, "happy"]
    case "knock":
      return [drawer + 21 * scale, 174, 0.53, "happy"]
    case "window":
      return [win + 28, windowY + 58, 0.41, "normal"]
    case "plant":
      return [win + 18, windowY + 60, 0.4, "happy"]
    case "drawer":
      return [drawer + 26 * scale, 176, 0.51, "normal"]
    case "basket":
      return [basket, 170, 0.51 * scale, "sleeping"]
    case "hide":
      return [compact ? w - 22 : basket - 44, compact ? 151 : 174, 0.48, "peeking"]
    case "toy":
      return [w / 2 + Math.min(59, w * 0.29), 206, 0.68, "happy"]
    case "bowl":
      return [w / 2 - Math.min(54, w * 0.26), 213, 0.72, "hungry"]
    case "scratch":
      return [compact ? 26 : win + 41, compact ? 214 : 184, 0.53, "happy"]
    case "dash":
      return [Math.max(23, w * 0.12), 201, 0.61, "walking"]
  }
}

// Sample the latest pointer position at the same cadence as the pixel sprite.
function useChase(cat: Cat | null, enabled: boolean) {
  const button = useRef<HTMLButtonElement>(null)
  const follow = useRef({ look: 0, walkingUntil: 0 })
  const dragged = useRef(false)
  const trait = cat && personality(cat)
  useEffect(() => {
    const el = button.current
    if (!el || !enabled) return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const reach = trait === "timid" ? 0.09 : trait === "playful" ? 0.26 : 0.17
    let startX = 0,
      desired = 0,
      offset = 0,
      timer = 0,
      home = 0
    const sample = () => {
      timer = 0
      const delta = desired - offset
      if (Math.abs(delta) < 4) return
      el.classList.toggle("chase-west", delta < 0)
      el.style.setProperty("--follow", desired + "px")
      follow.current.walkingUntil = performance.now() + 360
      offset = desired
    }
    const reset = () => {
      clearTimeout(timer)
      clearTimeout(home)
      timer = 0
      desired = offset = 0
      el.style.removeProperty("--follow")
      el.classList.remove("chase-west")
      follow.current = { look: 0, walkingUntil: 0 }
    }
    const down = (e: PointerEvent) => {
      startX = e.clientX
      dragged.current = false
    }
    const move = (e: PointerEvent) => {
      if (!e.isPrimary || document.hidden || reduce.matches) return
      if (
        !(e.target instanceof Element) ||
        !e.target.closest(".home") ||
        e.target.closest(".hud,.extras,.dock,.pledge,.room-spot,.yarn")
      )
        return
      if (e.buttons && Math.abs(e.clientX - startX) > 9) dragged.current = true
      const x = e.clientX - window.innerWidth / 2
      const max = Math.min(window.innerWidth * reach, window.innerWidth * 0.5 - el.clientWidth * 0.41)
      desired = Math.round(Math.max(-max, Math.min(x * 0.65, max)))
      follow.current.look = Math.round(Math.max(-3, Math.min(3, (x - offset) / 28)))
      if (!timer) timer = window.setTimeout(sample, 80)
      clearTimeout(home)
      home = window.setTimeout(() => {
        desired = 0
        follow.current.look = 0
        sample()
      }, 1300)
    }
    window.addEventListener("pointerdown", down)
    window.addEventListener("pointermove", move)
    document.addEventListener("visibilitychange", reset)
    reduce.addEventListener("change", reset)
    return () => {
      reset()
      window.removeEventListener("pointerdown", down)
      window.removeEventListener("pointermove", move)
      document.removeEventListener("visibilitychange", reset)
      reduce.removeEventListener("change", reset)
      dragged.current = false
    }
  }, [enabled, trait])
  return { button, follow, dragged }
}

export function Room({
  cat,
  weather,
  roam,
  pose,
  gift,
  suggest,
  explore,
  invite,
  pet,
}: {
  cat: Cat | null
  weather: Sky
  roam: Roam | null
  pose: Pose
  gift?: string
  suggest?: Place
  explore: (p: Place) => void
  invite: (t: Trip) => void
  pet: () => void
}) {
  const { g, open, panel } = useGame()
  const stage = useRef<HTMLCanvasElement>(null)
  const chase = useChase(
    cat,
    !!(cat && canExplore(cat) && pose !== "shy" && !roam && panel === "intro" && g.motion),
  )
  const day = cat ? age(g) : undefined
  const [w, resize] = useState(270)
  const nook = cat?.choices?.[1],
    stamp = cat?.choices?.[14],
    clip = cat?.choices?.[52],
    frame = cat?.room?.frame
  const post = !!cat?.items.post,
    coat = cat ? coatOf(cat) : undefined
  const [pair, setPair] = useState<HTMLCanvasElement>()
  useEffect(() => {
    if (!coat || !isPair(frame)) return
    let active = true
    pairCanvas(coat, frame).then((canvas) => {
      if (active) setPair(canvas)
    })
    return () => {
      active = false
      setPair(undefined)
    }
  }, [coat, frame])
  const photo = isPair(frame) ? pair : frame
  const { light, rain, storm } = weather
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number) => {
      resize(width)
      drawRoom(ctx, width, {
        nook,
        stamp,
        clip,
        weather: { light, rain, storm },
        coat,
        photo,
        post,
        day,
      })
    },
    [nook, stamp, clip, light, rain, storm, coat, photo, post, day],
  )
  if (!cat) return <Scene draw={draw} />
  const charm = windowCharm(cat)
  const { drawer, scale, win, windowY, basket, frameX, frameY, compact } = furniture(w)
  const reach = canExplore(cat)
  const playing = panel === "games" && reach
  const round = playing && !!cat.match
  const spot = (place: Place | "frame", bounds: Spot, key: string = place) => {
    if (place !== "frame" && !reach) return null
    const label =
      key === "nook"
        ? nook === 0
          ? "Hộp trú"
          : "Khăn sọc"
        : key === "plant-two"
          ? "Cây bên tủ"
          : place === "frame"
            ? "Khung ảnh"
            : places[place]
    return (
      <button
        key={key}
        aria-label={label}
        title={label}
        style={area(w, bounds)}
        className={"room-spot spot-" + place + (suggest === place && key === place ? " sparkle" : "")}
        onClick={() => (place === "frame" ? open("photos") : explore(place))}
      />
    )
  }
  const [x, y, k, rest] = destination(w, roam?.trip ?? "window")
  const left = x < w / 2
  const staying = roam?.phase === "stay"
  const hello = staying && roam.trip === "welcome" ? greeting(cat) : undefined
  const walking = !!roam && !staying
  const direction = roam?.phase === "back" ? !left : left
  const size = Math.min(k, (Math.min(x, w - x) * 2) / Math.min(w * 0.75, 119))
  const style = roam
    ? ({
        "--dx": (x / w - 0.5) * 100 + "vw",
        "--dy": "calc(var(--ground) - " + ((270 - y) / 270) * 100 + "dvh)",
        "--scale": size,
        "--duration": roam.trip === "dash" ? "600ms" : "1400ms",
      } as CSSProperties)
    : undefined
  return (
    <>
      <Scene draw={draw} />
      {weather.rain && (panel === "intro" || round) && (
        <div className="window-rain" aria-hidden style={area(w, [win + 24, windowY + 28, 40, 50])}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <i key={i} style={{ left: i * 17 + 3 + "%", animationDelay: -i * 0.29 + "s" }} />
          ))}
        </div>
      )}
      {charm && (
        <div className="charm-hook" style={area(w, [win + 24, windowY + 14, 16, 24])}>
          <WindowCharm {...charm} />
        </div>
      )}
      {spot("window", [win + 24, windowY + 20, 48, 34])}
      {spot("plant", [win + 16, windowY + 47, 24, 24])}
      {!compact && spot("plant", [drawer + 12, 122, 34, 40], "plant-two")}
      {spot("drawer", [drawer + 25 * scale, 173 - 16 * scale, 50 * scale, 32 * scale])}
      {spot("basket", [basket, 166, 50 * scale, 30 * scale])}
      {spot("frame", [frameX + (compact ? 12 : 17), frameY + 11, compact ? 24 : 34, 22])}
      {nook !== undefined &&
        spot("basket", [compact ? w - 17 : basket - 45, compact ? 138 : 161, 31, 23], "nook")}
      {post && spot("scratch", [compact ? 14 : win + 25, compact ? 195 : 166, 24, 40])}
      {roam?.trip === "knock" && roam.phase !== "out" && (
        <span
          aria-hidden
          className="tumble"
          style={area(w, [drawer + Math.round(50 * scale) - 6, 166 - Math.round(31 * scale), 10, 10])}
        />
      )}
      <div className="rug" />
      <div className="dish" />
      <button
        type="button"
        className={"yarn" + (suggest === "toy" ? " sparkle" : "")}
        disabled={!reach}
        title="Bóng len"
        aria-label="Bóng len"
        onClick={() => explore("toy")}
      >
        <span />
      </button>
      <button
        ref={chase.button}
        tabIndex={round ? -1 : 0}
        aria-hidden={round}
        aria-label={staying ? invitationText(roam.trip, weather, cat) : "Vuốt ve " + cat.name}
        className={
          "pet" +
          (cat.stamps >= 14 ? " grown" : "") +
          (roam ? " roam " + roam.phase + " to-" + roam.trip : "") +
          (walking && direction ? " west" : "")
        }
        style={style}
        onClick={(e) => {
          if (e.detail && chase.dragged.current) return
          if (staying) invite(roam.trip)
          else pet()
        }}
      >
        <CatImage
          animated={panel === "intro"}
          stage={round ? stage : undefined}
          follow={!roam ? chase.follow : undefined}
          reaction={hello}
          pose={
            round
              ? "normal"
              : roam
                ? walking && roam.trip !== "paw" && !(roam.trip === "wand" && roam.phase === "back")
                  ? "walking"
                  : (hello?.pose ?? rest)
                : pose
          }
          gift={!roam ? gift : undefined}
          coat={coatOf(cat)}
        />
        {roam?.trip === "toy" && roam.phase === "back" && <span className="carried-yarn" />}
        {roam?.trip === "basket" && staying && <span className="tucked" />}
        {roam?.trip === "wand" && roam.phase !== "back" && <CarriedWand />}
      </button>
      {playing && (
        <Suspense
          fallback={
            <div className="notice" role="status">
              Đang lấy đồ chơi…
            </div>
          }
        >
          <PlayRoom stage={stage} roomWidth={w} />
        </Suspense>
      )}
    </>
  )
}
