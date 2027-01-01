import { useRef, useState, type ReactNode } from "react"
import { Actions, Sheet, useGame, useSets } from "./shared"
import { coatOf } from "./coats"
import { age, type Game } from "./game"
import { growth, keeps, toys, type Page, type PorchPage } from "./houseState"
import { beat, getHouse, season, type Beat, type Item } from "./house"
import { improve } from "./living"
import {
  ages,
  celebrate,
  chime,
  chimes,
  choices,
  groom,
  moments,
  occasion,
  outing,
  helpNeighbor,
  signs,
  streets,
  tasks,
} from "./porch"
import HouseStage, { Sprite, type Actor } from "./HouseStage"
import { Toy } from "./MatToy"
import { Place, saveMoment, type Scenery } from "./StreetArt"
import { ringBell } from "./audio"
import "./porch.css"

type Props = {
  page: PorchPage
  title: string
  go: (page: Page) => void
}
const kg = (g: number) => (g / 1000).toFixed(2).replace(".", ",") + " kg"
export default function Porch({ page, title, go }: Props) {
  const { g, update, close, meow, open, notify } = useGame()
  const sets = useSets()
  const c = g.cat!,
    h = c.house ?? {},
    d = age(g)
  const [selection, pick] = useState<number>()
  const trigger = useRef<(() => void) | null>(null)
  const run = (fn: (s: Game) => boolean) => {
    let ok = false
    update((s) => {
      ok = fn(s)
    })
    if (ok) {
      if (page === "chime" || page === "celebrate") {
        if (!g.mute) void ringBell()
      } else meow("happy")
    }
  }
  let hero: Actor = { coat: coatOf(c), pose: "normal", look: h.look }
  let other: Actor | undefined,
    move: Beat | undefined,
    place: Scenery | undefined = "porch",
    scene = page as string,
    headline = "",
    text = "",
    note = "",
    dark = false
  let extras: ReactNode, foreground: ReactNode, buttons: ReactNode
  let drop = () => {}
  const home = page === "porch" ? "rooms" : page === "workshop" ? "shop" : "porch"
  const link = (p: Page, label: string) => <button onClick={() => go(p)}>{label}</button>
  const badge = (item: Item) => <Sprite item={item} extra="porch-prize" />
  if (page === "porch") {
    const favorite = keeps(h),
      toy = selection ?? h.toy ?? favorite
    const got = h.toys?.length
    headline = c.name + " • " + ages[growth(d)] + " · Ngày " + d
    text = got
      ? "Hay chơi nhất • " + toys[favorite] + ". Chọn đồ để bé mang vào phòng."
      : "Chọn món bé thích rồi kéo trên sàn phòng chính."
    hero.pose = "bat"
    foreground =
      toy === 0 ? (
        badge("ball")
      ) : (
        <div className="porch-prize">
          <Toy id={toy} />
        </div>
      )
    extras = (
      <>
        <div className="house-choices">
          {toys.map((v, i) => (
            <button key={v} aria-pressed={toy === i} onClick={() => pick(i)}>
              {v}
            </button>
          ))}
        </div>
        <div className="house-choices porch-links">
          {link("groom", "Chăm chút")}
          {link("street", "Khu phố mèo")}
          {link("celebrate", "Ngày đáng nhớ")}
          {g.career?.opened && link("workshop", "Góc chủ tiệm")}
          {h.key?.days.length === 4 && link("chime", "Tiếng chuông")}
          {h.chime?.choices.length === 5 && link("va", h.va?.photo ? "Thăm Vá" : "Gặp Vá")}
        </div>
      </>
    )
    buttons = (
      <button
        className="gold"
        onClick={() => {
          update((s) => {
            const a = getHouse(s.cat!)
            a.toy = toy
            a.page = "rooms"
          })
          close()
          notify(
            [
              "Kéo bóng rồi hất nhẹ. Dùng phím ← → để lăn.",
              "Kéo tay áo khỏi chân bé rồi thả nhé!",
              "Hất lá lên cho bé vồ nhé!",
            ][toy],
          )
        }}
      >
        Chơi trên thảm
      </button>
    )
  } else if (page === "groom") {
    place = undefined
    const mask = h.groomed ?? 0
    const i = selection ?? tasks.findIndex((_, j) => !(mask & (1 << j)))
    const done = i < 0 || !!(mask & (1 << i))
    const record = h.scales?.[0],
      prior = h.scales?.[1]
    const weight = record
      ? "Ngày " + record.day + " • " + kg(record.grams) + (prior ? " · Trước " + kg(prior.grams) : "")
      : "Chưa cân"
    headline = ages[growth(d)] + " · " + weight
    hero.pose = done ? "content" : i === 2 ? "bat" : "normal"
    if (!done) {
      move = tasks[i]
      drop = () => {
        run((s) => groom(s, i))
        pick(i)
      }
    } else foreground = badge(i < 0 ? "badge" : tasks[i].item)
    text =
      move?.text ??
      [
        "Cân xong rồi! Bé vẫn ngồi im trên đĩa cân.",
        "Lông tơi rồi, bé xoay người khoe đuôi.",
        "Bé xòe bàn chân thử lại trên tấm khăn.",
        "Hai tai dựng lên nghe ngóng.",
      ][i] ??
      "Bé đã sẵn sàng đi chơi."
    note = signs(g)
    extras = (
      <div className="house-choices">
        {["Cân", "Lông", "Móng", "Tai"].map((n, j) => (
          <button key={n} aria-pressed={i === j} onClick={() => pick(j)}>
            {mask & (1 << j) ? "✓ " : ""}
            {n}
          </button>
        ))}
      </div>
    )
    buttons =
      c.missed || c.recovering ? (
        <button className="soft" onClick={() => open("vet")}>
          Khám
        </button>
      ) : (
        <button
          className="soft"
          onClick={() =>
            update((s) => {
              const a = getHouse(s.cat!)
              a.room = "bath"
              a.page = "rooms"
            })
          }
        >
          Tắm
        </button>
      )
  } else if (page === "street") {
    const i = h.district ?? 0
    const { place: p, stop, done, move: m } = outing(g, i)
    place = p.view
    headline =
      p.friend + " • " + (stop.visits >= 3 ? "Bạn thân" : stop.visits ? "Thân quen" : "Lần đầu gặp")
    other = { coat: p.coat, pose: done ? "happy" : stop.step ? "bat" : "normal" }
    hero.pose = done ? "happy" : "normal"
    text = done
      ? p.friend + " vẫy đuôi chào. Mai ghé chơi tiếp nhé."
      : !stop.visits && !stop.step
        ? p.line + " " + m!.text
        : m!.text
    note = done ? p.reward + " · " + stop.visits + " lần giúp bạn" : "Việc " + (stop.step + 1) + "/2"
    move = m
    drop = () => run((s) => helpNeighbor(s, i, stop.step))
    if (done) foreground = badge((["bell", "flower", "fish"] as const)[i])
    extras = (
      <div className="house-choices">
        {streets.map((spot, j) => (
          <button
            key={spot.name}
            aria-pressed={i === j}
            onClick={() =>
              update((s) => {
                getHouse(s.cat!).district = j
              })
            }
          >
            {spot.name}
          </button>
        ))}
      </div>
    )
    if (done)
      buttons = (
        <button
          className="gold"
          onClick={() =>
            update((s) => {
              getHouse(s.cat!).district = (i + 1) % 3
            })
          }
        >
          Đi tiếp
        </button>
      )
  } else if (page === "workshop") {
    place = undefined
    const job = g.career,
      level = job?.level ?? 0,
      need = level === 0 ? 1 : 3
    const show = job?.display ?? 0
    headline =
      ["Góc gói quà", "Kệ trưng bày", "Hai thợ gói quà"][level] + " · " + (job?.served ?? 0) + " đơn"
    foreground = badge((["bell", "flower", "light"] as const)[show])
    text = !job?.opened
      ? "Mở Tiệm nhỏ sau ba ca làm thêm."
      : level === 2
        ? "Mỗi ngày bé phụ gói một món. Khách quay lại thưởng thêm 5 xu."
        : job.served < need
          ? "Giao thêm " + (need - job.served) + " đơn để nâng cấp."
          : level
            ? "Đặt gối cạnh quầy cho bé ngồi phụ gói."
            : "Bé đã chọn tấm ván làm kệ. Đưa nó lên tường nhé."
    if (job?.opened && level < 2 && job.served >= need) {
      move = level ? beat("Kê gối", text, "pillow", "cat") : beat("Đóng kệ", text, "shelf", "foot")
      drop = () => run((s) => improve(s, level))
    }
    note = "Thưởng nâng cấp • +" + level * 5 + " xu mỗi đơn"
    if (level)
      extras = (
        <div className="house-choices">
          {["Chuông", "Hoa", "Đèn"].map((n, i) => (
            <button
              key={n}
              aria-pressed={i === show}
              onClick={() =>
                update((s) => {
                  s.career!.display = i
                })
              }
            >
              {n}
            </button>
          ))}
        </div>
      )
    if (job?.clients) note += " · " + job.clients.filter((n) => n > 1).length + " khách quen"
  } else if (page === "celebrate") {
    place = "festival"
    const dates = moments(g)
    const day = selection ?? dates.find((v) => !h.parties?.some((p) => p.day === v)) ?? dates[0]
    const i = dates.indexOf(day)
    const m = occasion(day),
      photo = h.parties?.find((p) => p.day === day)
    headline = m.title + " • Ngày " + day
    hero = {
      ...hero,
      pose: photo ? "happy" : "normal",
      look: photo ? photo.look : h.look,
      stage: growth(day),
    }
    other = { coat: "calico", look: "muc", pose: photo ? "happy" : "bat" }
    text = photo ? "Mực tặng bé " + m.gift.toLowerCase() + ". Hai đứa đã có ảnh chung!" : m.line
    dark = true
    if (!photo) {
      move = beat("Tặng quà", "Mang quà đến cho bé", m.item, "cat")
      drop = () => {
        pick(day)
        run((s) => celebrate(s, day))
      }
    } else {
      foreground = badge(m.item)
      buttons = (
        <button className="gold" onClick={() => saveMoment(c, photo, sets)}>
          Lưu ảnh
        </button>
      )
    }
    extras = (
      <div className="house-choices">
        <button disabled={i === dates.length - 1} onClick={() => pick(dates[i + 1])}>
          Dịp trước
        </button>
        <span>
          {h.parties?.length ?? 0}/{dates.length} ảnh
        </span>
        <button disabled={!i} onClick={() => pick(dates[i - 1])}>
          Dịp sau
        </button>
      </div>
    )
    note = dates.length === 1 ? "Ngày 7 • Tuần đầu bên nhau" : "Cứ 15 ngày lại có một dịp mới."
  } else if (h.key?.days.length === 4) {
    const story = chimes(c),
      k = h.chime,
      i = story.i
    const waiting = i < 5 && d < story.day
    dark = true
    other = { coat: story.guest.coat, pose: i === 5 ? "happy" : "normal" }
    if (i > 0 && i < 4 && !waiting) place = streets[i - 1].view
    headline = waiting ? "Hẹn ngày " + story.day : story.title + (i < 5 ? " · " + (i + 1) + "/5" : "")
    text = waiting ? "Bé cất cuộn dây vào túi. Mai mình đi tiếp nhé." : story.line
    if (waiting || i === 5) {
      foreground = badge("bell")
      note = waiting ? "Hôm nay • " + choices[i - 1][k!.choices[i - 1]] : "Đã ghi vào Nhật ký"
      buttons = (
        <>
          <button className="soft" onClick={() => go("album")}>
            Kỷ vật
          </button>
          {i === 5 && (
            <button className="gold" onClick={() => go("va")}>
              Gặp Vá
            </button>
          )}
        </>
      )
    } else if (k?.found) {
      foreground = badge(story.move!.item)
      buttons = choices[i].map((label, j) => (
        <button key={label} className={j ? "soft" : "gold"} onClick={() => run((s) => chime(s, i, j))}>
          {label}
        </button>
      ))
    } else {
      move = story.move
      note = move?.text ?? ""
      drop = () => run((s) => chime(s, i))
    }
  } else {
    headline = title
    text = "Hoàn thành bốn chương Chiếc chìa khóa thứ ba để mở truyện."
    buttons = link("key", "Xem chìa khóa")
  }
  return (
    <Sheet title={title}>
      <section className="dayhouse porch">
        <div className="panorama">
          <HouseStage
            key={[page, place, move?.label, headline].join("-")}
            trigger={trigger}
            hero={hero}
            other={other}
            move={move}
            animation={scene}
            dark={dark}
            view={page === "workshop" ? "kitchen" : page === "groom" ? "bath" : "hall"}
            onDrop={drop}
          >
            {place && <Place place={place} s={season(g)} dark={dark} />}
            {foreground}
          </HouseStage>
        </div>
        <div className="house-info">
          <h3>{headline}</h3>
          <p role="status">{text}</p>
          {extras}
          {note && <small>{note}</small>}
        </div>
      </section>
      <Actions>
        <button className="soft" onClick={() => go(home)}>
          {page === "porch" ? "Về phòng" : page === "workshop" ? "Về tiệm" : "Ra hiên"}
        </button>
        {move && (
          <button className="gold" onClick={() => trigger.current?.()}>
            {move.label}
          </button>
        )}
        {buttons}
      </Actions>
    </Sheet>
  )
}
