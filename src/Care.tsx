import { coatOf } from "./coats"
import { pendingFloor } from "./floor"
import { dreamFor, dreamLabel } from "./dream"
import { ringBell, contactSound } from "./audio"
import { nature } from "./room"
import { learn, favoriteCheek, rubCheek } from "./houseState"
import type { Gesture } from "./pixels"
import { lazy, useEffect, useRef, useState, useTransition } from "react"
import { Bell, Cat, CircleDot, Dices, Bone, Fish, Hospital, MoonStar, PawPrint } from "./icons"
import { Sheet, Actions, Line, Money, CatImage, useGame } from "./shared"
import { favouriteGame } from "./events"
import { inProgress, offerGame } from "./play"
import { canExplore } from "./room"
import {
  age,
  canMeet,
  care,
  catPose,
  complete,
  wakeCat,
  hire,
  level,
  log,
  payVet,
  remember,
  remainingCare,
  vetPayments,
  healthPrice,
  serving,
  type Task,
} from "./game"

const CareTools = lazy(() => import("./CareTools"))
const Checkup = lazy(() => import("./Checkup"))
const Snack = lazy(() => import("./Snack"))

const products = [
  ["pate", "Pate thưởng", 25],
  ["ball", "Bóng len", 40],
  ["wand", "Cần câu", 80],
  ["post", "Cây cào", 200],
] as const

function Petting({ act }: { act: (t: Task, gameWithToy?: boolean) => void }) {
  const { g, meow, open, update } = useGame(),
    c = g.cat!
  const timer = useRef<number>(undefined)
  const [mood, setMood] = useState("")
  const refused = useRef(false)
  const [bite, setBite] = useState(false)
  const [belly, showBelly] = useState(false)
  const [reaction, setReaction] = useState<{ gesture: Gesture }>()
  const side = useRef(0)
  const preferred = favoriteCheek(c)
  const familiar = level(c) >= 2 || !!preferred
  const stroke = (left = false) => {
    if (!canExplore(c)) return
    side.current = left ? -1 : 1
    const favorite = preferred
      ? preferred === side.current
      : left === (nature(c) === "cuddle" || nature(c) === "picky")
    if (favorite && !g.mute) void contactSound("purr")
    setReaction({ gesture: familiar ? (left ? "left" : "right") : "stroke" })
    setMood(
      favorite && familiar
        ? "Rừ rừ… Đúng bên má bé thích rồi!"
        : familiar
          ? "Bé dụi má vào tay bạn."
          : "Bé chớp mắt chào bạn.",
    )
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  const game = favouriteGame(c)
  const finish = (bitten = bite) => {
    clearTimeout(timer.current)
    showBelly(false)
    if (!bitten && !refused.current) {
      if (canExplore(c))
        update((s) => {
          learn(s.cat!, "stroke")
          if (side.current) rubCheek(s.cat!, side.current)
        })
      if (c.tasks.includes("play")) {
        if (canExplore(c) && c.habits?.at(-1) !== "close") update((s) => remember(s.cat!, "close"))
        meow()
        if (belly) setMood("Rừ rừ… Thích quá!")
      } else act("play")
    }
  }
  return (
    <>
      <div className="pet-time">
        <div className="pet-tools">
          <Money amount={g.coins} />
          {canExplore(c) && (
            <button
              className="soft"
              onClick={() => {
                if (!g.mute) ringBell()
                setBite(false)
                setReaction({ gesture: "bell" })
                setMood("Bé nghiêng tai về phía chuông.")
              }}
            >
              <Bell fill="#ffcc54" size={21} /> Rung chuông
            </button>
          )}
        </div>
        <p role="status" className={"pet-hint center" + (mood ? " accent" : "")}>
          {mood || "Vuốt đầu bé thử nhé. Giữ ở bụng 3 giây, bé sẽ cắn yêu đấy!"}
        </p>
        <button
          className="stroke"
          aria-label="Vuốt ve"
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return
            e.currentTarget.setPointerCapture(e.pointerId)
            refused.current = false
            setBite(false)
            side.current = 0
            setMood("♥")
            const bounds = e.currentTarget.getBoundingClientRect()
            if (canExplore(c) && (e.clientY - bounds.top) / bounds.height > 0.52) {
              setReaction(undefined)
              showBelly(true)
              timer.current = window.setTimeout(() => {
                setBite(true)
                meow("happy")
                setMood("Á! Bé cắn yêu rồi. Cho bé nghỉ nhé.")
              }, 3000)
            } else {
              stroke(e.clientX < bounds.left + bounds.width / 2)
              if (canExplore(c))
                timer.current = window.setTimeout(() => {
                  refused.current = true
                  setReaction({ gesture: "enough" })
                  meow("normal")
                  setMood("Bé đẩy tay bạn ra. Nghỉ một chút nhé!")
                }, 3400)
            }
          }}
          onPointerUp={(e) => {
            if (e.isPrimary && e.button === 0) finish()
          }}
          onPointerCancel={() => {
            clearTimeout(timer.current)
            showBelly(false)
            setReaction(undefined)
            setMood("")
          }}
          onClick={(e) => {
            if (e.detail === 0) {
              refused.current = false
              setBite(false)
              stroke(preferred === -1)
              finish(false)
            }
          }}
          onContextMenu={(e) => e.preventDefault()}
        >
          <CatImage
            animated
            own
            accessory={c.house?.look}
            coat={coatOf(c)}
            size={175}
            reaction={reaction}
            pose={
              bite
                ? "nibble"
                : belly
                  ? "belly"
                  : reaction
                    ? "content"
                    : catPose(g, !!mood || c.tasks.includes("play"))
            }
          />
        </button>
      </div>
      <Actions>
        {canExplore(c) && (
          <button
            className="gold"
            onClick={() => {
              if (c.match && !inProgress(c))
                update((s) => {
                  delete s.cat!.match
                })
              open("games")
            }}
          >
            <Dices />
            {inProgress(c) ? "Tiếp tục chơi" : "Trò chơi"}
          </button>
        )}
        {canExplore(c) && (
          <button className="soft" onClick={() => open("training")}>
            <PawPrint className="accent" size={20} /> Dạy bé
          </button>
        )}
        {canMeet(g) && (
          <button className="soft" onClick={() => open("friend")}>
            Chơi cùng Mực
          </button>
        )}
        {game && (
          <button
            className="soft"
            onClick={() => {
              if (!c.tasks.includes("play")) act("play", true)
              else meow("happy")
              if (c.missed < 3)
                setMood(
                  c.choices?.[5] === 0
                    ? "Bé đẩy bóng về cho bạn!"
                    : "Ú òa! Một bàn chân thò ra khỏi hộp.",
                )
            }}
          >
            {game}
          </button>
        )}
        {canExplore(c) && !inProgress(c) && c.items.wand + c.items.ball > 0 && (
          <button
            className="soft"
            onClick={() => {
              update((s) => offerGame(s.cat!, c.items.wand ? "wand" : "ball"))
              open("games")
            }}
          >
            {c.items.wand ? "Vẫy cần câu" : "Lăn bóng len"}
          </button>
        )}
        <button className="gold" disabled={c.tasks.includes("treat")} onClick={() => act("treat")}>
          <Fish />
          Dỗ bằng pate {c.items.pate ? "(" + c.items.pate + ")" : "• 25 xu"}
        </button>
      </Actions>
    </>
  )
}
export function useWakeCat() {
  const { update, close, meow, notify } = useGame()
  return () => {
    let woke = false
    update((s) => {
      woke = wakeCat(s)
    })
    if (!woke) return
    close()
    meow("happy")
    notify("Bé vươn vai rồi. Chơi tiếp nhé!")
  }
}

export function CarePanels() {
  const wake = useWakeCat()
  const [openingDecor, startOpening] = useTransition()
  const [openingDream, startDream] = useTransition()
  const { panel, g, update, open, close, notify, step, meow } = useGame()
  const c = g.cat!,
    price = healthPrice(g)
  const [days, setDays] = useState(1)
  const [feedback, say] = useState("")
  const act = (task: Task, gameWithToy = false) => {
    let msg = "",
      completedTask = false,
      finished = false
    update((s) => {
      msg = care(s, task, gameWithToy)
      completedTask =
        task === "food" || task === "water"
          ? !serving(c)[task] && serving(s.cat!)[task]
          : !c.tasks.includes(task) && s.cat!.tasks.includes(task)
      finished = complete(s.cat!) && !complete(c)
    })
    if (completedTask && (task === "food" || task === "play" || task === "treat")) meow()
    if (completedTask && !finished && c.missed >= 3 && task === "health") msg = ""
    if (completedTask && !finished && c.missed === 2 && task === "treat")
      msg = "Bé hết dỗi rồi, đang tìm chỗ gác cằm."
    // Leave the optional rest action in reach if soothing was the last task.
    if (finished && ((task !== "play" && c.missed < 2) || age(g) % 30 === 0)) {
      close()
      notify(msg)
      if (age(g) % 30 === 0) open("report")
    } else say(completedTask && panel === "food" ? "" : msg)
    return completedTask
  }
  const titles: Record<string, string> = {
    food: "Giờ ăn của bé",
    clean: "Dọn khay cát",
    brush: "Chải lông",
    play: "Chơi với bé",
    vet: "Sức khỏe",
    shop: "Cửa hàng",
    sleep: "Chúc ngủ ngon",
    sitter: "Nhờ người trông",
  }
  const budget = remainingCare(g)
  const needsMoney = g.coins < budget
  const installments = vetPayments(g)
  const done = c.tasks.includes("health")
  const canExamine = panel === "vet" && !done
  const rest = c.rest && (panel === "vet" || panel === "play")
  const bringMeal =
    panel === "vet" && c.recovering && (!c.tasks.includes("food") || !c.tasks.includes("water"))
  const asleep = c.asleep
  const dream = dreamFor(c, age(g))
  return (
    <Sheet title={titles[panel]}>
      {asleep && panel !== "sitter" ? (
        <>
          <div className="center">
            <CatImage animated coat={coatOf(c)} sleep size={167} />
            <p>
              {dream
                ? "Bé ôm quà của Mực ngủ say. Ghé vào giấc mơ của bé nhé!"
                : "Bé đang ngủ ngon. Bạn có thể gọi bé dậy để chơi tiếp hôm nay."}
            </p>
          </div>
          <Actions>
            <button className="gold" data-wake="" onClick={wake}>
              <Bell /> Gọi bé dậy
            </button>
            {dream && (
              <button
                className="soft"
                disabled={openingDream}
                onClick={() => startDream(() => open("dream"))}
              >
                {openingDream ? "Đang mở…" : dreamLabel(dream)}
              </button>
            )}
            {g.quick && (
              <button className="soft" onClick={() => step()}>
                Sang ngày mới
              </button>
            )}
          </Actions>
        </>
      ) : (
        <>
          {panel !== "sleep" && panel !== "play" && (
            <div className="center">
              <Money amount={g.coins} />
            </div>
          )}
          {panel === "food" && c.refill && (!c.refill.food || c.refill.flavor) ? (
            <Snack key={c.refill.round} act={act} />
          ) : (
            (panel === "food" || panel === "clean" || panel === "brush") && <CareTools act={act} />
          )}
          {panel === "play" && <Petting act={act} />}
          {panel === "vet" && (
            <>
              <Checkup key={String(done)} done={done} price={price} />
              {c.recovering && (
                <Line
                  title="Ngày đầu về nhà"
                  note={
                    bringMeal
                      ? "Bé khẽ gọi bên tô. Mang thức ăn và nước lại gần nhé."
                      : pendingFloor(c)
                        ? "Bé đang tránh chỗ ướt. Mình dọn sàn nhé."
                        : !c.tasks.includes("litter")
                          ? "Bé ăn xong rồi, mình dọn khay cho bé nhé."
                          : c.rest === "ready"
                            ? "Bé đi tìm chỗ êm để chợp mắt."
                            : "Bé đã chịu nằm nghỉ. Tiếng rừ rừ cũng rõ hơn rồi."
                  }
                >
                  {!bringMeal && (pendingFloor(c) || !c.tasks.includes("litter")) && (
                    <button
                      className="soft"
                      onClick={() => open(pendingFloor(c) ? "floor" : "clean")}
                    >
                      {pendingFloor(c) ? "Dọn sàn" : "Dọn khay"}
                    </button>
                  )}
                </Line>
              )}
              <Line
                title={"Viện phí còn lại • " + c.vetDue + " xu"}
                note={
                  budget && c.vetDue
                    ? "Để dành " +
                      budget +
                      " xu cho phần ăn và cát còn thiếu hôm nay. Bạn có thể trả dần."
                    : "Bạn vẫn có thể chăm bé và đi khám khi hết xu."
                }
              />
              {installments.length > 0 && (
                <Actions>
                  {installments.map((pay) => (
                    <button
                      key={pay}
                      className="soft"
                      onClick={() => {
                        update((s) => payVet(s, pay))
                        say("Đã trả " + pay + " xu.")
                      }}
                    >
                      Trả {pay} xu
                    </button>
                  ))}
                </Actions>
              )}
            </>
          )}
          {panel === "shop" && (
            <>
              {budget > 0 && (
                <small className="center">Hôm nay còn cần {budget} xu cho thức ăn và cát.</small>
              )}
              {products.map(([id, title, cost], i) => {
                const Icon = [Fish, CircleDot, Bone, Cat][i]
                const owned = id === "wand" || id === "post" ? c.items[id] > 0 : false
                return (
                  <Line
                    title={
                      <>
                        <Icon size={18} /> {title}
                      </>
                    }
                    note={"Đang có " + c.items[id]}
                    key={id}
                  >
                    <button
                      className="gold"
                      disabled={owned || g.coins < cost}
                      onClick={() => {
                        update((s) => {
                          s.coins -= cost
                          s.cat!.items[id]++
                          log(s, "Mua " + title.toLowerCase() + " • " + cost + " xu.")
                        })
                        say(
                          id === "post"
                            ? "Bé vừa thò đầu khỏi thùng carton. Chạm cây cào cạnh tủ để tập mài móng nhé!"
                            : "Đã mua " + title.toLowerCase() + ".",
                        )
                      }}
                    >
                      {owned ? "Đã có" : cost + " xu"}
                    </button>
                  </Line>
                )
              })}
              <Line title="Nhờ người trông" note="40 xu mỗi ngày, đã gồm ăn và cát">
                <button className="soft" onClick={() => open("sitter")}>
                  Chọn ngày
                </button>
              </Line>
            </>
          )}
          {panel === "sitter" &&
            (c.sitterUntil > g.day ? (
              <p>
                Đã có người chăm bé trong {c.sitterUntil - g.day} ngày tới. Bạn có thể yên tâm đi
                vắng.
              </p>
            ) : (
              <>
                <p>
                  Người trông sẽ chăm bé từ ngày mai. Mỗi ngày 40 xu đã gồm thức ăn và cát. Tối đa
                  14 ngày.
                </p>
                <label className="center">
                  {days} ngày · {days * 40} xu
                  <input
                    className="slider"
                    type="range"
                    min={1}
                    max={14}
                    value={days}
                    onChange={(e) => setDays(+e.target.value)}
                  />
                </label>
                <Actions>
                  <button
                    className="gold"
                    disabled={g.coins < days * 40}
                    onClick={() => {
                      update((s) => hire(s, days))
                      close()
                      notify("Đã nhờ người trông bé từ ngày mai.")
                    }}
                  >
                    Đặt lịch trông bé
                  </button>
                </Actions>
              </>
            ))}
          {panel === "sleep" && (
            <>
              <div className="center">
                <MoonStar size={36} />
                <p>
                  {complete(c)
                    ? "Hôm nay bạn đã chăm bé đủ rồi. Tắt đèn và nghỉ ngơi nhé!"
                    : "Bé cần ăn, nước mới, khay cát sạch, kiểm tra sức khỏe và một chút vui đùa trước khi ngủ."}
                </p>
              </div>
              {complete(c) ? (
                <Actions>
                  <button
                    className="gold"
                    onClick={() => {
                      update((s) => {
                        s.cat!.asleep = true
                        log(s, "Tắt đèn. Chúc bé ngủ ngon!")
                      })
                      close()
                    }}
                  >
                    Tắt đèn đi ngủ
                  </button>
                </Actions>
              ) : (
                <Actions>
                  <button className="soft" onClick={close}>
                    Chăm tiếp
                  </button>
                </Actions>
              )}
            </>
          )}
          {c.missed >= 3 && ["food", "play", "clean", "brush"].includes(panel) && (
            <button className="soft" onClick={() => open("vet")}>
              Đi khám
            </button>
          )}
          {feedback && (
            <p role="status" className="center accent">
              {feedback}
            </p>
          )}
          {(rest ||
            bringMeal ||
            canExamine ||
            needsMoney ||
            (panel === "shop" && canExplore(c))) && (
            <Actions>
              {rest && (
                <button
                  className={c.rest === "ready" ? "gold" : "soft"}
                  onClick={() => open("rest")}
                >
                  Góc nghỉ
                </button>
              )}
              {bringMeal && (
                <button className="soft" onClick={() => open("food")}>
                  Mang bữa tới
                </button>
              )}
              {canExamine && (
                <button className="gold" onClick={() => act("health")}>
                  <Hospital />
                  {price
                    ? "Khám • " + price + " xu"
                    : c.stamps < 14 && c.origin === 0
                      ? "Cho uống thuốc"
                      : "Kiểm tra tại nhà"}
                </button>
              )}
              {panel === "shop" && canExplore(c) && (
                <button
                  className="gold"
                  disabled={openingDecor}
                  onClick={() => startOpening(() => open("decor"))}
                >
                  <PawPrint /> {openingDecor ? "Đang mở…" : "Trang trí phòng"}
                </button>
              )}
              {needsMoney && (
                <button className="soft" onClick={() => open("work")}>
                  Làm thêm
                </button>
              )}
            </Actions>
          )}
        </>
      )}
    </Sheet>
  )
}
