import { useRef, useState, type ReactNode } from "react"
import { Actions, Sheet, useGame, CatImage } from "./shared"
import { age, log, type Game } from "./game"
import { beat, ending, getHouse, residents, keyChoices, type Beat } from "./house"
import { coatOf } from "./coats"
import { neighbors } from "./neighbors"
import { nature } from "./room"
import { type Page, type EverydayPage } from "./houseState"
import { ringBell } from "./audio"
import {
  moods,
  traits,
  feeling,
  soothe,
  comfort,
  partner,
  together,
  pairScenes,
  keyStory,
  unlock,
  rank,
  ranks,
  stock,
  labels,
  order,
  serve,
  assist,
} from "./living"
import HouseStage, { Sprite, type Actor } from "./HouseStage"
import type { View } from "./houseArt"
import ArrangeRoom from "./ArrangeRoom"
import "./everyday.css"

type Props = {
  page: EverydayPage
  title: string
  go: (page: Page) => void
}

export default function Everyday({ page, title, go }: Props) {
  const { g, update, meow, open, back } = useGame()
  const c = g.cat!,
    h = c.house ?? {}
  const trigger = useRef<(() => void) | null>(null)
  const [message, say] = useState("")
  const [pick, select] = useState(0)
  function run(fn: (s: Game) => boolean, sound: "happy" | "normal" | "bell" = "happy") {
    let ok = false
    update((s) => {
      ok = fn(s)
    })
    if (!ok) return
    say("")
    if (sound === "bell") {
      if (!g.mute) void ringBell()
    } else meow(sound)
  }
  const hero: Actor = { coat: coatOf(c), pose: "normal", look: h.look }
  let other: Actor | undefined,
    move: Beat | undefined,
    view: View = "hall",
    intro = "",
    text = "",
    detail = "",
    scene = page as string,
    tag = "",
    dark = false
  let extra: ReactNode, buttons: ReactNode, foreground: ReactNode
  let drop = () => {}
  if (page === "layout") return <ArrangeRoom go={go} />
  const home = (
    <button className="soft" onClick={() => go("rooms")}>
      Về phòng
    </button>
  )
  if (page === "daily") {
    const type = nature(c),
      [name, line] = traits[type],
      kind = feeling(g),
      m = moods[kind],
      n = h.comfort?.step ?? 0
    intro = name + " • " + m.title
    detail = line
    view = kind === 1 || kind === 4 ? "bed" : "hall"
    dark = kind === 3
    scene = "relax-" + kind + " phase-" + n
    hero.pose =
      n === 2
        ? kind === 1
          ? "sleeping"
          : "content"
        : n
          ? "lying"
          : kind === 3
            ? "shy"
            : kind === 2
              ? "sulking"
              : "normal"
    if (!n)
      hero.reaction = {
        gesture: kind === 0 ? "sneeze" : kind === 1 ? "yawn" : kind === 4 ? "sniff" : "startle",
      }
    if (n) foreground = <Sprite item={m.first.item} extra="comfort-prop" />
    if (kind === 3)
      foreground = (
        <>
          {foreground}
          <span aria-hidden className="storm-drips" />
        </>
      )
    text =
      n === 0
        ? m.line + " " + m.first.text
        : n === 1
          ? "Bé tiến lại gần hơn. Kéo đệm tới cạnh bé, ngồi cùng một lát nhé."
          : m.last
    move = n === 0 ? m.first : n === 1 ? soothe : undefined
    drop = () => run((s) => comfort(s, kind, n), n === 0 ? "normal" : "happy")
    buttons =
      n === 2 && kind === 4 ? (
        <button className="gold" onClick={() => open("food")}>
          Giờ ăn
        </button>
      ) : (
        <button className="soft" onClick={() => go("pair")}>
          Chơi đôi
        </button>
      )
    if (age(g) % 3 === 0 && !h.morning)
      extra = (
        <div className="house-choices">
          <button
            onClick={() => {
              const present = ["một bông cúc vàng", "một chiếc lá hình tim", "một quả chuông bé xíu"][
                Math.floor(age(g) / 3) % 3
              ]
              run((s) => {
                const a = getHouse(s.cat!)
                if (a.morning) return false
                a.morning = true
                log(s, "Dưới gối • " + c.name + " giấu " + present + " bên gối bạn.")
                return true
              }, "bell")
              say("Bé giấu " + present + " dưới gối! Đã ghi vào Nhật ký.")
            }}
          >
            Có gì dưới gối?
          </button>
        </div>
      )
    if (h.morning)
      foreground = (
        <>
          {foreground}
          <Sprite
            item={(["flower", "leaf", "bell"] as const)[Math.floor(age(g) / 3) % 3]}
            extra="keepsake"
          />
        </>
      )
  } else if (page === "pair") {
    const { guest, id, slot, friend } = partner(h)
    const n = h.pair?.step ?? 0
    const points = h.closeness?.[id] ?? 0
    const rain = [3, 6].includes(age(g) % 7)
    scene = "pals pals-" + n
    intro =
      c.name +
      " & " +
      guest.name +
      " • " +
      (points >= 3 ? "Bạn thân" : points ? "Thân quen" : "Làm quen")
    move = pairScenes[n]
    dark = rain
    hero.pose = (["normal", "walking", "sulking", "bat", "normal", "sleeping"] as const)[n]
    other = {
      coat: guest.coat,
      look: friend ? friend.look : "muc",
      pose: (["happy", "walking", "sulking", "bat", "content", "sleeping"] as const)[n],
    }
    if (n === 4) {
      hero.reaction = { gesture: "wash" }
      other.reaction = { gesture: "wash" }
    }
    if (n === 5)
      foreground = (
        <>
          <Sprite item="pillow" extra="pair-pillow" />
          {rain && <span className="storm-drips" aria-hidden />}
        </>
      )
    text =
      move?.text ??
      (rain
        ? "Mưa gõ lên cửa kính. Hai bé rúc vào nhau, ngủ chung một chiếc gối."
        : "Bốn chiếc tai, một chiếc gối. Đến khi ngủ hai bé vẫn không chịu rời nhau.")
    detail = n === 5 ? "Đã cùng chơi " + points + " ngày." : n + 1 + "/5"
    drop = () => run((s) => together(s, slot, n), n === 1 ? "normal" : "happy")
    const switchTo = (index: number) => {
      say("")
      update((s) => {
        const a = getHouse(s.cat!)
        a.pair = { partner: index, step: 0, played: a.pair?.played ?? 0 }
      })
    }
    if (h.friends?.length)
      extra = (
        <div className="house-choices">
          {["Mực", ...h.friends.map((v) => residents[v.id].name)].map((name, i) => (
            <button
              key={i}
              aria-pressed={slot === i}
              disabled={(n > 0 && n < 5) || slot === i}
              onClick={() => switchTo(i)}
            >
              {name}
            </button>
          ))}
        </div>
      )
    buttons =
      n === 5 ? (
        <button className="gold" onClick={() => switchTo(slot)}>
          Chơi lại
        </button>
      ) : (
        <button className="soft" onClick={() => go("family")}>
          Bạn cùng nhà
        </button>
      )
  } else if (page === "key") {
    if (!ending(h))
      return (
        <Sheet title={title}>
          <p>Hãy cùng Mực dựng xong Căn cứ bí mật trước nhé.</p>
          <Actions>
            {home}
            <button className="gold" onClick={() => go("tent")}>
              Đến lều
            </button>
          </Actions>
        </Sheet>
      )
    const s = keyStory(c),
      k = h.key,
      i = s.i
    const waiting = age(g) < s.day && i < 4
    const choosing = k?.found
    scene = "key-story scene-" + i
    view = i === 1 && s.path.item === "boat" ? "river" : i === 2 ? "bed" : "hall"
    dark = i < 3
    other = { coat: "calico", look: "muc", pose: i === 4 ? "content" : "normal" }
    if (i >= 2 && !(i === 2 && waiting))
      foreground = (
        <span className="may">
          <CatImage animated coat={neighbors[0].coat} pose={i === 4 ? "happy" : "peeking"} />
        </span>
      )
    if (i === 4) hero.pose = "happy"
    intro = waiting ? "Chương sau • Ngày " + s.day : s.title + (i < 4 ? " · " + (i + 1) + "/4" : "")
    text = waiting ? "Cất chiếc chìa khóa dưới gối. Mai Mực sẽ quay lại đón bé." : s.line
    detail = waiting ? "Hôm nay • " + keyChoices[i - 1][k!.choices[i - 1]] : ""
    if (waiting || choosing || i === 4)
      foreground = (
        <>
          {foreground}
          <Sprite item={i === 4 && k?.choices[3] ? "bell" : "key"} extra="keepsake" />
        </>
      )
    if (!waiting && i < 4) {
      if (choosing)
        buttons = (
          <>
            {s.choices.map((label, j) => (
              <button
                className={j ? "soft" : "gold"}
                key={label}
                onClick={() => run((state) => unlock(state, i, j), "bell")}
              >
                {label}
              </button>
            ))}
          </>
        )
      else {
        move = s.step
        drop = () => run((state) => unlock(state, i), "normal")
      }
    } else
      buttons = (
        <>
          <button className="soft" onClick={() => go("album")}>
            Kỷ vật
          </button>
          {i === 4 && (
            <button className="gold" onClick={() => go("chime")}>
              Tiếng chuông
            </button>
          )}
        </>
      )
  } else {
    const job = g.career,
      shifts = job?.shifts ?? 0,
      level = rank(shifts),
      o = order(g)
    const canOpen = shifts >= 3
    const busy = !!g.shift || !!g.stall || g.shifts >= g.limit
    intro = ranks[level] + " • " + shifts + " ca"
    view = "kitchen"
    hero.pose = "happy"
    scene = job?.assistant === g.day ? "counter assisted" : "counter"
    foreground = (
      <>
        <div className="counter-top" aria-hidden />
        {!!job?.level && (
          <Sprite
            item={job.display === 1 ? "flower" : job.display === 2 ? "light" : "bell"}
            extra="counter-decor"
          />
        )}
      </>
    )
    if (job?.opened)
      buttons = (
        <button className="soft" onClick={() => go("workshop")}>
          Góc chủ tiệm
        </button>
      )
    if (!job?.opened) {
      text = canOpen
        ? "Ba ca đầu đã xong! Mở tiệm gói quà của " + c.name + " để nhận khách đầu tiên."
        : "Làm xong " + (3 - shifts) + " ca nữa để mở tiệm gói quà của " + c.name + "."
      detail = "Mỗi đơn dùng một ca. Cứ ba đơn sẽ có khách đặc biệt."
      if (canOpen)
        buttons = (
          <button
            className="gold"
            onClick={() =>
              run((s) => {
                if (!s.career || s.career.opened || s.career.shifts < 3) return false
                s.career.opened = true
                log(s, "Tiệm nhỏ của " + c.name + " mở cửa. Một vị khách đang chờ!")
                return true
              }, "bell")
            }
          >
            Mở tiệm
          </button>
        )
    } else if (o.step === 3 || busy) {
      text =
        o.step === 3
          ? "Đã giao quà. Mai lại có khách ghé tiệm!"
          : g.shift || g.stall
            ? "Hoàn tất ca đang dở trước nhé."
            : "Hết ca rồi. Mai mở tiệm tiếp nhé!"
      detail = (job.served ?? 0) + " đơn • " + g.coins + " xu"
      foreground = (
        <>
          {foreground}
          <Sprite item="bag" extra="keepsake" />
        </>
      )
    } else {
      const [name, line, coat] = o.guest
      const step = o.step,
        want = o.picks[step],
        index = step * 2 + pick
      other = { coat, pose: "normal" }
      hero.pose = "bat"
      tag = name + "-" + step + "-" + pick
      intro = ranks[level] + " • " + name + (o.vip ? " ★" : "") + " · " + o.pay + " xu"
      text = o.visits
        ? name + " lại ghé lần thứ " + (o.visits + 1) + ". Vẫn nhớ cách gói của bé! Thưởng 5 xu."
        : line
      detail = "Món " + (step + 1) + "/3 • " + o.picks.map((n) => labels[n]).join(" + ")
      move = beat("Gói " + labels[index].toLowerCase(), "", stock[index], "bag", stock[index] === "ball")
      extra = (
        <div className="house-choices">
          {job.level === 2 && job.assistant !== g.day && (
            <button onClick={() => run((s) => assist(s, step), "bell")}>Bé phụ gói</button>
          )}
          {[0, 1].map((v) => (
            <button
              key={v}
              aria-pressed={pick === v}
              onClick={() => {
                select(v)
                say("")
              }}
            >
              {labels[step * 2 + v]}
            </button>
          ))}
        </div>
      )
      drop = () => {
        if (index !== want) {
          say(name + " đang chờ " + labels[want].toLowerCase() + ". Đổi món rồi gói tiếp nhé.")
          return
        }
        run((s) => serve(s, step, index), step === 2 ? "bell" : "happy")
        select(0)
        if (step === 2) say(name + " ôm túi quà chạy về. Bạn nhận " + o.pay + " xu!")
      }
    }
  }
  return (
    <Sheet title={title}>
      <section className="dayhouse">
        <div className="panorama">
          <HouseStage
            key={scene + tag + move?.label}
            trigger={trigger}
            hero={hero}
            other={other}
            view={view}
            move={move}
            dark={dark}
            onDrop={drop}
            animation={scene}
          >
            {foreground}
          </HouseStage>
        </div>
        <div className="house-info">
          <h3>{intro}</h3>
          <p role="status">{message || text}</p>
          {extra}
          {detail && <small>{detail}</small>}
        </div>
      </section>
      <Actions>
        {home}
        {page === "shop" && !move && (
          <button className="soft" onClick={back}>
            Trở lại
          </button>
        )}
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
