import { useRef, useState, type ReactNode } from "react"
import { Actions, Sheet, useGame } from "./shared"
import { ChevronLeft, ChevronRight, Check, Download, PawPrint } from "./icons"
import { age, serving, type Game } from "./game"
import { coatOf } from "./coats"
import {
  rooms,
  looks,
  pieces,
  isEveryday,
  isPorch,
  type Page,
  type House as State,
  type RoomId,
} from "./houseState"
import {
  activeFriend,
  adoptFriend,
  beat,
  chapters,
  clothes,
  current,
  ending,
  enter,
  festivals,
  getHouse,
  keyOf,
  memory,
  needs,
  nextChapter,
  options,
  keyChoices,
  bellChoices,
  pageOf,
  perform,
  pranks,
  residents,
  results,
  roomOf,
  season,
  seasons,
  sequence,
  souvenirs,
  tend,
  titles,
  trails,
  trouble,
  unlocked,
} from "./house"
import HouseStage, { Sprite } from "./HouseStage"
import { saveCamp, type View } from "./houseArt"
import type { Pose } from "./pixels"
import "./house.css"
import { contactSound } from "./audio"
import { lazy } from "react"
const Weave = lazy(() => import("./WeaveRoom"))
const Porch = lazy(() => import("./PorchHub"))
const Everyday = lazy(() => import("./Everyday"))

const smallJobs = [
  beat("Cho ăn", "Đưa tô hạt đến cho bé.", "bowl", "friend"),
  beat("Rót nước", "Đưa bình nước tới cho bé.", "jug", "friend"),
  beat("Chải lông", "Đưa lược tới lớp lông xù.", "comb", "friend"),
  beat("Khám tai", "Dùng kính nhìn đôi tai nhỏ.", "glass", "friend"),
  beat("Chơi chung", "Lăn bóng từ bé này sang bé kia.", "ball", "friend", true),
]
const places = ["Bên suối", "Vườn bướm", "Đỉnh đồi"]
const field: View[] = ["river", "meadow", "hill"]
const tabTitles = {
  porch: "Ngoài hiên",
  va: "Một chỗ trên thảm",
  groom: "Chăm chút",
  street: "Khu phố mèo",
  celebrate: "Ngày đáng nhớ",
  workshop: "Góc chủ tiệm",
  chime: "Tiếng chuông ngoài hiên",
  daily: "Bé hôm nay",
  pair: "Đôi bạn",
  layout: "Sắp xếp",
  key: "Chiếc chìa khóa thứ ba",
  shop: "Tiệm nhỏ",
  rooms: "Nhà của bé",
  prank: "Bé bày trò",
  tent: "Căn cứ bí mật",
  family: "Bạn cùng nhà",
  clothes: "Tủ đồ",
  walk: "Đi dã ngoại",
  party: "Lễ hội",
  album: "Kỷ vật",
}
function mask(n: number | undefined, i: number) {
  return !!((n ?? 0) & (1 << i))
}
function row(
  id: number,
  label: string,
  chosen: boolean,
  click: () => void,
  done = false,
  locked = false,
) {
  return (
    <button key={id} aria-pressed={chosen} disabled={locked} onClick={click}>
      {done && <Check size={15} />}
      {label}
    </button>
  )
}
function viewOf(page: Page, h: State): View {
  switch (page) {
    case "walk":
      return field[h.route ?? 0]
    case "party":
      return "party"

    case "tent":
      return "bed"
    case "clothes":
      return "bed"
    case "rooms":
      return roomOf(h)
    default:
      return "hall"
  }
}
function Storybook({ g }: { g: Game }) {
  const c = g.cat!,
    h = c.house ?? {},
    days = h.camp?.days ?? []
  return (
    <div className="house-album">
      <h3>{memory(c)}</h3>
      {c.gifts[0] && <p>Món quà đầu tiên • {c.gifts[0]}</p>}
      {h.memories?.clinic && <p>Những lần bạn ở bên khi bé ốm • {h.memories.clinic}</p>}
      <h3>Dọc đường về</h3>
      <div>
        {souvenirs.map((name, i) => (
          <span key={name}>
            <Sprite item={mask(h.marks, i) ? (["boat", "leaf", "bell"] as const)[i] : "map"} />
            {mask(h.marks, i) ? name : trails[i]}
          </span>
        ))}
      </div>
      <h3>Bốn mùa bên nhau</h3>
      <div>
        {seasons.map((name, i) => (
          <span key={name}>
            <Sprite
              item={mask(h.festivals, i) ? (["flower", "kite", "light", "snow"] as const)[i] : "foot"}
            />
            {name}
            {mask(h.festivals, i) ? " ✓" : ""}
          </span>
        ))}
      </div>
      {days.length > 0 && (
        <>
          <h3>{ending(h) ?? "Căn cứ bí mật"}</h3>
          {days.map((day, i) => (
            <p key={day}>
              Ngày {day} • {chapters[i]}
              {i >= 4 ? " · " + options[i][h.camp!.choices[i]] : ""}
            </p>
          ))}
        </>
      )}
      {h.va?.photo && (
        <p>
          Một chỗ trên thảm • Ngày {h.va.photo.day} ·{" "}
          {h.va.photo.spot ? "Cùng Mây đón khách" : "Ngủ cạnh nhau"}
        </p>
      )}
      {!!h.chime?.days.length && (
        <>
          <h3>Tiếng chuông ngoài hiên</h3>
          {h.chime.days.map((d, i) => (
            <p key={d}>
              Ngày {d} • {bellChoices[i][h.chime!.choices[i]]}
            </p>
          ))}
        </>
      )}
      {!!h.key?.days.length && (
        <>
          <h3>Chiếc chìa khóa thứ ba</h3>
          {h.key.days.map((day, i) => (
            <p key={day}>
              Ngày {day} • {keyChoices[i][h.key!.choices[i]]}
            </p>
          ))}
        </>
      )}
    </div>
  )
}
export default function House() {
  const { g, update, meow, open } = useGame()
  const c = g.cat!,
    h = c.house ?? {},
    page = pageOf(h),
    room = roomOf(h),
    s = season(g)
  const [msg, say] = useState("")
  const [candidate, choose] = useState<number>()
  const [task, setTask] = useState<number>()
  const [direction, slide] = useState(0)
  const trigger = useRef<(() => void) | null>(null)
  const change = (fn: (state: State) => void) => {
    say("")
    setTask(undefined)
    choose(undefined)
    update((game) => fn(getHouse(game.cat!)))
  }
  const go = (p: Page, r?: RoomId) => change((a) => enter(a, p, r))
  if (page === "va") return <Weave leave={() => go("porch")} />
  if (isPorch(page)) return <Porch key={page} page={page} title={tabTitles[page]} go={go} />
  if (isEveryday(page)) return <Everyday key={page} page={page} title={tabTitles[page]} go={go} />
  const neighbor = (by: number) => rooms[(rooms.indexOf(room) + by + rooms.length) % rooms.length]
  const swipe = (by: number) => {
    slide(by)
    go("rooms", neighbor(by))
  }
  const family = h.friends ?? [],
    f = activeFriend(h)
  const adopted = f ? residents[f.id] : undefined
  const looking = page === "family" || page === "clothes"
  const chapter = h.camp?.days.length ?? 0,
    day = age(g),
    route = h.route ?? 0
  const camp = page === "tent",
    party = page === "party",
    trip = page === "walk",
    prank = page === "prank",
    inside = page === "rooms"
  const ready = camp && chapter < 8 && day >= nextChapter(h)
  const prankId = trouble(g),
    incident = pranks[prankId]
  const step = h.progress?.[keyOf(h)] ?? 0
  const nextTask = f ? needs.findIndex((_, i) => !mask(f.needs, i)) : -1
  const index = task ?? nextTask
  const job = page === "family" && f && candidate === undefined ? smallJobs[index] : undefined
  const fullKitchen = inside && room === "kitchen" && serving(c).food
  const move = fullKitchen ? undefined : (job ?? current(g))
  const view = prank && prankId === 3 ? "bed" : viewOf(page, h)
  const intro = inside && room === "hall"
  const pair =
    page === "family" ||
    (camp && chapter >= 4) ||
    (inside && room === "garden") ||
    (intro && family.length > 0)
  const visitor =
    candidate !== undefined
      ? residents[candidate]
      : page === "family"
        ? adopted
        : intro && family[0]
          ? residents[family[0].id]
          : undefined
  let pose: Pose = move ? "normal" : "happy"
  let action = "",
    caption = "",
    sub: ReactNode,
    actions: ReactNode,
    foreground: ReactNode
  const take = (choice = 0) => {
    if (!move) return
    let status = ""
    update((game) => {
      if (job) {
        const selected = activeFriend(game.cat!.house!)
        if (selected && tend(game, selected, index)) status = "ok"
      } else status = perform(game, move, choice)
    })
    setTask(undefined)
    say(status === "ok" ? "" : status)
    if (status === "ok") {
      meow("happy")
      if (!g.mute && move.item === "dryer") void contactSound("shake")
      if (!g.mute && move.item === "bowl") void contactSound("crunch")
      if (!g.mute && move.item === "jug") void contactSound("lap")
    }
  }
  const drop = () => trigger.current?.()
  const back = (
    <button className="soft" onClick={() => go("rooms")}>
      Về phòng
    </button>
  )
  const photo = (
    <button className="soft" onClick={() => saveCamp(c)}>
      <Download size={18} />
      Lưu ảnh
    </button>
  )
  const fire = move ? (
    <button className="gold" onClick={drop}>
      {move.label}
    </button>
  ) : null
  const roomLink = (p: Page, label: string, gold = false) => (
    <button className={gold ? "gold" : "soft"} onClick={() => go(p)}>
      {label}
    </button>
  )
  const who = looking ? (
    <div className="house-choices">
      {row(0, c.name, !f, () => change((a) => (a.focus = 0)))}
      {family.map((v, i) =>
        row(
          i + 1,
          residents[v.id].name,
          i + 1 === h.focus,
          () => change((a) => (a.focus = i + 1)),
          v.needs === 31,
        ),
      )}
      {page === "family" && <button onClick={() => go("pair")}>Chơi đôi</button>}
    </div>
  ) : null
  if (intro) {
    pose = (h.memories?.stroke ?? 0) >= 3 ? "content" : "normal"
    action = "living"
    foreground = (
      <>
        {chapter >= 2 && <Sprite item="tent" extra="hall-tent" />}
        {pieces.map((p) => {
          const xy = h.furnishing?.pieces[p]
          return (
            xy && (
              <span key={p} className="placed-hall" style={{ left: xy[0] + "%", top: xy[1] + "%" }}>
                <Sprite item={p} />
              </span>
            )
          )
        })}
        {!h.furnishing?.pieces.ball && (h.memories?.ball ?? 0) >= 3 && (
          <Sprite item="ball" extra="house-ball" />
        )}
      </>
    )
    caption = memory(c)
    sub = (
      <div className="house-choices">
        <button onClick={() => go("tent")}>
          <PawPrint size={18} />
          {ending(h) ?? (chapter < 8 && nextChapter(h) <= day ? chapters[chapter] : "Căn cứ bí mật")}
        </button>
        <button onClick={() => go("album")}>Kỷ vật</button>
        <button onClick={() => go("daily")}>Bé hôm nay</button>
        <button onClick={() => go("layout")}>Sắp xếp</button>
        <button
          onPointerDown={() => {
            void import("./PorchHub").catch(() => {})
          }}
          onClick={() => go("porch")}
        >
          Ra hiên
        </button>
        {ending(h) && <button onClick={() => go("key")}>Chìa khóa thứ ba</button>}
      </div>
    )
    actions = (
      <>
        {roomLink("prank", "Bé bày trò", true)}
        {roomLink("family", "Bạn cùng nhà")}
        {roomLink("clothes", "Tủ đồ")}
      </>
    )
  } else if (prank) {
    action = move ? "trouble-" + prankId : "done"
    if (move && prankId === 1) foreground = <Sprite item="bag" extra="paper-bag" />
    if (move && prankId === 2) foreground = <i className="paper-strip" />
    if (move && prankId === 3) foreground = <Sprite item="sock" extra="sock-tip" />
    if (move && prankId === 4) foreground = <i className="claw-marks" />
    if (move && (prankId === 5 || prankId === 6)) pose = "bat"
    caption = move?.text ?? incident.end
    sub = (
      <h3>
        {incident.name} · {prankId + 1}/7
      </h3>
    )
    actions = (
      <>
        {back}
        {fire}
        <button
          className={move ? "soft" : "gold"}
          onClick={() => change((a) => (a.prank = (prankId + 1) % pranks.length))}
        >
          Trò khác
        </button>
      </>
    )
  } else if (camp) {
    const previous = h.camp?.days.at(-1)
    const finale = ending(h)
    const last =
      !!previous &&
      c.log.find(
        (v) => v.day === previous && v.text.startsWith((finale ?? chapters[chapter - 1]) + " • "),
      )
    caption =
      move?.text ?? (last || undefined)?.text.split(" • ")[1] ?? "Hai bé nằm nghe gió lùa qua cửa lều."
    sub =
      finale === "Rạp bóng tí hon" ? (
        <div className="house-choices">
          <h3>{finale}</h3>
          <button onClick={() => open("theatre")}>Vào rạp</button>
        </div>
      ) : (
        <h3>
          {ready
            ? chapters[chapter] + " · " + (chapter + 1) + "/8"
            : (finale ?? "Chương sau • Ngày " + nextChapter(h))}
        </h3>
      )
    action = "in-camp"
    foreground = (
      <>
        {(chapter >= 2 || h.camp?.step === 1) && <Sprite item="tent" extra="tent-back" />}
        {chapter === 3 && <i className="peek-ears" />}
        {chapter >= 5 && <Sprite item={h.camp?.choices[4] ? "ribbon" : "light"} extra="tent-prize" />}
        {chapter === 8 && (
          <Sprite
            item={
              finale === "Rạp bóng tí hon"
                ? "moon"
                : finale === "Trạm thư dưới mái lều"
                  ? "boat"
                  : "star"
            }
            extra="keepsake"
          />
        )}
      </>
    )
    actions = (
      <>
        {back}
        {ready && chapter >= 4 ? (
          <>
            {options[chapter].map((label, i) => (
              <button key={i} className={i ? "soft" : "gold"} onClick={() => take(i)}>
                {label}
              </button>
            ))}
          </>
        ) : (
          fire
        )}
        {!ready && chapter >= 5 && photo}
        {chapter === 8 && roomLink("key", "Chìa khóa thứ ba", true)}
      </>
    )
  } else if (page === "family") {
    const prospect = candidate === undefined ? undefined : residents[candidate]
    const candidates = (
      <div className="house-choices">
        {residents.map((v, i) =>
          family.some((q) => q.id === i)
            ? null
            : row(i, v.name, candidate === i, () => {
                choose(i)
                setTask(undefined)
              }),
        )}
      </div>
    )
    sub = (
      <>
        {who}
        {candidate !== undefined || !f ? (
          family.length < 2 ? (
            candidates
          ) : null
        ) : (
          <div className="house-choices">
            {needs.map((name, i) =>
              row(i, name, index === i, () => setTask(i), mask(f.needs, i), mask(f.needs, i)),
            )}
          </div>
        )}
      </>
    )
    caption = prospect
      ? prospect.line
      : !f
        ? family.length < 2
          ? "Chọn một bạn ở trạm. Nhà mình còn " + (2 - family.length) + " chỗ."
          : "Cả ba đã có chỗ riêng. Chọn tên một bé để chăm."
        : adopted!.name +
          " • " +
          (job?.text ?? "Đã đủ năm việc! Bé đã được chăm đủ " + f.days + " ngày.")
    actions = (
      <>
        {back}
        {prospect ? (
          <button
            className="gold"
            onClick={() => {
              update((game) => adoptFriend(game, candidate!))
              choose(undefined)
              meow("happy")
            }}
          >
            Đón {prospect.name}
          </button>
        ) : (
          fire
        )}
        {f && candidate === undefined && family.length < 2 && (
          <button className="soft" onClick={() => change((a) => (a.focus = 0))}>
            Đón thêm
          </button>
        )}
        {family.length > 0 && candidate === undefined && (
          <button className="soft" onClick={() => change((a) => (a.page = "clothes"))}>
            Tủ đồ
          </button>
        )}
      </>
    )
  } else if (page === "clothes") {
    const equipped = f ? f.look : h.look
    caption = (adopted?.name ?? c.name) + " • " + (equipped ? clothes[equipped] : "Bộ lông tự nhiên")
    sub = (
      <>
        {who}
        <div className="house-choices">
          {looks.map((look, i) =>
            row(
              i,
              clothes[look],
              look === equipped,
              () => change((a) => ((activeFriend(a) ?? a).look = look)),
              false,
              !unlocked(h, look),
            ),
          )}
        </div>
        {(!h.marks || !h.festivals) && <small>Đi dã ngoại mở Chồi non. Dự hội mở Sao băng.</small>}
      </>
    )
    actions = (
      <>
        {back}
        <button
          className="soft"
          disabled={!equipped}
          onClick={() => change((a) => delete (activeFriend(a) ?? a).look)}
        >
          Tháo ra
        </button>
        {roomLink("family", "Bạn cùng nhà", true)}
      </>
    )
  } else if (trip) {
    caption = move?.text ?? "Bé mang về " + souvenirs[route].toLowerCase() + ". Đã mở kẹp Chồi non!"
    sub = (
      <div className="house-choices">
        {trails.map((name, i) =>
          row(i, name, route === i, () => change((a) => (a.route = i)), mask(h.marks, i), step > 0),
        )}
      </div>
    )
    actions = (
      <>
        {back}
        {fire}
        {step > 0 && (
          <button className="soft" onClick={() => change((a) => delete a.progress?.walk)}>
            Đổi đường
          </button>
        )}
      </>
    )
    if (!move) foreground = <Sprite item={(["boat", "leaf", "bell"] as const)[route]} extra="keepsake" />
  } else if (party) {
    caption = move?.text ?? "Bé nhận huy hiệu mùa " + seasons[s].toLowerCase() + " và kẹp Sao băng."
    sub = (
      <h3>
        {festivals[s]} · {1 + ((day - 1) % 7)}/7
      </h3>
    )
    actions = (
      <>
        {back}
        {fire}
        {!move && roomLink("album", "Xem kỷ vật", true)}
      </>
    )
    if (!move) foreground = <Sprite item="star" extra="keepsake" />
  } else if (page === "album") {
    actions = (
      <>
        {back}
        {chapter >= 5 && photo}
        {roomLink("tent", "Căn cứ", true)}
      </>
    )
  } else {
    caption = move?.text ?? results[room]
    if (room === "bath") {
      if (step === 1) foreground = <Sprite item="soap" extra="bubbles" />
      if (step === 2) pose = "wet"
      action = step === 3 ? "fluff" : ""
    }
    if (room === "balcony") {
      foreground = (
        <>
          {step === 2 && (
            <>
              <Sprite item="plant" extra="seedling" />
              <Sprite item="bird" extra="little-bird" />
            </>
          )}
        </>
      )
    }
    if (room === "bed" && step > 0) {
      foreground = (
        <>
          <Sprite item="pillow" extra="bed-pillow" />
          {step === 2 && <Sprite item="towel" extra="little-quilt" />}
        </>
      )
      pose = step === 2 ? "sleeping" : "lying"
    }
    if (room === "kitchen") {
      if (fullKitchen)
        caption = serving(c).water
          ? "Bé đã no. Rửa tô cất cho bữa sau nhé!"
          : "Bé ăn xong rồi. Đến lượt tô nước xanh."
      if (step === 2 && !fullKitchen) caption = "Bé đói lại rồi. Sang Giờ ăn để chọn vị hạt nhé."
      if (!step && !fullKitchen)
        sub = (
          <div className="house-choices">
            {["Cá ngừ", "Thịt gà"].map((v, i) =>
              row(i, v, (h.recipe ?? 0) === i, () => change((a) => (a.recipe = i))),
            )}
          </div>
        )
      if (step && !fullKitchen && move)
        caption =
          serving(c).round === 1 && c.sitterUntil < g.day
            ? "Dọn bữa đầu • 20 xu cho cả ngày."
            : "Đưa tô tới cho bé."
    }
    actions = (
      <>
        {fire}
        {room === "kitchen" && (
          <button className="soft" onClick={() => open("food")}>
            Giờ ăn
          </button>
        )}
        {room === "garden" && roomLink("walk", "Dã ngoại", !move)}
        {(room === "balcony" || room === "garden") && roomLink("party", "Dự hội")}
        {room === "bed" && roomLink("tent", "Căn cứ", !move)}
        {room === "bath" && (
          <button className="soft" onClick={() => open("brush")}>
            Chải lông
          </button>
        )}
        {room === "balcony" && roomLink("album", "Kỷ vật")}
      </>
    )
  }
  const avatar = page === "clothes" && adopted ? adopted.coat : coatOf(c)
  const costume = page === "clothes" && f ? f.look : h.look
  const showOther = !!(pair && (page !== "family" || visitor))
  const title = inside ? titles[room] : tabTitles[page]
  const sceneKey = [
    page,
    view,
    move?.label,
    chapter,
    prankId,
    route,
    index,
    h.focus,
    candidate,
    step,
    h.recipe,
  ].join("-")
  return (
    <Sheet title={title}>
      <section
        className="dayhouse"
        onKeyDown={(e) => {
          if (inside && (e.key === "ArrowRight" || e.key === "ArrowLeft")) {
            e.preventDefault()
            swipe(e.key === "ArrowRight" ? 1 : -1)
          }
        }}
      >
        {inside && (
          <div className="room-switch">
            <button className="plain" aria-label="Phòng trước" onClick={() => swipe(-1)}>
              <ChevronLeft />
            </button>
            <div>
              <span>
                {seasons[s]} • {rooms.indexOf(room) + 1}/6
              </span>
              <div aria-hidden>
                {rooms.map((id) => (
                  <i key={id} data-here={room === id || undefined} />
                ))}
              </div>
            </div>
            <button className="plain" aria-label="Phòng sau" onClick={() => swipe(1)}>
              <ChevronRight />
            </button>
          </div>
        )}
        {page === "album" ? (
          <Storybook g={g} />
        ) : (
          <>
            <div className="panorama" key={view} data-dir={direction}>
              <HouseStage
                key={sceneKey}
                hero={{
                  coat: avatar,
                  look: costume,
                  pose,
                  reaction:
                    room === "kitchen" && inside && step === 2 && fullKitchen
                      ? { gesture: "eat" }
                      : undefined,
                }}
                view={view}
                nextRoom={inside ? neighbor(direction || 1) : undefined}
                move={move}
                other={
                  showOther
                    ? {
                        coat: visitor?.coat ?? "calico",
                        look: !visitor
                          ? "muc"
                          : candidate !== undefined
                            ? undefined
                            : intro
                              ? family[0]?.look
                              : f?.look,
                        pose:
                          camp && !ready && chapter === 4
                            ? "sleeping"
                            : job?.item === "ball"
                              ? "batLeft"
                              : move
                                ? "normal"
                                : "happy",
                      }
                    : undefined
                }
                swipe={inside ? swipe : undefined}
                trigger={trigger}
                onDrop={() => take()}
                dark={camp || (prank && prankId === 6) || (party && s > 1)}
                animation={action}
              >
                {foreground}
              </HouseStage>
            </div>
            <div className="house-info">
              {sub}
              <p role="status">{msg || caption}</p>
              {intro && <small>Vuốt cảnh để đổi phòng. Bên trái là sân vườn.</small>}
              {trip && (
                <small>
                  {places[route]} · {step}/3
                </small>
              )}
              {inside && !intro && room !== "kitchen" && (
                <small>
                  {step}/{sequence(g).length} ·{" "}
                  {step === sequence(g).length ? "Hẹn mai nhé!" : "Kéo vật hoặc chạm để giúp bé."}
                </small>
              )}
            </div>
          </>
        )}
      </section>
      <Actions>{actions}</Actions>
    </Sheet>
  )
}
