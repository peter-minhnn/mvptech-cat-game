import { useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from "react"
import { Sheet, useGame } from "../shared"
import { age, canExplore, canMeet, canRest, careSigns, complete, serving } from "../game"
import { coatOf } from "../coats"
import { finishStroke, reactions, strokes } from "../cuddles"
import { clumps, hygieneAlert } from "../careFace"
import { contactSound } from "../audio"
import { Brush, Bubbles, ChevronRight, Droplets, Fish, MoonStar, PawPrint, Heart, Hospital, Shovel, Soup, Wand } from "../icons"
import type { PetZone } from "../houseState"
import { places, spots, type Place, type Sky } from "../room"
import { festival, invitation } from "../neighbors"
import { mailFor } from "../postcard"
import { rooms, type Viewpoint } from "./walk"
import { mountWalk, toolTarget, type Phase, type Target } from "./walkView"
import { chooseFlavor, flavorFor, flavors } from "../flavor"
import { blocked, cost, floorAction, isRally, nextPlay, tools, useInRoom, type Tool } from "./directCare"
import { playRail, stations } from "../railway"
import { RailChapter, objective, type Guide } from "./RailChapter"
import "./visit.css"

type Props = {
  weather: Sky
  exit(): void
  wake(): void
  deadline: number
  status: ReactNode
  prompt: ReactNode
  job: ReactNode
  explore(place: Place): void
  camera: RefObject<Viewpoint | undefined>
  menu: boolean
  setMenu(value: boolean): void
}

const care = [
  ["Cho ăn", Soup, "food"],
  ["Dọn cát", Shovel, "litter"],
  ["Chải lông", Brush, "brush"],
  ["Chơi", Wand, "play"],
  ["Nước", Droplets, "water"],
] as const

const extraCare = [
  ["Khám", Hospital, "health"],
  ["Pate", Fish, "treat"],
  ["Lau sàn", Bubbles, "floor"],
  ["Chỗ nghỉ", PawPrint, "blanket"],
  ["Ngủ", MoonStar, "sleep"],
] as const
const slots = [...care, ...extraCare]

const focusLabels: Record<Target, string> = {
  ticket: "Nhặt vé", carton: "Lấy hộp sữa", fishPin: "Chọn cá xanh", starPin: "Chọn sao vàng", train: "Cho tàu chạy",
  floor: "Dọn sàn", cat: "Vuốt bé", food: "Tô hạt", water: "Tô nước", play: "Bóng len",
  litter: "Khay cát", sleep: "Giường ngủ", window: "Cửa sổ", drawer: "Tủ gỗ",
  plant: "Chậu cây", photos: "Khung ảnh", book: "Nhật ký", scratch: "Cây cào",
}

function Activities({ prompt, job, explore, dismiss, story, call, pet, play }: Pick<Props, "prompt" | "job" | "explore"> & {
  dismiss(): void
  story(): void
  play(tool: keyof typeof nextPlay): void
  call(): void
  pet(zone: PetZone): void
}) {
  const { g, open } = useGame()
  const c = g.cat!
  const awake = canExplore(c)
  const mail = festival(c) !== undefined && mailFor(g)
  return (
    <Sheet title="Hoạt động" dismiss={dismiss}>
      <button className="rail-link" onClick={story}>Chuyến tàu giấy{c.railway && " · " + objective(c.railway)} ›</button>
      <div className="walk-activities" onClick={e => {
        if ((e.target as Element).closest("button")) dismiss()
      }}>
        {prompt}
        <nav aria-label="Sinh hoạt">
          <button onClick={() => open("book")}>Nhật ký</button>
          <button disabled={c.asleep} onClick={() => open("shop")}>Cửa hàng</button>
          <button onClick={() => open("vet")}><Hospital /> Khám sức khỏe</button>
          <button onClick={() => open("sleep")}>Đi ngủ</button>
          <button onClick={() => open("promise")}>Giấy hứa</button>
          <button onClick={() => open("photos")}>Khung ảnh</button>
          <button onClick={() => open("heart")}>Gắn bó</button>
          <button onClick={() => open("sitter")}>Nhờ người trông</button>
          {!c.asleep && <>
            <button onClick={() => open("food")}>Bữa ăn</button>
            <button onClick={() => open("clean")}>Dọn khay cát</button>
            <button onClick={() => open("brush")}>Chăm lông</button>
            <button onClick={() => open("play")}>Trò chơi</button>
          </>}
          {c.floor && <button onClick={() => open("floor")}>Dọn sàn</button>}
          {canRest(g) && <button onClick={() => open("rest")}>Góc nghỉ</button>}
        </nav>
        {awake && <>
          <h3>Chơi cùng {c.name}</h3>
          <nav aria-label="Trò chơi trong nhà">
            {(["play", "five", "flutter"] as const).map(game =>
              <button key={game} onClick={() => play(game)}>{tools[game].label}
                {isRally(game) && c.pawPlay?.[game] && " · " + c.pawPlay[game] + "/3"}
              </button>)}
          </nav>
          <nav aria-label="Âu yếm">
            <button onClick={call}>Vỗ tay</button>
            {(["ear", "cheek", "chin"] as const).map(zone =>
              <button key={zone} onClick={() => pet(zone)}>{strokes[zone]}</button>)}
          </nav>
          <h3>Khám phá</h3>
          <nav aria-label="Khám phá">
            <button onClick={() => open("house")}>Các phòng</button>
            {spots.map(place => (place !== "scratch" || !!c.items.post) &&
              <button key={place} onClick={() => explore(place)}>{places[place]}</button>)}
            {c.house?.bellTrail?.path.length === 3 &&
              <button onClick={() => open("knocks")}>Mật hiệu với Sỏi</button>}
            {invitation(g) !== undefined && <button onClick={() => open("neighbors")}>Bạn bên cửa sổ</button>}
            {mail && !mail.reply && <button onClick={() => open("postcard")}>Bưu thiếp từ Mực</button>}
            {mail && mail.reply && !mail.giftDay &&
              <button onClick={() => open("trail")}>Theo dấu chân Mực</button>}
            {canMeet(g) && c.postcard?.trail?.opened &&
              <button onClick={() => open("garden")}>Vườn sao</button>}
          </nav>
        </>}
      </div>
      <footer className="actions" onClick={e => {
        if ((e.target as Element).closest("button")) dismiss()
      }}>{job}</footer>
    </Sheet>
  )
}

export default function Visit({
  weather, exit, wake, deadline, status, prompt, job, explore, camera, menu, setMenu,
}: Props) {
  const { g, panel, open, update, notify, meow } = useGame()
  const c = g.cat!
  const canvas = useRef<HTMLCanvasElement>(null)
  const stick = useRef<HTMLDivElement>(null)
  const pendingGame = useRef<keyof typeof nextPlay | undefined>(undefined)
  const pendingContact = useRef<PetZone | "call" | undefined>(undefined)
  const [story, setStory] = useState(false)
  const guide = useRef<Guide | undefined>(undefined)
  function showStory() {
    setStory(true)
    setMenu(true)
  }
  function follow(item: Guide) {
    if (!c.railway) update(s => { playRail(s, "start") })
    else if (c.railway.stage === "done" && item !== "train") update(s => { playRail(s, "another") })
    guide.current = item
    setMenu(false)
  }
  const [locked, setLocked] = useState(false)
  const [focus, setFocus] = useState<Target>()
  const [mouseLook, setMouseLook] = useState(true)
  const [tool, setTool] = useState<Tool>()
  const [extra, setExtra] = useState(false)
  const [phase, setPhase] = useState<Phase>("ready")
  const [cue, setCue] = useState(0)
  const [returns, setReturns] = useState(0)
  const view = useRef<ReturnType<typeof mountWalk>>(undefined)
  const [place, setPlace] = useState({ room: 1, near: false })
  const signs = careSigns(g)
  const warning = hygieneAlert(g)
  const key = [coatOf(c), c.house?.look, c.wool, weather.light, weather.rain].join("/")

  function equip(next?: Tool) {
    if (next === "food" && serving(c).food && !serving(c).water) next = "water"
    if (next && c.asleep) {
      if (next === "sleep") return wake()
      return notify("Bé đang ngủ. Chạm bé hoặc nhấn L để gọi dậy.")
    }
    if (next === "sleep" && !complete(c)) {
      const missing = c.missed >= 3 ? "6 · Khám" : c.missed === 2 ? "7 · Pate" :
        !c.tasks.includes("food") ? "Cho ăn" : !c.tasks.includes("water") ? "Nước" :
        !c.tasks.includes("litter") ? "Dọn cát" : !c.tasks.includes("health") ? "Khám" : "Chơi"
      return notify("Trước khi ngủ, bé còn cần " + missing + ".")
    }
    if (next) {
      const reason = blocked(g, next)
      if (reason) return notify(reason)
    }
    if (next !== tool) setReturns(0)
    setTool(next)
    view.current?.equip(next)
  }
  function more() {
    if (tool) equip()
    setExtra(v => !v)
  }
  const flavor = tool === "food" && c.refill ? flavorFor(c) : undefined
  const bedding = tool === "blanket" || tool === "pillow"
  function changeItem() {
    if (phase === "using") return
    if (tool === "play" || isRally(tool)) return equip(nextPlay[tool])
    if (bedding) equip(tool === "blanket" ? "pillow" : "blanket")
    if (flavor) update(s => { chooseFlavor(s.cat!, flavor === "tuna" ? "chicken" : "tuna") })
  }
  function finish(action: Tool, pile?: number) {
    let outcome: ReturnType<typeof useInRoom>
    let moreFloor = false
    update(s => {
      outcome = useInRoom(s, action, returns, pile)
      moreFloor = action === "floor" && !!floorAction(s)
    })
    if (outcome?.message) notify(outcome.message)
    if (!outcome?.success) return equip()
    if (!g.mute) void contactSound(action === "food" || action === "treat" ? "crunch" : action === "water" ? "lap" :
      action === "five" ? "clap" : action === "brush" || action === "flutter" ? "purr" : "shake")
    if (isRally(action) && (c.pawPlay?.[action] ?? 0) < 2) return
    if (action === "play" && returns < 2) return setReturns(returns + 1)
    if (action === "litter" && clumps(c) > 1) return
    if (moreFloor) return
    if (isRally(action) || action === "health" || action === "treat") view.current?.stroke("chin")
    if (isRally(action) || action === "food" || action === "play" || action === "treat" || action === "health" || bedding) meow("happy")
    equip(action === "food" && !serving(c).water ? "water" : undefined)
    if (outcome.finished && age(g) % 30 === 0) open("report")
  }
  function tap(target: Target, zone: PetZone = "cheek", side = 0) {
    if (target === "photos" || target === "book") return open(target)
    if (c.asleep) return target === "cat" || target === "sleep" ? wake() : notify("Bé đang ngủ.")
    if (target === "sleep") return equip("sleep")
    if (target === "plant" || target === "window" || target === "drawer" || target === "scratch") {
      if (!canExplore(c)) return open("vet")
      if (target === "scratch" && !c.items.post) return open("shop")
      return explore(target)
    }
    if (target === "ticket" || target === "carton" || target === "fishPin" || target === "starPin" || target === "train") {
      if (!canExplore(c)) return open("vet")
      if (target === "train") {
        view.current?.ride()
        if (c.railway?.stage !== "depart") return meow("happy")
      }
      let changed = false
      update(s => { changed = playRail(s, target) })
      if (!changed) return
      meow("happy")
      return notify(target === "ticket" ? "Vé cho hai đứa! Tìm hộp sữa rỗng trên bàn bếp." :
        target === "carton" ? "Có đầu máy rồi! Chọn huy hiệu trên giường." :
        target === "train" ? "Vuốt " + c.name + " để đóng dấu vé nhé!" :
        "Tàu đi " + stations[target === "fishPin" ? "sea" : "sky"] + " đang đợi bên thảm.")
    }
    if (target !== "cat") return equip(target)
    if (!canExplore(c)) return equip(c.missed === 2 ? "treat" : "health")
    view.current?.stroke(zone)
    let knead = false
    let stamped = false
    update(s => {
      knead = finishStroke(s, zone, side)
      if (s.cat?.railway?.stage === "home") stamped = playRail(s, "stamp")
    })
    if (stamped) {
      meow("happy")
      notify(c.name + " đã đóng dấu! Mở Chuyến tàu giấy để đọc đoạn kết.")
    } else if (knead || zone !== "cheek") notify(reactions[knead ? "knead" : zone])
    if (!g.mute) void contactSound("purr", knead)
  }

  const latest = useRef({ tap, exit, equip, finish, more, changeItem })
  useLayoutEffect(() => { latest.current = { tap, exit, equip, finish, more, changeItem } })
  useLayoutEffect(() => {
    try {
      const controller = mountWalk(canvas.current!, stick.current!, g, weather, {
        change: (room, near) => setPlace({ room, near }),
        exit: () => latest.current.exit(),
        tap: (target, zone, side) => latest.current.tap(target, zone, side),
        toggle: () => setMouseLook(v => !v),
        lock: setLocked,
        focus: setFocus,
        fallback: () => notify("Trình duyệt chỉ cho xoay trong khung game. Nhấn Esc để dùng con trỏ."),
        menu: () => setMenu(true),
        story: showStory,
        slot: index => latest.current.equip(slots[index][2]),
        more: () => latest.current.more(),
        bedtime: () => latest.current.equip("sleep"),
        flavor: () => latest.current.changeItem(),
        phase: setPhase,
        cue: setCue,
        miss: notify,
        cancel: () => latest.current.equip(),
        finish: (action, pile) => latest.current.finish(action, pile),
      }, camera.current)
      view.current = controller
      if (tool) controller.equip(tool)
      return () => {
        setLocked(false)
        setFocus(undefined)
        camera.current = controller.position()
        controller.dispose()
        view.current = undefined
      }
    } catch {
      exit()
      notify("Chưa mở được góc nhìn trong nhà. Bạn thử lại nhé.")
    }
  }, [key])
  const live = panel === "intro" && !menu
  useLayoutEffect(() => {
    view.current?.update(g, live, mouseLook, returns)
  }, [key, g, live, mouseLook, returns])
  useLayoutEffect(() => {
    if (panel !== "intro" && menu) setMenu(false)
    if (live && pendingGame.current) {
      const game = pendingGame.current
      pendingGame.current = undefined
      return equip(game)
    }
    if (!menu && story) setStory(false)
    if (tool && blocked(g, tool)) equip()
    if (live && guide.current) {
      equip()
      view.current?.guide(guide.current)
      guide.current = undefined
      return
    }
    const action = pendingContact.current
    if (!live || !action) return
    pendingContact.current = undefined
    equip()
    if (action === "call") {
      view.current?.visit(1)
      meow("happy")
    } else view.current?.petWhenNear(action)
  })
  const fee = cost(g, tool)
  const label = tool === "floor" ? floorAction(g) : tool && tools[tool].label
  const targetName = tool && (toolTarget(tool) === "cat" ? c.name : tool === "floor" ? "vết bẩn" : focusLabels[toolTarget(tool)].toLowerCase())
  const rallyHint = tool === "five" ? (cue < 0 ? "Bé giơ chân bên trái" : "Bé giơ chân bên phải") :
    tool === "flutter" ? (cue ? "Vồ ngay!" : tools.flutter.hint) : undefined
  const option = tool === "play" || isRally(tool) ? tools[nextPlay[tool]].label :
    flavor ? flavors[flavor] : bedding ? (tool === "blanket" ? "Đổi gối" : "Đổi chăn") : undefined
  const progress = isRally(tool) ? " · " + (c.pawPlay?.[tool] ?? 0) + "/3" :
    tool === "play" ? " · " + returns + "/3" : tool === "litter" ? " · Còn " + clumps(c) :
    tool === "floor" && c.floor?.step === "done" ? " · Còn " + c.floor.prints?.length : ""

  const aimed = locked && !!focus && (!tool || (toolTarget(tool) === focus && phase === "ready"))
  const interaction = tool ? label : focus === "sleep" && c.asleep ? "Gọi bé dậy" : focus === "cat"
    ? !place.near ? "Đến bên bé" : c.asleep ? "Gọi bé dậy" : c.missed === 2 ? "Dỗ bằng pate" : !canExplore(c) ? "Đi khám" : c.railway?.stage === "home" ? "Đóng dấu vé" : "Vuốt bé"
    : focus && focusLabels[focus]
  return (
    <main className="home walk-home" data-locked={locked || undefined} data-tool={tool} data-look={mouseLook} data-phase={phase}>
      <canvas key={key} ref={canvas} aria-label="Trong nhà. Nhấn F để khóa chuột, WASD để đi, E để tương tác, Esc để thả chuột. Trên điện thoại, vuốt để nhìn quanh." />
      {locked && <>
        <div className="walk-reticle" data-aimed={aimed || undefined} aria-hidden />
        {aimed && <span className="walk-action">E · {interaction}</span>}
        <div className="walk-shortcuts box">WASD · Đi<br />C · Thêm dụng cụ<br />Tab · Hoạt động<br />J · Tàu giấy<br />{c.asleep ? "L · Gọi bé" : "Esc · Thả chuột"}</div>
      </>}
      <section className="walk-hud" aria-label="Trạng thái của bé">
        {status}
        {!tool && !locked && <nav className="walk-rooms" aria-label="Đi tới phòng">
          {rooms.map((name, i) => (
            <button key={name} className={place.room === i ? "gold" : "soft"}
              aria-pressed={place.room === i} aria-label={"Đi tới " + name}
              onClick={() => view.current?.visit(i)}>{name}</button>
          ))}
        </nav>}
      </section>
      <div className="walk-options">
        <button className="soft walk-exit" onClick={exit}>‹ Góc chung</button>
        <button className="gold" aria-haspopup="dialog" onClick={() => setMenu(true)}>Hoạt động</button>
        <button className="box walk-keys" onClick={() => view.current?.lock()}>Chơi FPP · F</button>
        {tool && tool !== "litter" && !!deadline && warning &&
          <button className="soft walk-urgent" onClick={() => equip("litter")}>Dọn khay ngay</button>}
      </div>
      {menu && panel === "intro" && story && <RailChapter dismiss={() => setMenu(false)} guide={follow} />}
      {menu && panel === "intro" && !story && <Activities story={showStory} prompt={prompt} job={job} explore={explore}
        dismiss={() => setMenu(false)}
        play={game => { pendingGame.current = game }}
        call={() => {
          pendingContact.current = "call"
          if (!g.mute) void contactSound("clap")
        }}
        pet={zone => { pendingContact.current = zone }}
      />}
      <div className="walk-controls">
        <div className="walk-stick" ref={stick} aria-hidden><span /></div>
        {!tool && !locked && <div className="walk-approach">
          {warning && (deadline || warning.route === "floor") ? (
            <button className="soft" aria-description={warning.hint} onClick={() =>
              equip(warning.route === "floor" ? "floor" : warning.route === "vet" ? "health" : "litter")}>
              {warning.route === "floor" ? "Dọn sàn" : warning.route === "vet" ? "Bé cần đi khám" : "Dọn khay ngay"}
            </button>
          ) : c.railway && c.railway.stage !== "done" && canExplore(c) ? (
            <button className="soft" onClick={showStory}>{objective(c.railway)} ›</button>
          ) : place.room === 2 && !c.asleep ? (
            <button className="soft" onClick={() => equip("sleep")}>Cho bé ngủ</button>
          ) : <span className="box">{place.near ? (signs?.description || c.name) :
            place.room === 0 ? "Chạm tô để cho ăn" :
            <><span className="walk-keys">Giữ chuột phải hoặc WASD · </span>Chạm sàn để đi</>}</span>}
          <button className="gold" onClick={() => place.near ? tap("cat") : view.current?.visit(1)}>
            <Heart />{!place.near ? "Đến bên bé" : c.asleep ? "Gọi bé dậy" : c.missed === 2 ? "Dỗ bằng pate" : canExplore(c) ? "Vuốt má" : "Đi khám"}
          </button>
        </div>}
      </div>
      {tool ? <div className="walk-use">
        <span className={rallyHint ? "box rally-cue" : "box"} role="status">
          {phase === "approach" ? "Đang tới " + rooms[tools[tool].room].toLowerCase() + "…" :
            rallyHint && phase === "using" ? (tool === "five" ? "Chạm chân!" : "Bắt được rồi!") :
            rallyHint && phase === "ready" ? rallyHint + (locked ?
              (tool === "five" ? " · Z trái, X phải" : " · E") + " · R " + option + " · Q cất" : "") :
            locked ? (phase === "using" ? label + "…" : (aimed ? "Nhấp trái hoặc E" : label + " · G tới " + targetName) +
              (fee ? " · " + fee + " xu" + (tool === "health" ? " trả sau" : "") : "") +
              (option ? " · R · " + (flavor ? "Vị " : "") + option : "") + " · Q cất") :
            phase === "carry" ? "Mang tới " + rooms[tools[tool].room].toLowerCase() : tools[tool].hint}
          {rallyHint ? <b>{progress}</b> : progress}
        </span>
        <button className="soft" onClick={() => equip()}>Cất</button>
        {tool === "five" && phase !== "carry" && phase !== "approach" ? <>
          <button className="gold" disabled={phase === "using"} onClick={() => view.current?.answer(-1)}>Trái</button>
          <button className="gold" disabled={phase === "using"} onClick={() => view.current?.answer(1)}>Phải</button>
        </> : <button className="gold" disabled={phase === "approach" || phase === "using"} onClick={() => view.current?.perform()}>
          {phase === "carry" ? "Lại gần" : label}{phase !== "carry" && fee ? " · " + fee + (tool === "health" ? " xu trả sau" : " xu") : ""}
        </button>}
        {option && <button className="soft" disabled={phase === "using"} onClick={changeItem}>{option}</button>}
        {tool === "play" && <button className="soft" onClick={() => { equip(); open("play") }}>Trò khác</button>}
      </div> : <nav className="walk-care" aria-label="Chăm bé">
        {(extra ? extraCare : care).map(([label, Icon, action], index) => (
          <button className="care-btn box" disabled={c.asleep && action !== "sleep"} key={action} onClick={() => equip(action)}>
            <Icon />{locked && ((index + (extra ? 6 : 1)) % 10) + " · "}{action === "sleep" && c.asleep ? "Đánh thức" : label}
          </button>
        ))}
        <button className="care-btn box walk-more" aria-pressed={extra} onClick={more}><ChevronRight />{locked && "C · "}{extra ? "Trở lại" : "Thêm"}</button>
      </nav>}
    </main>
  )
}
