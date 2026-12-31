import { coatOf } from "./coats"
import { prankIndex, growth, keeps } from "./houseState"
import MatToy from "./MatToy"
import { floorWarning, pendingFloor } from "./floor"
import {
  lazy,
  startTransition,
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  useTransition,
  type CSSProperties,
} from "react"
import { festival, invitation } from "./neighbors"
import { mailFor, type PawInk } from "./postcard"
import { currentPlot, plotsFor, sillFor } from "./gardenGame"
import { PawPrint } from "./icons"
import { age, careSigns, level, serving, type Cat } from "./game"
import { greeting } from "./trust"
import { learned, names, showOff, type Trick } from "./skills"
import { TrickCat } from "./TrickCat"
import { designs, furnishings } from "./decor"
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
  leadTo,
  nextTrip,
  personality,
  places,
  sky,
  type Place,
  type Trip,
  type Sky,
} from "./room"
import type { Pose, Gesture } from "./pixels"
import "./room.css"

const PlayRoom = lazy(() => import("./PlayRoom"))
const HouseGuests = lazy(() => import("./HouseGuests"))
const FloorSpot = lazy(() => import("./FloorSpot"))
const tray = { gesture: "tray" } as const
const ask = { gesture: "ask" } as const
const push = { gesture: "push" } as const
const TrailRoom = lazy(() => import("./TrailRoom"))
const SleepToy = lazy(() => import("./TrailGift"))
const NightLight = lazy(() => import("./NightLight"))
const GardenPlant = lazy(() => import("./GardenPlant"))
const SillCharm = lazy(() => import("./SillCharm"))
const JobCharm = lazy(() => import("./JobCharm"))
const Piece = lazy(() => import("./DecorArt").then((m) => ({ default: m.Piece })))
const Accent = lazy(() => import("./DecorArt").then((m) => ({ default: m.Accent })))
type Phase = "out" | "stay" | "back"
type Roam = { trip: Trip; phase: Phase; trick?: Trick }
function travelTime(trip: Trip, day: number) {
  if (trip === "ambush") return 700
  if (trip === "welcome") return 900
  if (trip === "paw") return 380
  const slow = growth(day) === 2
  if (trip === "bowl") return slow ? 1200 : 900
  if (trip === "nudge") return slow ? 900 : 600
  return slow ? 1750 : trip === "dash" ? 600 : 1400
}
const invitations: Record<Trip, string> = {
  fetch: "Bé tha đồ tới. Kéo thử nhé!",
  ambush: "Suỵt… Bé sắp vồ kìa!",
  bench: "Chừa cho bạn nửa ghế nè!",
  perch: "Bé nhảy lên bàn ngắm nhà.",
  sprawl: "Bé nằm đè lên đồ chơi rồi!",
  wash: "Bé đang liếm chân, rửa mặt.",
  yawn: "Ngáp một cái dài ơi là dài…",
  stretch: "Duỗi chân ra một chút nào!",
  doze: "Bé ngủ gật trên thảm rồi.",
  drink: "Bé ghé tô uống một ngụm nước.",
  sniff: "Đồ mới! Để bé ngửi thử…",
  huddle: "Hai bé rúc vào nhau nghe mưa.",
  sneeze: "Hắt xì! Ngồi bên bé nhé?",
  basket: "Mơ thấy gì trong giỏ nhỉ?",
  rug: "Bé rủ bạn chơi trên thảm!",
  window: "Có gì ngoài cửa sổ kìa!",
  drawer: "Ngăn kéo vừa động đậy!",
  plant: "Ai làm đất vương ra thế?",
  toy: "Lăn bóng với bé nhé?",
  hide: "Tìm thấy bé rồi!",
  bowl: "Meo… Có gì ăn không?",
  nudge: "Đến lượt bạn đẩy lại nè!",
  scratch: "Mài móng một chút nào!",
  dash: "Bắt được bé không?",
  welcome: "Bạn về rồi! Meo!",
  paw: "Khều khều… Vuốt bé chút đi!",
  wand: "Bé tha cần câu đến rủ chơi!",
  knock: "Ơ… ai làm rơi đồ thế?",
  show: "Bé khoe trò mới!",
}
export const tripPlace: Partial<Record<Trip, Place>> = {
  window: "window",
  drawer: "drawer",
  plant: "plant",
  basket: "basket",
  toy: "toy",
  hide: "basket",
  scratch: "scratch",
  dash: "toy",
  knock: "drawer",
}
export function invitationText(place: Trip, weather: Sky, cat: Cat, trick?: Trick) {
  if (place === "bowl" && serving(cat).food && !serving(cat).water) return "Bé đang tìm nước uống!"
  if (place === "bowl" && serving(cat).food)
    return cat.tasks.includes("treat") ? "Bé liếm sạch đĩa rồi!" : "Bé ngó nghiêng tìm pate…"
  if (place === "show" && trick) return "Xem bé " + names[trick].toLowerCase() + " nè!"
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
  const lastShift = useRef(g.shifts)
  const returning = useRef(false)
  const { basket, rug } = furnishings(g)
  const previous = useRef({ basket, rug })
  const known = cat && learned(cat).length
  const fed = cat?.tasks.includes("food")
  const lead = cat && leadTo(g, weather.storm)
  const meal = cat && serving(cat)
  const signal =
    cat && lead && meal && [g.day, cat.arrival, lead, meal.round, meal.food, meal.water].join("/")
  const shown = useRef<string | null>(null)
  const ready = !!(lead || fed || age(g) > 1 || g.shifts)
  const enabled = !!(cat && canExplore(cat) && panel === "intro" && g.motion)
  const { light, storm, rain } = weather
  const trait = cat && personality(cat)
  const post = cat?.items.post
  const layout = cat?.house?.furnishing
  const sniff = layout?.sniff
  const placement = sniff ? sniff + ":" + layout.pieces[sniff] : ""
  const inspected = useRef(placement)
  const friends = cat?.house?.friends?.length
  const cared = cat?.house?.comfort?.step
  const watered = meal?.water
  const runsToYou = !!cat && level(cat) >= 3
  useEffect(() => {
    turn.current = 0
  }, [known, g.day])
  useEffect(() => {
    if (g.shifts > lastShift.current) welcome.current = returning.current = true
    lastShift.current = g.shifts
    // Only a change in the room, never a preview or a restored save, invites a first visit.
    let placed: Trip | undefined =
      basket !== previous.current.basket ? "basket" : rug !== previous.current.rug ? "rug" : undefined
    previous.current = { basket, rug }
    if (!placement) inspected.current = ""
    let inspect = placement !== inspected.current
    if (!cat || !enabled || (!ready && !placed && !inspect)) {
      move(null)
      return
    }
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const waiting = () => (signal && signal !== shown.current ? lead : undefined)

    function activity(): Trip {
      const i = turn.current
      if (inspect) {
        inspect = false
        inspected.current = placement
        return "sniff"
      }
      if (!i && cat!.house?.mess) return "knock"
      if (!i && storm && cared !== 2) return "hide"
      if (!i && rain && friends) return "huddle"
      if (!i && age(g) % 4 === 2 && !cared) return "sneeze"
      if (!i && cat!.house?.toys?.length) return "fetch"
      if (i % 6 === 3)
        return growth(age(g)) === 2
          ? "bench"
          : (["ambush", "perch", "bench", "sprawl", "fetch"] as const)[(age(g) + Math.floor(i / 6)) % 5]
      if (i % 5 === 1 && prankIndex(cat!, age(g)) !== -1) return "knock"
      if (i % 2 === 0) {
        const cycle: Trip[] = [
          "wash",
          "stretch",
          "yawn",
          "doze",
          watered ? "drink" : "bowl",
          "window",
          growth(age(g)) === 2 ? "doze" : "dash",
        ]
        return cycle[(i / 2 + age(g) - 1) % cycle.length]
      }
      return nextTrip(cat!, { light, storm, rain }, Math.floor(i / 2))
    }
    let id: number
    function start() {
      const guide = !placed && !inspect && !welcome.current && waiting()
      const trick =
        !guide &&
        !placed &&
        !welcome.current &&
        !storm &&
        turn.current % 6 !== 3 &&
        !(turn.current === 0 && cat!.house?.toys?.length)
          ? showOff(cat!, turn.current)
          : undefined
      let trip: Trip
      if (placed) trip = placed
      else if (inspect && !returning.current) trip = activity()
      else if (welcome.current) trip = "welcome"
      else if (guide) trip = guide
      else if (trick) trip = "show"
      else if (rug !== "blue" && fed && !storm && turn.current % 8 === 3) trip = "rug"
      else trip = activity()
      if (!guide && !placed && !welcome.current) turn.current++
      placed = undefined
      welcome.current = false
      const run = returning.current || runsToYou
      returning.current = false
      const duration = travelTime(trip, age(g))
      function rest() {
        move(null)
        if (ready)
          id = window.setTimeout(
            start,
            waiting() ? 1700 : trip === "welcome" ? 5900 : 10500 + Math.random() * 5500,
          )
      }
      if (
        trip === "show" ||
        trip === "rug" ||
        ["wash", "yawn", "stretch", "doze", "huddle", "sneeze", "fetch"].includes(trip) ||
        (trip === "welcome" && !run)
      ) {
        move({ trip, phase: "stay", trick })
        id = window.setTimeout(rest, trip === "welcome" ? 1700 : 3400)
        return
      }
      move({ trip, phase: "out" })
      id = window.setTimeout(() => {
        if (guide && signal) shown.current = signal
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
      if (document.hidden) welcome.current = returning.current = true
      if (!reduced.matches && !document.hidden && (ready || placed || inspect))
        id = window.setTimeout(
          start,
          placed || welcome.current ? 120 : inspect ? 450 : waiting() ? 1700 : 8500,
        )
    }
    reset()
    document.addEventListener("visibilitychange", reset)
    reduced.addEventListener("change", reset)
    return () => {
      clearTimeout(id)
      document.removeEventListener("visibilitychange", reset)
      reduced.removeEventListener("change", reset)
    }
  }, [
    enabled,
    signal,
    ready,
    basket,
    rug,
    fed,
    trait,
    post,
    light,
    storm,
    rain,
    g.day,
    g.shifts,
    runsToYou,
    known,
    friends,
    placement,
    watered,
    cared,
  ])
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
    case "ambush":
      return [drawer + 25 * scale, 173 - 31 * scale, 0.39, "normal"]
    case "bench":
      return [w * 0.72, 157, 0.38, "lying"]
    case "perch":
      return [w * 0.32, 143, 0.39, "normal"]
    case "sprawl":
      return [w / 2 + Math.min(w * 0.25, 42), 204, 0.66, "lying"]
    case "fetch":
    case "welcome":
    case "wash":
    case "yawn":
    case "sneeze":
      return [w / 2, 200, 1, "normal"]
    case "doze":
    case "huddle":
      return [w / 2, 200, 1, "sleeping"]
    case "stretch":
      return [w / 2, 200, 1, "lying"]
    case "drink":
      return [w / 2 - Math.min(48, w * 0.22), 210, 0.62, "normal"]
    case "sniff":
      return [w / 2, 200, 0.55, "normal"]
    case "show":
    case "rug":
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
      return [w / 2, 200, 0.83, "hungry"]
    case "nudge":
      return [w / 2, 200, 0.92, "bat"]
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
        e.target.closest(".hud,.extras,.dock,.pledge,.room-spot,.yarn,.dish-hit")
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
  sleepGift,
  weather,
  roam,
  pose,
  gift,
  suggest,
  explore,
  invite,
  pet,
  onMat,
  setMat,
}: {
  cat: Cat | null
  sleepGift?: PawInk
  weather: Sky
  roam: Roam | null
  pose: Pose
  gift?: string
  suggest?: Place
  explore: (p: Place) => void
  invite: (t: Trip) => void
  pet: () => void
  onMat: boolean
  setMat: (v: boolean) => void
}) {
  const { g, open, panel } = useGame()
  const stage = useRef<HTMLCanvasElement>(null)
  const [loadingTrail, startTrail] = useTransition()
  const warning = floorWarning(g)
  const dirty = cat && !cat.asleep && pendingFloor(cat)
  const [peek, peekAt] = useState(false)
  const [catchPose, reactToBall] = useState<Pose>()
  useEffect(() => {
    if (!peek) return
    const timer = setTimeout(() => peekAt(false), 950)
    return () => clearTimeout(timer)
  }, [peek])
  const chase = useChase(
    cat,
    !!(
      cat &&
      !onMat &&
      !dirty &&
      canExplore(cat) &&
      pose !== "shy" &&
      !roam &&
      panel === "intro" &&
      g.motion
    ),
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
  const spilled = roam?.trip === "plant" && roam.phase !== "out"
  const keepsake = !!cat?.lessons?.keepsake
  const lights = cat && festival(cat)
  const plots = cat?.postcard?.trail?.opened ? plotsFor(cat, day!) : []
  const garden = plots.length > 0
  const { basket: bed, rug } = furnishings(g)
  const customBasket = !!cat && bed !== "wicker"
  const wall = cat?.house?.furnishing?.wall
  const draw = useCallback(
    (ctx: CanvasRenderingContext2D, width: number) => {
      resize(width)
      drawRoom(ctx, width, {
        nook,
        stamp,
        garden,
        clip,
        weather: { light, rain, storm },
        coat,
        photo,
        post,
        day,
        spilled,
        keepsake,
        lights: lights ?? undefined,
        customBasket,
        wall,
      })
    },
    [
      nook,
      stamp,
      garden,
      clip,
      light,
      rain,
      storm,
      coat,
      photo,
      post,
      day,
      spilled,
      keepsake,
      lights,
      customBasket,
      wall,
    ],
  )
  if (!cat) return <Scene draw={draw} />
  const charm = windowCharm(cat)
  const mail = lights !== undefined && mailFor(g)
  const letter =
    mail && !mail.reply
      ? ({ panel: "postcard", label: "Bưu thiếp từ Mực" } as const)
      : invitation(g) !== undefined
        ? ({ panel: "neighbors", label: "Bạn bên cửa sổ" } as const)
        : undefined
  const { drawer, scale, win, windowY, basket, frameX, frameY, compact } = furniture(w)
  const reach = canExplore(cat)
  const toy = cat.house?.toy ?? 0
  const playing = panel === "games" && reach
  const round = playing && !!cat.match
  const tracking = panel === "trail" && mail && mail.reply
  const atBowl = roam?.trip === "bowl"
  const nudging = roam?.trip === "nudge"
  const favorite = cat.house?.toys?.length ? keeps(cat.house) : toy
  const meal = serving(cat)
  const thirsty = meal.food && !meal.water
  const signs =
    (!roam || atBowl || nudging) && !round && !tracking && !catchPose ? careSigns(g) : undefined
  const plot = currentPlot(cat, plots)
  const sill = sillFor(cat, plots)
  const display = cat.regulars?.display
  // Sit on the two books in drawRoom. Under the window, leave the sill clear.
  const bookX = drawer + Math.round(50 * scale) - 17
  const bookTop = 163 - Math.round(31 * scale)
  const charmSize = bookX + 10 <= win - 2 ? 20 : Math.min(20, bookTop - windowY - 62)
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
  const layout = cat.house?.furnishing
  const found = roam?.trip === "sniff" && layout?.sniff && layout.pieces[layout.sniff]
  const [x, y, k, rest] = found
    ? [(w * found[0]) / 100, 164 + (found[1] - 64) * 1.3, 0.5, "normal" as const]
    : destination(w, roam?.trip ?? "window")
  const left = atBowl || x < w / 2
  const staying = roam?.phase === "stay"
  const item = staying && roam.trip === "basket" ? bed : staying && roam.trip === "rug" ? rug : undefined
  const design = item && designs[item]
  const bedStyle = area(w, [basket, 167 - 4 * scale, 56 * scale, 36 * scale])
  const hello = staying && roam.trip === "welcome" ? greeting(cat) : undefined
  const response: Partial<Record<Trip, Gesture>> = {
    wash: "wash",
    drink: "sip",
    yawn: "yawn",
    stretch: "stretch",
    sniff: "sniff",
    sneeze: "sneeze",
    hide: "startle",
  }
  const action = peek ? "peek" : staying ? response[roam.trip] : undefined
  const bowlPose = thirsty ? "thirsty" : meal.food ? "normal" : "hungry"
  const gesture = atBowl ? ask : nudging ? push : undefined
  const walking = !!roam && !staying
  const direction = roam?.phase === "back" ? !left : left
  const size = Math.min(k, (Math.min(x, w - x) * 2) / Math.min(w * 0.75, 119))
  const style = roam
    ? ({
        // Both objects sit on the rug, measured in cat widths even on a wide screen.
        "--dx": atBowl
          ? "calc(-0.225 * var(--size))"
          : nudging
            ? "calc(0.15 * var(--size))"
            : (x / w - 0.5) * 100 + "vw",
        "--dy": atBowl || nudging ? "0px" : "calc(var(--ground) - " + ((270 - y) / 270) * 100 + "dvh)",
        "--scale": size,
        "--duration": travelTime(roam.trip, day!) + "ms",
      } as CSSProperties)
    : undefined
  return (
    <>
      <Scene draw={draw} />
      {display !== undefined && !round && !tracking && (
        <Suspense fallback={null}>
          <div
            className="job-display"
            role="img"
            aria-label="Kỷ vật khách quen"
            data-job={display}
            style={area(w, [bookX, bookTop - (11 * charmSize) / 24, charmSize, charmSize])}
          >
            <JobCharm job={display} />
          </div>
        </Suspense>
      )}
      {weather.rain && (panel === "intro" || round || tracking) && (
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
      {sill && (
        <Suspense fallback={null}>
          <div className="room-sill" data-item={sill} style={area(w, [win + 10, windowY + 14, 12, 20])}>
            <SillCharm item={sill} />
          </div>
        </Suspense>
      )}
      {spot("window", [win + 24, windowY + 26, 48, 32])}
      {spot("plant", [win + 16, windowY + 47, 24, 24])}
      {!compact && spot("plant", [drawer + 12, 122, 34, 40], "plant-two")}
      {spot("drawer", [drawer + 25 * scale, 173 - 16 * scale, 50 * scale, 32 * scale])}
      {spot("basket", [basket, 166, 50 * scale, 30 * scale])}
      {spot("frame", [frameX + (compact ? 12 : 17), frameY + 11, compact ? 24 : 34, 22])}
      {plot && !tracking && !round && (
        <button
          type="button"
          className={
            "room-spot garden-invite" +
            (plots.some((p) => p.stage !== "sprout" && !p.plant?.visit?.photo) ? " garden-ready" : "")
          }
          style={area(w, [win + 36, windowY + 46, 19, 24])}
          disabled={!reach}
          aria-label="Vườn sao bên cửa sổ"
          title="Vườn sao bên cửa sổ"
          onClick={() => startTransition(() => open("garden"))}
        >
          <Suspense fallback={<PawPrint />}>
            <GardenPlant plot={plot} small />
          </Suspense>
        </button>
      )}
      {mail && mail.reply && !mail.giftDay && !tracking && (
        <button
          type="button"
          className={"room-spot trail-invite " + mail.reply.ink}
          style={area(w, [win + 36, windowY + 54, 18, 16])}
          aria-label="Theo dấu chân Mực"
          title="Theo dấu chân Mực"
          disabled={loadingTrail}
          aria-busy={loadingTrail}
          onClick={() => startTrail(() => open("trail"))}
        >
          <PawPrint />
        </button>
      )}
      {letter && (
        <button
          className="room-spot neighbor-letter"
          style={area(w, [win + 36, windowY + 54, 18, 16])}
          aria-label={letter.label}
          title={letter.label}
          onClick={() => startTransition(() => open(letter.panel))}
        >
          <svg aria-hidden viewBox="0 0 22 17" shapeRendering="crispEdges">
            <path fill="currentColor" d="M0 1h22v16H0z" />
            <path fill={mail ? "#69b8dd" : "#ffdc68"} d="M1 2h20v13H1z" />
            <path fill={mail ? "#395080" : "#c37e39"} d="M1 3h20v2L11 12 1 5z" />
            <path fill={mail ? "#dcf7ff" : "#fff1ae"} d="M1 2h20L11 10z" />
            <path fill="#c53e49" d="M7 6h3v1h2V6h3v4h-2v2H9v-2H7z" />
          </svg>
        </button>
      )}
      {nook !== undefined &&
        spot("basket", [compact ? w - 17 : basket - 45, compact ? 138 : 161, 31, 23], "nook")}
      {post && spot("scratch", [compact ? 14 : win + 25, compact ? 195 : 166, 24, 40])}
      {reach &&
        !round &&
        !tracking &&
        !warning &&
        !dirty &&
        (!!layout ||
          cat.house?.mess ||
          !!cat.house?.friends?.length ||
          roam?.trip === "knock" ||
          !!cat.house?.camp?.days[1]) && (
          <Suspense fallback={null}>
            <HouseGuests
              trick={!!cat.house?.mess || (roam?.trip === "knock" && roam.phase === "stay")}
              trip={roam?.trip}
            />
          </Suspense>
        )}
      {roam?.trip === "knock" && roam.phase !== "out" && prankIndex(cat, age(g)) === -1 && (
        <span
          aria-hidden
          className="tumble"
          style={area(w, [drawer + Math.round(50 * scale) - 6, 166 - Math.round(31 * scale), 10, 10])}
        />
      )}
      <Suspense fallback={null}>
        {customBasket && <Piece id={bed} className="room-bed" style={bedStyle} />}
        {rug === "blue" ? <div className="rug" /> : <Piece id={rug} className="rug woven" />}
        {customBasket && item === bed && (
          <Piece id={bed} front className="room-bed lip" style={bedStyle} />
        )}
      </Suspense>
      {(warning || dirty) && !playing && !tracking ? (
        <Suspense fallback={null}>
          <FloorSpot drawer={(100 * (drawer + 25 * scale)) / w} />
        </Suspense>
      ) : cat.asleep && cat.house?.theatre?.lamp !== undefined ? (
        <Suspense fallback={null}>
          <NightLight fish={!!cat.house.theatre.lamp} star={cat.house.theatre.star} />
        </Suspense>
      ) : reach && !tracking && !round ? (
        <button
          className="dish-hit"
          aria-label={thirsty ? "Tô nước của bé" : "Tô ăn của bé"}
          disabled={panel !== "intro"}
          onClick={() => open("food")}
        >
          <span className="dish" data-water={thirsty || undefined} />
        </button>
      ) : (
        <div className="dish" />
      )}
      {reach && !warning && !dirty ? (
        <MatToy
          cat={chase.button}
          follow={chase.follow}
          busy={setMat}
          react={reactToBall}
          toy={toy}
          offered={roam?.trip === "fetch" ? favorite : undefined}
          nudge={nudging && staying ? favorite : undefined}
          explore={() => explore("toy")}
          suggest={suggest === "toy"}
        />
      ) : (
        <button className="yarn" disabled aria-label="Bóng len">
          <span />
        </button>
      )}
      {cat.house?.wet && (
        <span className="wet-steps" aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <i key={i} />
          ))}
        </span>
      )}
      {(roam?.trip === "perch" || roam?.trip === "bench") && (
        <span
          aria-hidden
          className={"jump-seat " + roam.trip}
          style={area(w, [x - 25, y - 1, 50, 29])}
        />
      )}
      {roam?.trip === "ambush" && staying && (
        <span
          aria-hidden
          className="ambush-edge"
          style={area(w, [drawer, 173 - 31 * scale, 50 * scale, 31 * scale])}
        />
      )}
      {roam?.trip === "bench" && staying && (
        <i className="bench-pad" aria-hidden style={area(w, [x - 20, y - 5, 40, 8])} />
      )}
      <button
        ref={chase.button}
        aria-description={signs?.description || undefined}
        tabIndex={round || tracking ? -1 : 0}
        aria-hidden={!!(round || tracking)}
        aria-label={
          sleepGift
            ? "Vào giấc mơ của " + cat.name
            : staying
              ? invitationText(roam.trip, weather, cat, roam.trick)
              : "Vuốt ve " + cat.name
        }
        className={
          "pet" +
          (cat.stamps >= 14 || growth(age(g)) > 0 ? " grown" : "") +
          (roam ? " roam " + roam.phase + " to-" + roam.trip : "") +
          (walking && direction ? " west" : "")
        }
        style={style}
        onClick={(e) => {
          if (e.detail && chase.dragged.current) return
          if (
            (cat.asleep && !sleepGift) ||
            (staying && (roam.trip === "doze" || roam.trip === "huddle"))
          ) {
            peekAt(true)
            return
          }
          if (staying) invite(roam.trip)
          else pet()
        }}
      >
        {staying && (roam.trick || roam.trip === "paw") ? (
          <TrickCat coat={coatOf(cat)} trick={roam.trick ?? "five"} />
        ) : (
          <CatImage
            animated={panel === "intro"}
            signs={signs}
            own
            accessory={cat.house?.look}
            stage={round || tracking ? stage : undefined}
            follow={!roam ? chase.follow : undefined}
            reaction={
              warning && panel === "intro"
                ? tray
                : action
                  ? { gesture: action }
                  : (staying && gesture) || design?.reaction || hello
            }
            pose={
              catchPose ??
              (round
                ? "normal"
                : roam
                  ? walking && roam.trip !== "paw" && !(roam.trip === "wand" && roam.phase === "back")
                    ? "walking"
                    : atBowl
                      ? bowlPose
                      : (design?.pose ?? hello?.pose ?? rest)
                  : pose)
            }
            gift={!roam ? gift : undefined}
            coat={coatOf(cat)}
          />
        )}
        {sleepGift && (
          <Suspense fallback={null}>
            <span className="sleep-toy">
              <SleepToy color={sleepGift} coat={coatOf(cat)} />
            </span>
          </Suspense>
        )}
        {roam?.trip === "toy" && roam.phase === "back" && <span className="carried-yarn" />}
        {item === "wicker" && <span className="tucked" />}
        {item && item !== "wicker" && (
          <Suspense fallback={null}>
            <Accent id={item} />
          </Suspense>
        )}
        {roam?.trip === "wand" && roam.phase !== "back" && <CarriedWand />}
      </button>
      {/* The room boundary keeps the old scene during transitions without delaying new toys. */}
      {tracking && <TrailRoom stage={stage} width={w} mail={mail} ink={tracking.ink} />}
      {playing && <PlayRoom stage={stage} roomWidth={w} />}
    </>
  )
}
