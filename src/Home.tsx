import { useEffect, useState } from "react"
import {
  BookHeart,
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
import { Scene } from "./scenes"
import { events } from "./events"
import { Actions, CatImage, Money, useGame, type Panel } from "./shared"
import { age, catPose, complete, level, levels, needs, revive, revivedCost, type Cat } from "./game"
import { CarePanels } from "./Care"
import { LifePanels } from "./Life"

const stats = [
  ["Bụng", "food"],
  ["Sạch", "clean"],
  ["Khỏe", "vet"],
  ["Vui", "play"],
] as const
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
          <CatImage animated origin={c.origin} size={143} pose="sick" />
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
          <CatImage animated origin={c.origin} size={155} sleep={!visit} />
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
            <CatImage origin={g.album[0].cat.origin} size={165} />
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
          <button className="soft" onClick={step}>
            Sang ngày mới
          </button>
        )}
      </Actions>
    </div>
  )
}
function thought(c: Cat, pose: ReturnType<typeof catPose>, story: boolean, gift?: string): [string, Panel] {
  if (c.asleep) return ["Zzz…", "sleep"]
  if (story) return ["Chuyện hôm nay!", "story"]
  if (pose === "sick") return [c.missed >= 5 ? "Bé cần nhập viện ngay." : "Bé bỏ ăn rồi. Đi khám nhé!", "vet"]
  if (pose === "sulking") return ["Bé dỗi rồi. Dỗ bằng pate nhé!", "play"]
  if (pose === "shy") return ["Bé đang sợ. Ngồi gần thôi, đừng vội bế.", "food"]
  if (pose === "hungry") return [c.missed ? "Meo! Tô trống rồi…" : "Tới giờ ăn chưa?", "food"]
  if (pose === "content") return [gift ? "Bé vừa tha về " + gift.toLowerCase() + "." : "Mình nghỉ nhé?", "sleep"]
  const check = !c.tasks.includes("health")
  if (check && c.tasks.includes("water") && c.tasks.includes("litter"))
    return ["Kiểm tra sức khỏe cho bé nhé!", "vet"]
  const greeting = ["Meo…", "No rồi!", "Rừ rừ…", "Bạn về rồi!", "Cho bé theo với!"][level(c)]
  return [greeting, check ? "vet" : "heart"]
}

export function Home() {
  const { g, open, meow, step, notify } = useGame(),
    c = g.cat
  const active = c?.signed && !c.deadline
  const done = active && complete(c)
  const bars = active ? needs(g) : []
  const story = events[age(g) % 30] && c?.eventDone !== g.day
  const [pet, setPet] = useState(false)
  const pose = catPose(g, pet)
  const gift = done && c.stamps % 7 === 0 ? c.gifts.at(-1) : undefined
  const [message, target] = active ? thought(c, pose, story, gift) : (["", "heart"] as const)
  useEffect(() => {
    if (pet) {
      const id = setTimeout(() => setPet(false), 1450)
      return () => clearTimeout(id)
    }
  }, [pet])
  useEffect(() => {
    if (active && !c.asleep) {
      if (c.greeted !== g.day) open("newday")
      else if (story) open("story")
    }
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
  return (
    <main className={"home" + (active && c.asleep ? " night" : "")}>
      <Scene />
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
          <button className="pledge" aria-label="Giấy hứa" onClick={() => open("promise")}>
            <i />
            <i />
            <i />
            <i />
            <PawPrint />
          </button>
          <div className="rug" />
          <div className="dish" />
          <div className="ball" />
          <button
            aria-label={"Vuốt ve " + c.name}
            className={"pet" + (c.stamps >= 14 ? " grown" : "")}
            onClick={() => {
              if (c.asleep) {
                notify("Bé đang ngủ ngon. Hẹn mai nhé!")
                return
              }
              meow()
              if (c.missed < 2) setPet(true)
              open("play")
            }}
          >
            <CatImage animated pose={pose} gift={gift} origin={c.origin} />
          </button>
          <section className="hud">
            <div className="status-panel box">
              <div className="summary">
                <button className="pet-name" onClick={() => open("heart")}>
                  {c.name}
                </button>
                {day}
                <span>·</span>
                <button className="bond" aria-label="Gắn bó" onClick={() => open("heart")}>
                  {levels[level(c)][1]}
                </button>
                {coins}
              </div>
              <div className="stats">
                {stats.map(([label, panel], i) => (
                  <button key={label} className="stat" onClick={() => open(panel)}>
                    <span>{label}</span>
                    <span>{bars[i]}</span>
                    <i>
                      <i style={{ width: bars[i] + "%" }} />
                    </i>
                  </button>
                ))}
              </div>
            </div>
            <button className="thought box" onClick={() => open(target)}>
              {pet && pose === "happy" ? "Rừ rừ…" : message}
            </button>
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
            <button className="round" title="Nhật ký" aria-label="Nhật ký" onClick={() => open("book")}>
              <BookHeart />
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
            {actions.map(([label, Icon, panel]) => (
              <button
                disabled={c.asleep}
                onClick={() => open(panel)}
                key={label}
                className="care-btn box"
              >
                <Icon />
                {label}
              </button>
            ))}
            {c.asleep ? (
              <button className="gold job" onClick={() => (g.quick ? step() : open("sleep"))}>
                <MoonStar />
                {g.quick ? "Sang ngày mới" : "Bé đang ngủ"}
              </button>
            ) : (
              <button className="gold job" onClick={() => open("work")}>
                <BriefcaseBusiness /> Đi làm thêm · còn {g.limit - g.shifts} ca
              </button>
            )}
          </nav>
        </>
      )}
    </main>
  )
}
const carePanels: Panel[] = ["brush", "shop", "food", "clean", "vet", "play", "sitter", "sleep", "heart"]
export function Panels() {
  const { panel, g } = useGame()
  return carePanels.includes(panel) && g.cat ? <CarePanels key={panel} /> : <LifePanels />
}
