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
import { jobs, finishShift } from "./game"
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
function Shift({ job, stop }: { job: number; stop: () => void }) {
  const { g, update, notify, close } = useGame()
  const [until, start] = useState(0)
  const [left, time] = useState(30)
  const [score, points] = useState(0)
  const [round, next] = useState(0)
  const [seed, change] = useState(() => random(12))
  const [feedback, respond] = useState("")
  const running = until > 0 && left > 0
  const goal = 5
  const Icon = icons[job]
  const play = () => {
    start(Date.now() + 30000)
    time(30)
    points(0)
    respond("")
  }
  useEffect(() => {
    if (!running) return
    const timer = setInterval(() => time(Math.max(0, Math.ceil((until - Date.now()) / 1000))), 150)
    return () => clearInterval(timer)
  }, [until, running])
  useEffect(() => {
    if (!running || ![3, 4].includes(job)) return
    const id = setInterval(() => next((r) => r + 1), job === 3 ? 1050 : 1800)
    return () => clearInterval(id)
  }, [job, running])
  const hit = (good: boolean) => {
    if (!running || Date.now() > until) return
    points((p) => (good ? p + 1 : Math.max(0, p - 1)))
    respond(good ? "Đúng rồi! +1" : "Ôi, hụt rồi! −1")
    next(round + 1)
    change((seed + 1 + random(11)) % 12)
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
          {until === 0 ? (
            <>
              <p>{hints[job]}</p>
              <p>
                Đạt ít nhất {goal} điểm trong 30 giây để nhận {jobs[job][1]} xu. Mỗi lần sai mất 1 điểm.
                Bạn có thể thử lại nếu chưa đủ điểm.
              </p>
            </>
          ) : (
            <h3 className="center">
              {score >= goal ? "Hoàn thành ca làm!" : "Chưa đủ điểm"} • {score} điểm
            </h3>
          )}
          <Actions>
            <button className="soft" onClick={stop}>
              Chọn việc khác
            </button>
            {score >= goal ? (
              <button
                className="gold"
                onClick={() => {
                  update((s) => finishShift(s, job))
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
                {until ? "Thử lại" : "Bắt đầu"}
              </button>
            )}
          </Actions>
        </>
      ) : (
        <>
          <Line
            title={
              <>
                <Timer size={18} /> {left} giây
              </>
            }
          >
            {score}/{goal} điểm
          </Line>
          <progress value={left} max={30} />
          <small className="center">{hints[job]}</small>
          {job === 0 && (
            <>
              <h3 className="center">Khách gọi {drinks[pose][0].toLowerCase()}</h3>
              <div className="drinks">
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
              </div>
            </>
          )}
          {job === 1 && (
            <>
              <div className="center">
                <CatImage origin={pose} size={95} />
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
              <CatImage origin={1} size={155} />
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
                <CatImage origin={pose} size={165} sleep={asleep} />
              </div>
              <button className="gold" onClick={() => hit(!asleep)}>
                <Camera />
                Chụp ảnh
              </button>
            </>
          )}
          {job === 4 && (
            <div className="lanes">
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
            </div>
          )}
          {job === 5 && (
            <>
              <div className="center">
                <CatImage origin={pose} size={110} />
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
          <p className="center accent">{feedback || "Cố lên nhé!"}</p>
        </>
      )}
    </Sheet>
  )
}
export function Work() {
  const { g } = useGame()
  const [job, select] = useState(-1)
  if (job >= 0) return <Shift job={job} stop={() => select(-1)} />
  const maxed = g.shifts >= g.limit || g.cat?.asleep
  return (
    <Sheet title="Làm thêm">
      <Line
        title={"Còn " + (g.limit - g.shifts) + "/" + g.limit + " ca hôm nay"}
        note={maxed ? "Bạn đã làm đủ ca. Hẹn ngày mai!" : "Mỗi ca kéo dài 30 giây."}
      >
        <Money amount={g.coins} />
      </Line>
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
