import { useRef, useState, type PointerEvent } from "react"
import {
  Bath,
  Brush,
  Cat,
  CircleDot,
  Droplets,
  Heart,
  Bone,
  Soup,
  Stethoscope,
  Check,
  Fish,
  Hospital,
  MoonStar,
} from "./icons"
import { Sheet, Actions, Line, Money, CatImage, useGame } from "./shared"
import { age, care, catPose, complete, hire, level, levels, log, payVet, healthPrice, type Task } from "./game"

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
        Kéo túi hạt vào tô hoặc chạm vào túi.{" "}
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
          <Soup size={72} fill={filled ? "#ffbe64" : "#f4e8cb"} />
          {filled ? "Đã ăn no" : "Tô trống"}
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
function Petting({ act }: { act: (t: Task) => void }) {
  const { g, meow } = useGame(),
    c = g.cat!
  const timer = useRef<number>(undefined)
  const [mood, setMood] = useState("")
  const [bite, setBite] = useState(false)
  const finish = () => {
    clearTimeout(timer.current)
    if (!bite) {
      if (c.tasks.includes("play")) {
        meow()
        setMood("Rừ rừ… Thích quá!")
      } else act("play")
    }
  }
  return (
    <>
      <p className="center">Vuốt đầu hoặc chạm nhẹ vào bé. Coi chừng bị cắn nếu vuốt bụng quá 3 giây!</p>
      <button
        className="stroke"
        aria-label="Vuốt ve"
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId)
          setBite(false)
          setMood("♥")
          const bounds = e.currentTarget.getBoundingClientRect()
          if ((e.clientY - bounds.top) / bounds.height > 0.52)
            timer.current = window.setTimeout(() => {
              setBite(true)
              setMood("Á! Bé cắn yêu rồi. Cho bé nghỉ nhé.")
            }, 3000)
        }}
        onPointerUp={finish}
        onPointerCancel={() => {
          clearTimeout(timer.current)
          setMood("")
        }}
        onClick={(e) => {
          if (e.detail === 0) finish()
        }}
        onContextMenu={(e) => e.preventDefault()}
      >
        <CatImage
          animated
          origin={c.origin}
          size={175}
          pose={bite ? "sad" : catPose(g, !!mood || c.tasks.includes("play"))}
        />
      </button>
      {mood && <b className="center accent">{mood}</b>}
      <Actions>
        {c.items.wand + c.items.ball > 0 && (
          <button
            className="soft"
            onClick={() => {
              act("play")
              setMood("Bé vồ trúng rồi!")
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
  const { g } = useGame(),
    c = g.cat!
  const [clumps, remove] = useState([0, 1, 2])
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
              disabled={!clumps.includes(i)}
              onClick={() => {
                if (clumps.length === 1) act("litter")
                else remove(clumps.filter((x) => x !== i))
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
  const { panel, g, update, open, close, notify, step, meow } = useGame()
  const c = g.cat!,
    price = healthPrice(g)
  const [days, setDays] = useState(1)
  const [feedback, say] = useState("")
  const act = (task: Task) => {
    let msg = "",
      completedTask = false,
      finished = false
    update((s) => {
      msg = care(s, task)
      completedTask = !c.tasks.includes(task) && s.cat!.tasks.includes(task)
      finished = complete(s.cat!) && !complete(c)
    })
    if (completedTask && (task === "food" || task === "play" || task === "treat")) meow()
    if (finished) {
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
    heart: "Gắn bó",
    sleep: "Chúc ngủ ngon",
    sitter: "Nhờ người trông",
  }
  const needsMoney = g.coins < 30 && !complete(c) && c.sitterUntil < g.day
  const done = c.tasks.includes("health")
  const asleep = c.asleep
  return (
    <Sheet title={titles[panel]}>
      {asleep && panel !== "heart" && panel !== "sitter" ? (
        <>
          <div className="center">
            <CatImage animated origin={c.origin} sleep size={167} />
            <p>Bé đang ngủ ngon. Hôm nay bạn đã làm đủ rồi. Hẹn gặp nhau ngày mai!</p>
          </div>
          {g.quick && (
            <Actions>
              <button className="gold" onClick={step}>
                Sang ngày mới
              </button>
            </Actions>
          )}
        </>
      ) : (
        <>
          {panel !== "heart" && panel !== "sleep" && (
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
                  origin={c.origin}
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
                note="Bạn vẫn có thể chăm bé và đi khám khi hết xu."
              />
              {c.vetDue > 0 && (
                <Actions>
                  {[Math.min(50, c.vetDue, g.coins), Math.min(c.vetDue, g.coins)]
                    .filter((v, i, a) => v && a.indexOf(v) === i)
                    .map((pay) => (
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
                            ? "Bé chui vào thùng carton đựng cây cào và nhất quyết không ra!"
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
          {panel === "heart" && (
            <>
              <div className="center">
                <Heart fill="#ef7769" size={38} />
                <h3>{levels[level(c)][1]}</h3>
                <p>{levels[level(c)][2]}</p>
                <small>
                  {c.bond} ngày gắn bó • Còn {c.lives}/9 mạng
                </small>
              </div>
              {levels.map(([at, label], i) => (
                <Line key={at} title={label} note={i === level(c) ? "Mức hiện tại" : undefined}>
                  {at} ngày {i <= level(c) && <Check />}
                </Line>
              ))}
              <small>
                Chăm đủ bốn chỉ số mỗi ngày để xây dựng lòng tin. Khi bỏ bê, bé sẽ yếu dần và có thể mất
                một mạng sau 7 ngày.
              </small>
            </>
          )}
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
          {needsMoney && panel !== "heart" && (
            <Actions>
              <button className="soft" onClick={() => open("work")}>
                Làm thêm
              </button>
            </Actions>
          )}
        </>
      )}
    </Sheet>
  )
}
