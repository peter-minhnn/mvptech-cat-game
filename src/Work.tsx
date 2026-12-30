import { coatOf, defaultCoat } from "./coats"
import { useEffect, useState } from "react"
import {
  Bike,
  Bubbles,
  Camera,
  Cat,
  ClipboardPlus,
  Coffee,
  CupSoda,
  Dessert,
  Droplet,
  Fish,
  Soup,
  Timer,
  Trash2,
  Waves,
} from "./icons"
import { Actions, CatImage, Line, Money, Sheet, useGame } from "./shared"
import { jobs, remainingCare } from "./game"
import { collectPay, goal, scoreShift, shiftMs } from "./shift"
import { canExplore, personality } from "./room"
const icons = [Coffee, Cat, Bubbles, Camera, Bike, ClipboardPlus]
const hints = [
  "Chọn đúng món khách gọi. Đừng chạm vào bé mèo nằm giữa lối!",
  "Đọc dáng tai và đuôi, rồi chọn điều bé cần.",
  "Chà lên những chùm bọt xà phòng trước khi bé nhảy khỏi chậu.",
  "Chờ bé mở mắt nhìn máy ảnh rồi bấm chụp.",
  "Chọn làn đường khô để xe giao pate không cán vũng nước.",
  "Xem mỗi chuồng cần gì rồi dọn dẹp hoặc cho ăn.",
]
const cues = [
  ["Tai hướng về trước, đuôi dựng cong nhẹ", "Chơi cùng bé"],
  ["Tai cụp, đuôi quất mạnh", "Để bé yên"],
  ["Đuôi thẳng đứng, cọ vào tô", "Cho ăn"],
]
const drinks = [
  ["Cà phê", Coffee],
  ["Bánh kem", Dessert],
  ["Trà sữa", CupSoda],
  ["Mèo ngủ", Cat],
] as const
const random = (max: number) => Math.floor(Math.random() * max)
function Shift() {
  const { g, update, notify, close } = useGame()
  const { job, remaining, round, seed, score, started } = g.shift!
  const [until, start] = useState(0)
  const earned = started && score >= goal
  const left = earned ? 0 : Math.ceil(remaining / 1000)
  const [feedback, respond] = useState("")
  const running = until > 0 && left > 0
  const paused = started && left > 0 && !running
  const Icon = icons[job]
  const play = () => {
    if (!paused)
      update((s) => {
        Object.assign(s.shift!, { started: true, remaining: shiftMs, round: 0, score: 0 })
      })
    start(performance.now() + (paused ? remaining : shiftMs))
    respond("")
  }
  useEffect(() => {
    if (!running) return
    const tick = () =>
      update((s) => {
        if (s.shift && s.shift.score < goal)
          s.shift.remaining = Math.max(0, Math.ceil(until - performance.now()))
      })
    const pause = () => {
      tick()
      start(0)
    }
    const hide = () => {
      if (document.hidden) pause()
    }
    const timer = setTimeout(tick, Math.max(0, Math.ceil(until - performance.now()) - (left - 1) * 1000))
    document.addEventListener("visibilitychange", hide)
    window.addEventListener("pagehide", pause)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("visibilitychange", hide)
      window.removeEventListener("pagehide", pause)
    }
  }, [until, running, left, remaining, update])
  useEffect(() => {
    if (!running || ![3, 4].includes(job)) return
    const id = setInterval(
      () =>
        update((s) => {
          if (s.shift) s.shift.round++
        }),
      job === 3 ? 1050 : 1800,
    )
    return () => clearInterval(id)
  }, [job, running, update])
  const hit = (good: boolean) => {
    const time = until - performance.now()
    if (!running || time <= 0) return
    update((s) => {
      if (s.shift) scoreShift(s.shift, good, time, (seed + 1 + random(11)) % 12)
    })
    respond(good ? "Đúng rồi! +1" : "Ôi, hụt rồi! −1")
  }
  const pose = seed % 3
  const asleep = round % 2 === 0
  const lane = round % 3
  return (
    <Sheet title={jobs[job][0]}>
      {!running ? (
        <>
          <div className="center">
            <Icon size={50} />
          </div>
          {paused ? (
            <>
              <h3 className="center">
                Tạm nghỉ • {score}/{goal} điểm • còn {left} giây
              </h3>
              <p>{hints[job]}</p>
            </>
          ) : !started ? (
            <>
              <p>{hints[job]}</p>
              <p>
                Bạn có 30 giây. Đủ {goal} điểm là nhận ngay {jobs[job][1]} xu. Mỗi lần sai mất 1 điểm.
                Bạn có thể thử lại nếu chưa đủ điểm.
              </p>
            </>
          ) : (
            <h3 className="center">
              {score >= goal ? "Hoàn thành ca làm!" : "Chưa đủ điểm"} • {score} điểm
            </h3>
          )}
          <Actions>
            {!earned && (
              <button
                className="soft"
                onClick={() =>
                  update((s) => {
                    delete s.shift
                  })
                }
              >
                Chọn việc khác
              </button>
            )}
            {earned ? (
              <button
                className="gold"
                onClick={() => {
                  let paid = false
                  update((s) => {
                    paid = collectPay(s)
                  })
                  if (!paid) return
                  close()
                  notify(
                    "Nhận " +
                      jobs[job][1] +
                      " xu" +
                      (job === 5 && g.cat ? " và bóng len của trạm!" : "!"),
                  )
                }}
              >
                Nhận {jobs[job][1]} xu
              </button>
            ) : (
              <button className="gold" onClick={play}>
                {paused ? "Tiếp tục" : started ? "Thử lại" : "Bắt đầu"}
              </button>
            )}
          </Actions>
        </>
      ) : (
        <>
          <div className="line shift-clock">
            <span>
              <Timer size={18} /> {left} giây
            </span>
            {g.cat && canExplore(g.cat) && (
              <span className="at-door" role="img" aria-label={g.cat.name + " nằm chờ bạn bên cửa"}>
                <CatImage coat={coatOf(g.cat)} pose="lying" animated />
              </span>
            )}
            <span>
              {score}/{goal} điểm
            </span>
          </div>
          <progress value={left} max={30} />
          <small className="center">{hints[job]}</small>
          <p className="center accent">{feedback || "Cố lên nhé!"}</p>
          {job === 0 && (
            <>
              <h3 className="center">Khách gọi {drinks[pose][0].toLowerCase()}</h3>
              <footer className="drinks">
                {[0, 1, 2, 3].map((i) => {
                  const id = (i + seed) % 4,
                    Drink = drinks[id][1]
                  return (
                    <button key={i} className="soft" onClick={() => hit(id === pose)}>
                      <Drink />
                      {drinks[id][0]}
                    </button>
                  )
                })}
              </footer>
            </>
          )}
          {job === 1 && (
            <>
              <div className="center">
                <CatImage coat={defaultCoat(pose)} size={95} />
                <h3>{cues[pose][0]}</h3>
              </div>
              <Actions>
                {cues.map((q, i) => (
                  <button key={i} className="soft" onClick={() => hit(i === pose)}>
                    {q[1]}
                  </button>
                ))}
              </Actions>
            </>
          )}
          {job === 2 && (
            <div
              className="spa"
              onPointerMove={(e) => {
                if (e.buttons !== 1) return
                const target = document.elementFromPoint(e.clientX, e.clientY)
                if (target?.closest(".bubble")) hit(true)
              }}
            >
              <CatImage coat="grey" size={155} />
              <button
                className="bubble"
                aria-label="Chà bọt"
                style={{ left: 10 + (seed % 4) * 20 + "%", top: 10 + Math.floor(seed / 4) * 27 + "%" }}
                onClick={() => hit(true)}
              >
                <Bubbles size={38} />
              </button>
            </div>
          )}
          {job === 3 && (
            <>
              <div className="center">
                <CatImage coat={defaultCoat(pose)} size={165} sleep={asleep} />
              </div>
              <Actions>
                <button className="gold" onClick={() => hit(!asleep)}>
                  <Camera />
                  Chụp ảnh
                </button>
              </Actions>
            </>
          )}
          {job === 4 && (
            <footer className="lanes">
              {[0, 1, 2].map((i) => (
                <button className="road" key={i} onClick={() => hit(lane === i)}>
                  {lane === i ? (
                    <>
                      <Fish />
                      Đường khô
                    </>
                  ) : (
                    <>
                      <Waves className="puddle" />
                      Vũng nước
                    </>
                  )}
                  <Bike />
                </button>
              ))}
            </footer>
          )}
          {job === 5 && (
            <>
              <div className="center">
                <CatImage coat={defaultCoat(pose)} size={110} />
                <h3>{["Khay cát bẩn", "Hết thức ăn", "Chén nước cạn"][pose]}</h3>
              </div>
              <Actions>
                <button className="soft" onClick={() => hit(pose === 0)}>
                  <Trash2 />
                  Dọn cát
                </button>
                <button className="soft" onClick={() => hit(pose === 1)}>
                  <Soup />
                  Cho ăn
                </button>
                <button className="soft" onClick={() => hit(pose === 2)}>
                  <Droplet />
                  Thêm nước
                </button>
              </Actions>
            </>
          )}
        </>
      )}
    </Sheet>
  )
}
export function Work() {
  const { g, update } = useGame()
  if (g.shift && !g.cat?.asleep) return <Shift />
  const select = (job: number) =>
    update((s) => {
      s.shift = { job, score: 0, round: 0, seed: random(12), started: false, remaining: 30000 }
    })
  const maxed = g.shifts >= g.limit || g.cat?.asleep
  const shortage = remainingCare(g) - g.coins
  const companion = g.cat && canExplore(g.cat) && !maxed ? personality(g.cat) : undefined
  const farewell = {
    close: "Bé ôm lấy chân bạn. Về sớm nhé!",
    timid: "Bé ló đầu ra khỏi hộp, nhìn theo bạn.",
    playful: "Bé giấu chìa khóa dưới chân. Chơi thêm tí nữa đi!",
    foodie: "Bé chạy ra cửa. Nhớ mua pate nhé!",
  }
  return (
    <Sheet title="Làm thêm">
      {companion && (
        <div className="farewell">
          <CatImage
            coat={coatOf(g.cat!)}
            animated
            size={74}
            pose={companion === "timid" ? "peeking" : companion === "foodie" ? "hungry" : "happy"}
          />
          <span>{farewell[companion]}</span>
        </div>
      )}
      <Line
        title={"Còn " + (g.limit - g.shifts) + "/" + g.limit + " ca hôm nay"}
        note={maxed ? "Hẹn ngày mai nhé!" : "Đủ " + goal + " điểm là nhận xu. Tối đa 30 giây."}
      >
        <Money amount={g.coins} />
      </Line>
      {shortage > 0 && (
        <small className="accent">Còn thiếu {shortage} xu cho thức ăn và cát hôm nay.</small>
      )}
      {jobs.map(([name, pay], i) => {
        const Icon = icons[i]
        return (
          <Line
            key={i}
            title={
              <>
                <Icon size={19} /> {name}
              </>
            }
            note={i === 5 && g.cat ? "Tặng bóng len để chơi cùng bé" : undefined}
          >
            <button className="gold" onClick={() => select(i)} disabled={maxed}>
              {pay} xu
            </button>
          </Line>
        )
      })}
    </Sheet>
  )
}
