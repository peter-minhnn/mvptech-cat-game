import { homePainter } from "./model/homePainter"
import { coatOf } from "./coats"
import { woolStyle } from "./wool"
import { LitterTray } from "./LitterTray"
import { reactions, type ContactAction, type ContactKind } from "./cuddles"
import { canSail } from "./boatState"
import { prankIndex, isPorch, isEveryday, type Page } from "./houseState"
import { lazy, Suspense, useContext, useDeferredValue, useRef, useEffect, useState, useTransition } from "react"
import { dreamFor, dreamLabel } from "./dream"
import { clumps, floorWarning, needsTray, pendingFloor } from "./careFace"
import {
  BookHeart,
  Camera,
  Bell,
  Heart,
  BriefcaseBusiness,
  ShoppingBasket,
  MoonStar,
  Soup,
  Shovel,
  Brush,
  Wand,
  Hospital,
  PawPrint,
} from "./icons"
import { Room, invitationText, invitationTrip, tripPlace, useRoaming, useWeather } from "./RoomStage"
import { canExplore, invitation, visitRoom, type Place, type Trip } from "./room"
import { offerGame } from "./match"
import { storyFor } from "./events"
import { Actions, CatImage, Money, RoomPainter, useGame, type Panel } from "./shared"
import { CareMeters } from "./CareMeters"
import { useSpillTimer } from "./useSpillTimer"
import {
  age,
  canMeet,
  canRest,
  catPose,
  complete,
  hungryAgain,
  serving,
  level,
  levels,
  revive,
  revivedCost,
  type Cat,
} from "./game"
import { CarePanels, useWakeCat } from "./Care"
import { beginEncounter, invitationToBond, titles } from "./trust"
import { rainyInvitation, startRain, selectTrick } from "./skills"

const LifePanels = lazy(() => import("./Life").then(({ LifePanels }) => ({ default: LifePanels })))
const loadHouse = () => import("./DayHouse")
const House = lazy(loadHouse)
const Visit = lazy(() => import("./model/Visit").catch(() => ({
  default: ({ exit }: { exit: () => void }) => (
    <button className="notice" onClick={exit}>Chưa tải được nhà. Về góc chung</button>
  ),
})))
const Weave = lazy(() => import("./WeaveRoom"))
const Theatre = lazy(() => import("./ShadowStage"))
const BellTrail = lazy(() => import("./BellTrail"))
const Knocks = lazy(() => import("./WindowKnocks"))
const TheatrePrint = lazy(() => import("./TheatrePrint"))
// Fetch only the current room and its saved activity, in parallel with the press.
// Navigation still requires a click, so cancelling a press never opens the panel.
function warmHouse(page: Page = "rooms") {
  const extra = isPorch(page)
    ? import("./PorchHub")
    : isEveryday(page)
      ? import("./Everyday")
      : undefined
  void Promise.allSettled([loadHouse(), extra])
}
const Bond = lazy(() => import("./Bond"))
const Work = lazy(() => import("./Work"))
const NightStall = lazy(() => import("./NightStall"))
const Training = lazy(() => import("./Training"))
const Decor = lazy(() => import("./DecorShop"))
const Neighbors = lazy(() => import("./NeighborsPanel"))
const Postcard = lazy(() => import("./PostcardPanel"))
const DreamRoom = lazy(() => import("./DreamRoom"))
const GardenRoom = lazy(() => import("./GardenRoom"))
const FloorCleanup = lazy(() => import("./FloorCleanup"))
const RestCorner = lazy(() => import("./RestCorner"))
const Curtain = lazy(() => import("./Curtain"))
const Lunch = lazy(() => import("./Lunch"))
const BoatStory = lazy(() => import("./BoatStory"))

const actions = [
  ["Cho ăn", Soup, "food"],
  ["Dọn cát", Shovel, "clean"],
  ["Chải lông", Brush, "brush"],
  ["Chơi", Wand, "play"],
] as const

function Waiting() {
  const { g, open, update, meow, step } = useGame(),
    c = g.cat
  const [name, setName] = useState(c?.name ?? "")
  const visit = c?.lastVisit === g.day
  const remaining = c ? c.arrival - g.day : g.next - g.day
  return (
    <div className="waiting box">
      {c?.deadline ? (
        <>
          <Hospital size={36} />
          <h2>Bé đang ở bệnh viện</h2>
          <p>
            {c.name} còn {c.lives} mạng. Bác sĩ sẽ chờ thêm {c.deadline - g.day} ngày. Sau khi về nhà,
            gắn bó giảm một mức.
          </p>
          <CatImage animated coat={coatOf(c)} size={143} pose="sick" />
          <button disabled={g.coins < revivedCost(c)} className="gold" onClick={() => update(revive)}>
            Hồi sinh • {revivedCost(c)} xu
          </button>
          {g.coins < revivedCost(c) && (
            <small>Còn thiếu {revivedCost(c) - g.coins} xu. Bạn có thể làm thêm mỗi ngày.</small>
          )}
        </>
      ) : c ? (
        <>
          <h2>{visit ? "Một lần ghé thăm" : "Đang đợi đón bé"}</h2>
          <p>
            Còn {remaining} ngày nữa là {c.name} được về nhà.
          </p>
          <CatImage animated coat={coatOf(c)} size={155} sleep={!visit} />
          {visit ? (
            <>
              <label>
                Tên bé{" "}
                <input
                  className="rename"
                  value={name}
                  maxLength={18}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() =>
                    update((s) => {
                      s.cat!.name = name.trim() || c.name
                    })
                  }
                />
              </label>
              <small>Bé vừa nhảy vào lòng bạn. Hẹn gặp lại ngày mai!</small>
            </>
          ) : (
            <button
              className="gold"
              onClick={() => {
                meow()
                update((s) => {
                  s.cat!.lastVisit = s.day
                })
              }}
            >
              Ghé thăm bé
            </button>
          )}
        </>
      ) : (
        <>
          <h2>{g.album[0].reason === "farewell" ? "Cảm ơn vì đã ở bên nhau" : "Một mái nhà mới"}</h2>
          <div className="goodbye">
            <CatImage coat={coatOf(g.album[0].cat)} size={165} />
          </div>
          <p>
            {g.album[0].cat.name}{" "}
            {g.album[0].reason === "home"
              ? "đã đến ở cùng " + g.album[0].owner + "."
              : g.album[0].reason === "shelter"
                ? "về ở với trạm cứu hộ. Bạn vẫn có thể ghé thăm bé."
                : "đã đi về phía cánh cửa sáng. Kỷ niệm của hai bạn vẫn còn trong album."}
          </p>
          <button className="gold" onClick={() => open("album")}>
            Album kỷ niệm
          </button>
          <small>Bạn có thể đón bé khác sau {remaining} ngày.</small>
        </>
      )}
      <Actions>
        <button className="soft" onClick={() => open("work")}>
          Làm thêm
        </button>
        {g.quick && (
          <button className="soft" onClick={() => step()}>
            Sang ngày mới
          </button>
        )}
      </Actions>
    </div>
  )
}
function thought(
  c: Cat,
  pose: ReturnType<typeof catPose>,
  warning: boolean,
  left: number,
  story?: string,
  gift?: string,
): [string, Panel] {
  if (c.asleep) return ["Zzz…", "sleep"]
  if (warning)
    return pose === "sick"
      ? ["Bé nhìn khay, kêu khẽ. Đi khám ›", "vet"]
      : ["Bé cào cạnh khay, chưa có chỗ sạch! ›", "clean"]
  if (pendingFloor(c))
    return [
      c.floor?.step === "fresh" ? "Bé lỡ đi ngoài khay. Dọn nhé! ›" : "Mình dọn sàn tiếp nhé! ›",
      "floor",
    ]
  if (story) return [story + " ›", "story"]
  if (pose === "sick")
    return [c.missed >= 5 ? "Bé cần nhập viện ngay." : "Bé bỏ ăn rồi. Đi khám nhé!", "vet"]
  if (pose === "sulking") return ["Bé dỗi rồi. Dỗ bằng pate nhé!", "play"]
  const meal = serving(c)
  if (meal.food && needsTray(c, left, meal.water))
    return [
      left === 3 ? "Bé cần đi, dọn khay ngay nhé! ›" : "Bé mắc tè, dọn nốt khay nhé! ›",
      "clean",
    ]
  if (c.refill && hungryAgain(c))
    return [
      c.refill.food
        ? "Bé khát, thêm nước nhé! ›"
        : c.refill.water
          ? "Bé đói rồi, thêm hạt nhé! ›"
          : "Bé đói và khát rồi! ›",
      "food",
    ]
  if (pose === "shy") return ["Bé đang sợ. Ngồi gần thôi, đừng vội bế.", "food"]
  if (pose === "hungry") return [c.missed ? "Meo! Tô trống rồi…" : "Tới giờ ăn chưa?", "food"]
  if (c.tasks.includes("food") && !c.tasks.includes("water")) return ["Bé ngó tô nước trống… ›", "food"]
  if (pose === "content")
    return [gift ? "Bé vừa tha về " + gift.toLowerCase() + "." : "Mình nghỉ nhé?", "sleep"]
  if (!c.tasks.includes("litter"))
    return [
      c.tasks.includes("brush") ? "Dọn khay cho bé nhé! ›" : "Bụi cát dính cả lên má rồi… ›",
      "clean",
    ]
  const check = !c.tasks.includes("health")
  if (check && c.tasks.includes("water") && c.tasks.includes("litter"))
    return ["Kiểm tra sức khỏe cho bé nhé!", "vet"]
  const greeting = ["Meo…", "No rồi!", "Rừ rừ…", "Bạn về rồi!", "Cho bé theo với!"][level(c)]
  return [greeting, check ? "vet" : "heart"]
}

export default function Home({ showRoom }: { showRoom: boolean }) {
  return (
    <RoomPainter.Provider value={homePainter}>
      {showRoom && <LivingRoom />}
      <Suspense fallback={null}>
        <Panels />
      </Suspense>
    </RoomPainter.Provider>
  )
}

function LivingRoom() {
  const wake = useWakeCat()
  const [menu, setMenu] = useState(false)
  const deadline = useSpillTimer(menu)
  const { g, open, meow, step, panel, update } = useGame(),
    c = g.cat
  const active = c?.signed && !c.deadline
  const dream = c && dreamFor(c, age(g))
  const [openingDream, startDream] = useTransition()
  const enterDream = () => startDream(() => open("dream"))
  const done = active && complete(c)
  const warning = floorWarning(g)
  const left = active ? clumps(c) : 0
  const lastCall = !!deadline && !warning
  const cleaning = warning || lastCall || (active && !c.asleep && pendingFloor(c))
  const story = !cleaning && c?.eventDone !== g.day ? storyFor(g)?.title : undefined
  const unlocked = c && invitationToBond(c)
  const hungry = active && !c.asleep && hungryAgain(c)
  const moment = !cleaning && done && !story ? unlocked : undefined
  const surprise = !cleaning && !story && !moment && rainyInvitation(g)
  const [pet, setPet] = useState(false)
  const pose = catPose(g, pet)
  const gift = done && c.stamps % 7 === 0 ? c.gifts.at(-1) : undefined
  const weather = useWeather(active ? age(g) : g.day)
  const [onMat, setMat] = useState(false)
  const camera = useRef<import("./model/walk").Viewpoint | undefined>(undefined)
  const [walking, setWalking] = useState(false)
  const petButton = useRef<HTMLButtonElement>(null)
  const contact = useRef<ContactAction>(undefined)
  const [engaged, engage] = useState<ContactKind>()
  const roam = useRoaming(
    (cleaning && !lastCall) || onMat || walking ? null : c,
    weather,
    !!engaged,
    petButton,
    lastCall,
  )
  const Contact = useContext(RoomPainter)?.Contact
  const canContact = !!Contact && active && canExplore(c) && !cleaning
  const visiting = roam?.phase === "stay" ? invitationTrip(roam) : undefined
  const suggest =
    !cleaning && !hungry && active && canExplore(c) && !story && !moment && !surprise
      ? visiting
        ? tripPlace[visiting]
        : done && !gift
          ? invitation(c, age(g))
          : undefined
      : undefined
  const explore = (place: Place) => {
    update((s) => visitRoom(s, place))
    open("explore")
  }
  const invite = (trip: Trip) => {
    if (trip === "sunbath") return contact.current?.("chin")
    if (trip === "nuzzle") return contact.current?.("cheek")
    if (trip === "nest") return open("rest")
    if (trip === "fetch" || trip === "sprawl") {
      update((s) => {
        ;(s.cat!.house ??= {}).page = "porch"
      })
      open("house")
      return
    }
    if (
      trip === "sneeze" ||
      trip === "yawn" ||
      trip === "huddle" ||
      trip === "sniff" ||
      (trip === "hide" && weather.storm)
    ) {
      update((s) => {
        ;(s.cat!.house ??= {}).page = trip === "huddle" ? "pair" : trip === "sniff" ? "layout" : "daily"
      })
      open("house")
      return
    }
    if (trip === "knock" && c && prankIndex(c, age(g)) !== -1) {
      update((s) => {
        const h = (s.cat!.house ??= {})
        h.page = "prank"
        h.prank = prankIndex(c, age(g))
      })
      open("house")
      return
    }
    if (trip === "tray") return open("clean")
    if (trip === "bowl" && c) return open(serving(c).food && serving(c).water ? "play" : "food")
    if (trip === "show" && roam?.trick) {
      const trick = roam.trick
      update((s) => selectTrick(s.cat!, trick))
      open("training")
      return
    }
    const place = tripPlace[trip]
    if (place) return explore(place)
    if (trip === "wand") {
      update((s) => offerGame(s.cat!, "wand"))
      open("games")
    } else {
      meow("happy")
      open("play")
    }
  }
  const clue =
    !onMat &&
    !cleaning &&
    !hungry &&
    !story &&
    !moment &&
    !surprise &&
    c &&
    canExplore(c) &&
    !c.house?.va &&
    c.house?.chime?.choices.length === 5 &&
    c.house.playedOn === age(g) &&
    c.house.toys?.at(-1) === 0
  const request = !cleaning && !hungry && !story && !moment && !surprise && visiting
  const [message, target] = active
    ? thought(c, pose, warning, left, story, gift)
    : (["", "heart"] as const)
  useEffect(() => {
    if (pet) {
      const id = setTimeout(() => setPet(false), 1450)
      return () => clearTimeout(id)
    }
  }, [pet])
  useEffect(() => {
    if (panel === "intro" && active && !c.asleep && c.greeted !== g.day) open("newday")
  }, [g.day])

  const day = (
    <button
      aria-label={"Ngày " + (active ? age(g) : g.day)}
      className="day"
      onClick={() => open(g.quick ? "tomorrow" : "help")}
    >
      Ngày {active ? age(g) : g.day}
      {g.quick ? " +" : ""}
    </button>
  )
  const coins = (
    <button disabled={active && c.asleep} onClick={() => open("work")}>
      <Money amount={g.coins} />
    </button>
  )
  const status = active && (
    <div className="status-panel box">
      <div className="summary">
        <button className="pet-name" onClick={() => open("heart")}>
          {c.name}
        </button>
        {day}
        <span>·</span>
        <button className="bond" aria-label="Gắn bó" onClick={() => open("heart")}>
          {unlocked && <Heart size={15} fill="#f46b62" />}
          {levels[level(c)][1]}
        </button>
        {coins}
      </div>
      <CareMeters deadline={deadline} />
    </div>
  )

  const prompt = active && (
    <button
      className={
        "thought box" +
        (cleaning || story || clue || suggest || request || moment || surprise
          ? " letter"
          : "")
      }
      onClick={() => {
        if (dream) return enterDream()
        if (lastCall) return open("clean")
        if (clue) {
          update((s) => {
            s.cat!.house!.page = "va"
          })
          return open("house")
        }
        if (moment) {
          update((s) => beginEncounter(s.cat!, moment))
          open("trust")
        } else if (surprise) {
          update(startRain)
          open("rainPaw")
        } else if (request) invite(request)
        else if (suggest) explore(suggest)
        else open(target)
      }}
    >
      {lastCall ? (
        g.day % 2 ? (
          "Bé sắp đi ngoài! Xúc cát nhé ›"
        ) : (
          "Bé sắp tè! Xúc cát nhé ›"
        )
      ) : engaged ? (
        <span role="status">
          {engaged === "call" ? c.name + " ơi!" : reactions[engaged]}
        </span>
      ) : (
        <>
          {story && <BookHeart size={19} />}
          {(moment || surprise) && <Heart size={19} fill="#ff9284" />}
          {(suggest || request) && <PawPrint size={18} />}
          {dream
            ? openingDream
              ? "Đang vào giấc mơ…"
              : g.quick
                ? dreamLabel(dream) + " ›"
                : dream.step === 3
                  ? "Sáng mai xem Nhật ký nhé!"
                  : dream.ink === "blue"
                    ? "Đuôi cá vừa động đậy… ›"
                    : "Có sao trên gối kìa! ›"
            : clue
              ? "Ai vừa đẩy bóng nữa thế? ›"
              : surprise
                ? "Bí mật ngày mưa ›"
                : moment
                  ? titles[moment] + " ›"
                  : pet && pose === "happy"
                    ? "Rừ rừ…"
                    : request || suggest
                      ? invitationText(request || suggest!, weather, c, roam?.trick)
                      : message}
        </>
      )}
    </button>
  )

  const job = active && (c.asleep ? (
    <>
      <button className="gold job wake-cat" data-wake="" onClick={wake}>
        <Bell /> Gọi bé dậy
      </button>
      <button
        className="soft job sleep-options"
        onClick={() => (g.quick ? step() : dream ? enterDream() : open("sleep"))}
      >
        <MoonStar />
        {g.quick ? "Sang ngày mới" : dream ? dreamLabel(dream) : "Bé đang ngủ"}
      </button>
    </>
  ) : (
    <button className="gold job" onClick={() => open("work")}>
      <BriefcaseBusiness /> {canContact ? "Làm thêm · " : "Đi làm thêm · còn "}
      {g.limit - g.shifts} ca
    </button>
  ))

  if (walking && active && panel !== "games" && panel !== "trail")
    return (
      <Suspense fallback={<div className="notice" role="status">Đang mở cửa…</div>}>
        <Visit
          weather={weather}
          exit={() => {
            setMenu(false)
            setWalking(false)
          }}
          menu={menu}
          setMenu={setMenu}
          wake={wake}
          deadline={deadline}
          status={status}
          prompt={prompt}
          job={job}
          explore={explore}
          camera={camera}
        />
      </Suspense>
    )

  return (
    <main
      style={c?.wool === "coat" ? woolStyle(coatOf(c)) : undefined}
      className={
        "home" +
        (panel === "trail" ? " in-trail" : "") +
        (active && c.asleep ? " night" : "") +
        (panel === "games" && c?.match && canExplore(c) ? " in-round" : "")
      }
    >
      <Room
        cat={active ? c : null}
        weather={weather}
        roam={roam}
        lastCall={lastCall}
        petButton={petButton}
        setMat={setMat}
        pose={pose}
        sleepGift={dream?.ink}
        gift={gift}
        suggest={suggest}
        explore={explore}
        invite={invite}
        pet={() => {
          if (dream) return enterDream()
          if (!c) return
          if (c.asleep) return wake()
          meow()
          if (c.missed < 2) setPet(true)
          open("play")
        }}
      />
      {!active ? (
        <>
          <div className="standby box">
            {day}
            {coins}
          </div>
          <Waiting />
        </>
      ) : (
        <>
          {c.gifts.length >= 4 && (
            <div className="flags">
              {Array.from({ length: 9 }, (_, i) => (
                <i key={i} />
              ))}
            </div>
          )}
          <button
            className="pledge"
            aria-label="Giấy hứa"
            tabIndex={panel === "games" ? -1 : 0}
            aria-hidden={panel === "games"}
            onClick={() => open("promise")}
          >
            <i />
            <i />
            <i />
            <i />
            <PawPrint />
          </button>
          <section className="hud">
            {status}
            <div className="home-row">
              {prompt}
              <div className="house-doors">
                {canExplore(c) && (
                  <button
                    aria-label="Nhà của bé"
                    className="house-door box"
                    onPointerDown={(event) => {
                      if (event.isPrimary && event.button === 0) warmHouse(c.house?.page)
                    }}
                    onClick={() => open("house")}
                  >
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 18 18"
                      aria-hidden
                      shapeRendering="crispEdges"
                    >
                      <path fill="currentColor" d="M1 8h2V6h2V4h2V2h4v2h2v2h2v2h2v3h-2v6H3v-6H1z" />
                      <path fill="#ffe6a0" d="M4 9h2V7h2V5h2v2h2v2h2v7H4z" />
                      <path fill="#aa473a" d="M7 10h4v6H7z" />
                    </svg>
                    Các phòng
                  </button>
                )}
                <button
                  className="house-door box ready"
                  aria-label="Vào nhà góc nhìn thứ nhất"
                  disabled={onMat}
                  onClick={() => {
                    camera.current = undefined
                    setWalking(true)
                  }}
                >
                  <Camera /> Vào nhà
                </button>
              </div>
            </div>
          </section>
          <nav className="extras" aria-label="Tiện ích">
            <button
              className="round"
              aria-label="Khám sức khỏe"
              title="Khám sức khỏe"
              onClick={() => open("vet")}
            >
              <Hospital />
            </button>
            <button
              className="round"
              title="Cửa hàng"
              aria-label="Cửa hàng"
              disabled={c.asleep}
              onClick={() => open("shop")}
            >
              <ShoppingBasket />
            </button>
            <button
              className="round"
              title="Nhật ký"
              aria-label="Nhật ký"
              onClick={() => open("book")}
            >
              <BookHeart />
              {c.regulars?.visits.some((v) => !v.read || v.recipe?.step === 0) && (
                <span className="new-letter" aria-hidden />
              )}
            </button>
            <button
              className={"round " + (done ? "ready" : "")}
              title="Đi ngủ"
              aria-label="Đi ngủ"
              onClick={() => open("sleep")}
            >
              <MoonStar />
            </button>
          </nav>
          <nav className="dock" aria-label="Chăm bé">
            {!c.asleep &&
              actions.map(([label, Icon, panel]) => (
                <button
                  disabled={c.asleep}
                  onClick={() => open(panel)}
                  key={label}
                  className="care-btn box"
                  aria-description={
                    panel === "clean" && left
                      ? left === 3
                        ? "Khay cát đầy"
                        : "Còn " + left + " cục cát"
                      : undefined
                  }
                >
                  {panel === "food" && hungry && <i className="new-letter" aria-hidden />}
                  {panel === "clean" && left ? <LitterTray count={left} /> : <Icon />}
                  {label}
                </button>
              ))}
            {canContact && <Contact pet={petButton} act={contact} engage={engage} busy={onMat} />}
            {job}
          </nav>
        </>
      )}
    </main>
  )
}
const carePanels: Panel[] = ["brush", "food", "clean", "vet", "play", "sitter", "sleep"]
function Panels() {
  const { panel, g } = useGame()
  // Save the route on the tap, but let React stream in the journal without waiting on a fallback.
  const reading = panel === "book" || panel === "story"
  const showReading = useDeferredValue(reading)
  if (reading && !showReading) return null
  if (panel === "intro") return null
  if (panel === "bellTrail" && g.cat && canExplore(g.cat)) return <BellTrail />
  if (panel === "knocks" && g.cat?.house?.bellTrail?.path.length === 3 && canExplore(g.cat))
    return <Knocks key={age(g)} />
  if (panel === "tailor" && g.cat?.house?.mend && canExplore(g.cat)) return <Weave paid />
  if (panel === "theatre" && g.cat && canExplore(g.cat)) return <Theatre />
  if (panel === "theatrePrint" && g.cat && canExplore(g.cat)) return <TheatrePrint />
  if (panel === "house" && g.cat && canExplore(g.cat)) return <House />
  if (panel === "floor" && g.cat?.floor) return <FloorCleanup />
  if (panel === "rest" && canRest(g)) return <RestCorner />
  if (panel === "curtain" && g.cat?.room?.visit?.place === "window" && canExplore(g.cat))
    return <Curtain />
  if (panel === "work") return g.stall && g.cat && canExplore(g.cat) ? <NightStall /> : <Work />
  if (panel === "neighbors" && canMeet(g)) return <Neighbors />
  if (panel === "lunch" && g.cat?.lunch && canMeet(g)) return <Lunch />
  if ((panel === "boat" || panel === "regatta" || panel === "lantern") && canSail(g))
    return <BoatStory key={panel} />
  if (panel === "postcard" && canMeet(g)) return <Postcard />
  if (panel === "garden" && canMeet(g)) return <GardenRoom />
  if (panel === "dream" && g.cat) {
    const dream = dreamFor(g.cat, age(g))
    return dream ? <DreamRoom dream={dream} /> : null
  }
  if (g.cat && (panel === "shop" || (panel === "decor" && canExplore(g.cat))))
    return (
      <Suspense
        fallback={
          <div className="notice" role="status">
            Đang mở cửa hàng…
          </div>
        }
      >
        {panel === "decor" ? <Decor /> : <CarePanels key={panel} />}
      </Suspense>
    )
  if ((panel === "training" || panel === "rainPaw") && g.cat && canExplore(g.cat))
    return (
      <Suspense
        fallback={
          <div className="notice" role="status">
            Bé đang đến…
          </div>
        }
      >
        <Training />
      </Suspense>
    )
  if ((panel === "heart" || panel === "trust") && g.cat)
    return (
      <Suspense
        fallback={
          <div className="notice" role="status">
            Đang mở sổ gắn bó…
          </div>
        }
      >
        <Bond />
      </Suspense>
    )
  if (panel === "games" || panel === "trail") return null
  return carePanels.includes(panel) && g.cat ? <CarePanels key={panel} /> : <LifePanels />
}
