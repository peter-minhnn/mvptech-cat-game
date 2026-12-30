import { coatOf } from "./coats"
import { dreamFor, dreamLabel } from "./dream"
import { ringBell } from "./audio"
import type { Gesture } from "./pixels"
import { useEffect, useRef, useState, useTransition, type PointerEvent } from "react"
import {
  Bath,
  Bell,
  Brush,
  Cat,
  CircleDot,
  Droplets,
  Dices,
  Bone,
  Soup,
  Stethoscope,
  Fish,
  Hospital,
  MoonStar,
  PawPrint,
} from "./icons"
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
  hire,
  level,
  log,
  payVet,
  remember,
  remainingCare,
  vetPayments,
  healthPrice,
  type Task,
} from "./game"

const products = [
  ["pate", "Pate thưởng", 25],
  ["ball", "Bóng len", 40],
  ["wand", "Cần câu", 80],
  ["post", "Cây cào", 200],
] as const

function Pantry({ act }: { act: (t: Task) => void }) {
  const { g } = useGame()
  const c = g.cat!
  const bowl = useRef<HTMLButtonElement>(null)
  const [move, setMove] = useState([0, 0])
  const origin = useRef([0, 0])
  const filled = c.tasks.includes("food")
  const meal = c.choices?.[8]
  const stop = (e: PointerEvent<HTMLButtonElement>) => {
    const r = bowl.current!.getBoundingClientRect()
    if (
      Math.hypot(...move) < 10 ||
      (e.clientX >= r.left - 12 &&
        e.clientX <= r.right + 12 &&
        e.clientY >= r.top - 12 &&
        e.clientY <= r.bottom + 12)
    )
      act("food")
    setMove([0, 0])
  }
  return (
    <>
      <p className="center">
        {meal === 0
          ? "Kéo túi hạt vào khay để bé tìm từng hạt."
          : meal === 1
            ? "Chạm túi hạt để chia bữa ăn ra hai đĩa."
            : "Kéo túi hạt vào tô hoặc chạm vào túi."}{" "}
        {c.sitterUntil >= g.day
          ? "Người trông đã chuẩn bị sẵn hạt và nước."
          : "Hạt và nước hôm nay hết 20 xu."}
      </p>
      <div className="tray">
        <button
          className="foodbag"
          aria-label="Cho ăn"
          disabled={filled}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId)
            origin.current = [e.clientX, e.clientY]
          }}
          onPointerMove={(e) => {
            if (e.currentTarget.hasPointerCapture(e.pointerId))
              setMove([e.clientX - origin.current[0], e.clientY - origin.current[1]])
          }}
          onPointerUp={stop}
          onPointerCancel={() => setMove([0, 0])}
          onClick={(e) => {
            if (e.detail === 0) act("food")
          }}
          style={{ transform: "translate(" + move[0] + "px," + move[1] + "px)" }}
        >
          <Fish size={38} />
          Hạt
        </button>
        <button ref={bowl} className="bowl" disabled={filled} onClick={() => act("food")}>
          <span>
            {Array.from({ length: meal === 1 ? 2 : 1 }, (_, i) => (
              <Soup key={i} size={meal === 1 ? 44 : 72} fill={filled ? "#ffbe64" : "#f4e8cb"} />
            ))}
          </span>
          {filled ? "Đã ăn no" : meal === 0 ? "Khay tìm hạt" : meal === 1 ? "Hai đĩa" : "Tô trống"}
        </button>
      </div>
      <Actions>
        <button className="gold" disabled={c.tasks.includes("water")} onClick={() => act("water")}>
          <Droplets />
          {c.tasks.includes("water") ? "Đã thay nước" : "Thay nước"}
        </button>
      </Actions>
    </>
  )
}
function Petting({ act }: { act: (t: Task, gameWithToy?: boolean) => void }) {
  const { g, meow, open, update } = useGame(),
    c = g.cat!
  const timer = useRef<number>(undefined)
  const [mood, setMood] = useState("")
  const [bite, setBite] = useState(false)
  const [belly, showBelly] = useState(false)
  const [reaction, setReaction] = useState<{ gesture: Gesture }>()
  const familiar = level(c) >= 2
  const stroke = (left = false) => {
    if (!canExplore(c)) return
    setReaction({ gesture: familiar ? (left ? "left" : "right") : "stroke" })
    setMood(familiar ? "Bé dụi má vào tay bạn." : "Bé chớp mắt chào bạn.")
  }
  useEffect(() => () => clearTimeout(timer.current), [])
  const game = favouriteGame(c)
  const finish = (bitten = bite) => {
    clearTimeout(timer.current)
    showBelly(false)
    if (!bitten) {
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
            setBite(false)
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
            } else stroke(e.clientX < bounds.left + bounds.width / 2)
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
              setBite(false)
              stroke()
              finish(false)
            }
          }}
          onContextMenu={(e) => e.preventDefault()}
        >
          <CatImage
            animated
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
function Clean({ act }: { act: (t: Task) => void }) {
  const { g, update } = useGame(),
    c = g.cat!
  const scooped = c.scooped ?? []
  const done = c.tasks.includes("litter")
  return (
    <>
      <p className="center">
        {done
          ? "Khay cát đã sạch."
          : c.sitterUntil >= g.day
            ? "Người trông đã chuẩn bị cát mới. Bạn có thể giúp xúc cát."
            : "Chạm vào từng cục cát để xúc. Cát mới hết 10 xu."}
      </p>
      <div className="sand">
        {done ? (
          <Sparkle />
        ) : (
          [0, 1, 2].map((i) => (
            <button
              key={i}
              aria-label={"Xúc cát " + (i + 1)}
              disabled={scooped.includes(i)}
              onClick={() => {
                if (scooped.length === 2) act("litter")
                else
                  update((s) => {
                    s.cat!.scooped = [...scooped, i]
                  })
              }}
            >
              <CircleDot size={34} fill="currentColor" />
            </button>
          ))
        )}
      </div>
      <Actions>
        <button className="soft" disabled={c.tasks.includes("brush")} onClick={() => act("brush")}>
          <Brush />
          Chải lông
        </button>
      </Actions>
    </>
  )
}
function Sparkle() {
  return (
    <>
      <Bath /> Sạch bong!
    </>
  )
}
export function CarePanels() {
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
      completedTask = !c.tasks.includes(task) && s.cat!.tasks.includes(task)
      finished = complete(s.cat!) && !complete(c)
    })
    if (completedTask && (task === "food" || task === "play" || task === "treat")) meow()
    if (finished && (task !== "play" || age(g) % 30 === 0)) {
      close()
      notify(msg)
      if (age(g) % 30 === 0) open("report")
    } else say(msg)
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
                : "Bé đang ngủ ngon. Hôm nay bạn đã làm đủ rồi. Hẹn gặp nhau ngày mai!"}
            </p>
          </div>
          {(dream || g.quick) && (
            <Actions>
              {dream && (
                <button
                  className="gold"
                  disabled={openingDream}
                  onClick={() => startDream(() => open("dream"))}
                >
                  {openingDream ? "Đang mở…" : dreamLabel(dream)}
                </button>
              )}
              {g.quick && (
                <button className={dream ? "soft" : "gold"} onClick={() => step()}>
                  Sang ngày mới
                </button>
              )}
            </Actions>
          )}
        </>
      ) : (
        <>
          {panel !== "sleep" && panel !== "play" && (
            <div className="center">
              <Money amount={g.coins} />
            </div>
          )}
          {panel === "food" && <Pantry act={act} />}
          {panel === "clean" && <Clean act={act} />}
          {panel === "brush" && (
            <>
              <p className="center">Vuốt dọc lưng bé hoặc chạm vào lược để chải lông.</p>
              <button
                className="stroke"
                aria-label="Vuốt lưng"
                disabled={c.tasks.includes("brush")}
                onPointerDown={(e) => e.currentTarget.setPointerCapture(e.pointerId)}
                onPointerUp={() => act("brush")}
                onClick={(e) => {
                  if (e.detail === 0) act("brush")
                }}
              >
                <CatImage
                  animated
                  coat={coatOf(c)}
                  pose={catPose(g, c.tasks.includes("brush"))}
                  size={177}
                />
              </button>
              <Actions>
                <button
                  className="gold"
                  onClick={() => act("brush")}
                  disabled={c.tasks.includes("brush")}
                >
                  <Brush />
                  {c.tasks.includes("brush") ? "Đã chải lông" : "Chải lông"}
                </button>
              </Actions>
            </>
          )}
          {panel === "play" && <Petting act={act} />}
          {panel === "vet" && (
            <>
              <div className="center">
                <Stethoscope size={55} color="#52856a" />
                <h3>
                  {done
                    ? "Bé đã được chăm sóc"
                    : c.missed >= 5
                      ? "Bé cần nhập viện"
                      : c.missed >= 3
                        ? "Bé bị ốm nhẹ"
                        : price
                          ? "Đến lịch khám định kỳ"
                          : "Kiểm tra mắt, tai và lông"}
                </h3>
                <p>
                  {done
                    ? "Lần khám định kỳ tiếp theo vào ngày " + c.checkup + "."
                    : price
                      ? "Cô bác sĩ khám trước, bạn có thể trả dần."
                      : "Dành chút thời gian xem bé có khỏe không nhé."}
                </p>
              </div>
              {!done && (
                <Actions>
                  <button className="gold" onClick={() => act("health")}>
                    <Hospital />
                    {price
                      ? "Khám • " + price + " xu"
                      : c.stamps < 14 && c.origin === 0
                        ? "Cho uống thuốc"
                        : "Kiểm tra tại nhà"}
                  </button>
                </Actions>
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
                Đã có người chăm bé trong {c.sitterUntil - g.day} ngày tới. Bạn có thể yên tâm đi vắng.
              </p>
            ) : (
              <>
                <p>
                  Người trông sẽ chăm bé từ ngày mai. Mỗi ngày 40 xu đã gồm thức ăn và cát. Tối đa 14
                  ngày.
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
          {(needsMoney || (panel === "shop" && canExplore(c))) && (
            <Actions>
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
