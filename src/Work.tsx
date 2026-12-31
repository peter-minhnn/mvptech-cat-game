import { useEffect, useState, useTransition } from "react"
import { newCards, openStall, stallPay } from "./stall"
import { coatOf } from "./coats"
import { Pause, Timer, PawPrint, ChevronLeft, ChevronRight } from "./icons"
import { Actions, CatImage, Money, Sheet, useGame } from "./shared"
import { jobs, remainingCare } from "./game"
import {
  chooseShift,
  collectPay,
  goal,
  nextSeed,
  scoreShift,
  shiftMs,
  startShift,
  streak,
} from "./shift"
import { nextGuest, patrons, stamps } from "./regulars"
import { canExplore, personality } from "./room"
import { ringBell } from "./audio"
import { hints, WorkScene, type Hit } from "./WorkScene"
import { canSew, takeOrder, wage } from "./weave"
import "./work.css"

const farewell = {
  close: "Bé ôm lấy chân bạn. Về sớm nhé!",
  timid: "Bé ló đầu ra khỏi hộp, nhìn theo bạn.",
  playful: "Bé giấu chìa khóa dưới chân. Chơi thêm tí nữa đi!",
  foodie: "Bé chạy ra cửa. Nhớ mua pate nhé!",
}
function Shift() {
  const { g, update, close, notify } = useGame()
  const shift = g.shift!
  const { job, remaining, started, round, score, seed } = shift
  const [name, pay] = jobs[job]
  const [until, start] = useState(0)
  const [feedback, respond] = useState<Hit>()
  const earned = started && score >= goal
  const left = earned ? 0 : Math.ceil(remaining / 1000)
  const running = until > 0 && left > 0
  const paused = started && left > 0 && !running
  const { best } = streak(shift)
  const visits = g.cat?.regulars?.visits ?? []
  const first = g.cat && !visits.some((v) => v.job === job)
  const guest = shift.guest === undefined ? undefined : patrons[shift.guest]
  const reunion = guest && shift.served && !visits.find((v) => v.job === shift.guest)?.reunion

  function play() {
    if (!paused) update((s) => startShift(s.shift!))
    start(performance.now() + (paused ? remaining : shiftMs))
    respond(undefined)
  }
  function pause() {
    update((s) => {
      if (s.shift && s.shift.score < goal)
        s.shift.remaining = Math.max(0, Math.ceil(until - performance.now()))
    })
    start(0)
  }
  useEffect(() => {
    if (!running) return
    function tick() {
      update((s) => {
        if (s.shift && s.shift.score < goal)
          s.shift.remaining = Math.max(0, Math.ceil(until - performance.now()))
      })
    }
    function hide() {
      if (document.hidden) stop()
    }
    function stop() {
      tick()
      start(0)
    }
    const timer = setTimeout(tick, Math.max(0, Math.ceil(until - performance.now()) - (left - 1) * 1000))
    document.addEventListener("visibilitychange", hide)
    window.addEventListener("pagehide", stop)
    return () => {
      clearTimeout(timer)
      document.removeEventListener("visibilitychange", hide)
      window.removeEventListener("pagehide", stop)
    }
  }, [until, running, left, remaining, update])
  useEffect(() => {
    if (!running || (job !== 3 && job !== 4)) return
    const time = job === 3 ? (round % 2 === 0 ? 850 : 1450) : Math.max(1500, 2550 - score * 200)
    const timer = setTimeout(
      () =>
        update((s) => {
          const work = s.shift
          if (!work || work.round !== round || work.score >= goal) return
          if (job === 4) work.seed = nextSeed(work.seed)
          work.round++
        }),
      time,
    )
    return () => clearTimeout(timer)
  }, [job, running, round, update, score])
  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => respond(undefined), 1100)
    return () => clearTimeout(timer)
  }, [feedback])

  function hit(good: boolean, slot: number) {
    const time = until - performance.now()
    if (!running || time <= 0) return
    let applied = false
    update((s) => {
      if (!s.shift || s.shift.round !== round || s.shift.score >= goal) return
      scoreShift(s.shift, good, time, nextSeed(seed))
      applied = true
    })
    if (!applied) return
    respond({ good, slot, seed, round, visitor: !shift.served ? guest?.name : undefined })
    if (good && !g.mute && (score + 1 === goal || shift.streak === 2)) void ringBell()
  }
  function cash() {
    let paid = false
    update((s) => {
      paid = collectPay(s)
    })
    if (!paid) return
    close()
    const reward = "Nhận " + pay + " xu" + (job === 5 && g.cat ? " và bóng len của trạm!" : "!")
    notify(reunion || first ? reward + " Thư mới trong Nhật ký." : reward)
  }
  return (
    <Sheet title={name}>
      {running ? (
        <>
          <div className="shift-hud">
            <span className={left <= 5 ? "accent" : ""}>
              <Timer size={19} />
              {left} giây
            </span>
            {g.cat && canExplore(g.cat) ? (
              <span className="waiting-pet" role="img" aria-label={g.cat.name + " nằm chờ bạn bên cửa"}>
                <CatImage coat={coatOf(g.cat)} pose="lying" animated />
              </span>
            ) : (
              <span />
            )}
            <span>
              {score}/{goal} điểm
            </span>
            <button className="plain" aria-label="Tạm nghỉ" onClick={pause}>
              <Pause size={21} />
            </button>
          </div>
          <div className="work-time" aria-hidden>
            <i style={{ transform: "scaleX(" + remaining / shiftMs + ")" }} />
          </div>
        </>
      ) : (
        <div className="job-pay">
          <span>
            {paused
              ? "Tạm nghỉ • " + score + "/" + goal + " điểm"
              : started
                ? earned
                  ? "Hoàn thành ca làm!"
                  : "Chưa đủ điểm"
                : goal + " điểm · 30 giây"}
          </span>
          <Money amount={pay} />
        </div>
      )}
      <WorkScene
        key={running ? "active" : "preview"}
        shift={shift}
        job={job}
        running={running}
        hit={hit}
        feedback={feedback}
      />
      {!running && (
        <>
          <div className="shift-note">
            {earned && (first || reunion) ? (
              <div className="work-letter">
                <PawPrint size={22} />
                {first
                  ? "Dấu " + (visits.length + 1) + "/6 · " + patrons[job].name + " gửi thư"
                  : "Lời nhắn mới từ " + guest?.name}
              </div>
            ) : started && !paused ? (
              <div className="pay-stamps">
                {Array.from({ length: goal }, (_, i) => (
                  <PawPrint key={i} size={27} className={i < score ? "stamped" : ""} />
                ))}
              </div>
            ) : null}
            <p>
              {!started || paused
                ? guest && !shift.served
                  ? guest.name + " ghé quán! Kéo món quen lên đĩa hoặc chạm để phục vụ."
                  : hints[job]
                : earned
                  ? best === goal
                    ? "Năm lần liền không trượt! Tuyệt quá!"
                    : best > 0
                      ? "Chuỗi tốt nhất của bạn là " + best + " lần liên tiếp."
                      : "Ca làm xong rồi, về với bé thôi!"
                  : "Hết giờ rồi. Thử lại nhé, vẫn còn nguyên lượt làm."}
            </p>
            {(!started || paused) && (
              <small>
                {paused
                  ? "Còn " + left + " giây. Tiếp tục từ chỗ vừa dừng."
                  : "Đúng +1, sai −1. Thử lại không mất ca."}
              </small>
            )}
            {job === 5 && g.cat && (
              <small className="accent">Trạm tặng bé một cuộn len khi xong việc.</small>
            )}
          </div>
          <Actions>
            {earned ? (
              <button className="gold" onClick={cash}>
                Nhận {pay} xu
              </button>
            ) : (
              <>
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
                <button className="gold" onClick={play}>
                  {paused ? "Tiếp tục" : started ? "Thử lại" : "Bắt đầu"}
                </button>
              </>
            )}
          </Actions>
        </>
      )}
    </Sheet>
  )
}

export default function Work() {
  const { g, update, open } = useGame()
  const [preparing, prepare] = useTransition()
  const book = g.cat?.regulars
  const groups = book?.groups ?? []
  const [photo, select] = useState(() =>
    Math.max(
      0,
      groups.findIndex((p) => newCards(book!, p.guests).length > 0),
    ),
  )
  if (g.shift && !g.cat?.asleep) return <Shift />
  const maxed = g.shifts >= g.limit || g.cat?.asleep || !!g.stall
  const shortage = remainingCare(g) - g.coins
  const companion = g.cat && canExplore(g.cat) && !maxed ? personality(g.cat) : undefined
  const collected = g.cat ? stamps(g.cat) : []
  const guest = !maxed ? nextGuest(g) : undefined
  return (
    <Sheet title="Làm thêm">
      <div className="job-pay">
        <span>
          Còn {g.limit - g.shifts}/{g.limit} ca hôm nay
        </span>
        <Money amount={g.coins} />
      </div>
      {companion && (
        <div className="work-goodbye">
          <CatImage
            coat={coatOf(g.cat!)}
            animated
            size={62}
            pose={companion === "timid" ? "peeking" : companion === "foodie" ? "hungry" : "happy"}
          />
          <span>
            {guest === undefined
              ? farewell[companion]
              : patrons[guest].name + " đang đợi ở quán cà phê!"}
          </span>
        </div>
      )}
      {g.cat && canExplore(g.cat) && (
        <div className="career-links">
          <button
            className="link career-link"
            onClick={() => {
              update((s) => {
                ;(s.cat!.house ??= {}).page = "shop"
              })
              open("house")
            }}
          >
            Tiệm nhỏ ·{" "}
            {g.career?.opened
              ? "Xem đơn"
              : (g.career?.shifts ?? 0) >= 3
                ? "Mở tiệm"
                : (g.career?.shifts ?? 0) + "/3 ca"}
          </button>
          {canSew(g) && (
            <button
              className="link career-link"
              onClick={() => {
                update((state) => takeOrder(state))
                open("tailor")
              }}
            >
              Xưởng vá thảm · {g.cat?.house?.mend ? "Tiếp tục" : wage + " xu"}
            </button>
          )}
        </div>
      )}
      {maxed ? (
        <small className="center">
          {g.stall ? "Chăm bé khỏe rồi quay lại quầy bánh nhé!" : "Hẹn ngày mai nhé!"}
        </small>
      ) : (
        shortage > 0 && (
          <small className="accent">Còn thiếu {shortage} xu cho thức ăn và cát hôm nay.</small>
        )
      )}
      {g.cat && book && groups[photo] && (
        <div className="market-board">
          <button
            className="gold market-job"
            disabled={preparing || !!maxed || !canExplore(g.cat)}
            onClick={() => prepare(() => update((s) => openStall(s, photo)))}
          >
            <PawPrint size={21} /> {preparing ? "Đang nhóm bếp…" : "Quầy bánh chợ đêm"}{" "}
            <Money amount={stallPay} />
          </button>
          <div className="market-guests">
            {groups.length > 1 && (
              <button
                className="plain"
                aria-label="Cặp trước"
                disabled={preparing}
                onClick={() => select((photo + groups.length - 1) % groups.length)}
              >
                <ChevronLeft size={19} />
              </button>
            )}
            <span aria-live="polite">
              {groups[photo].guests.map((i) => patrons[i].name).join(" và ")}
              {newCards(book, groups[photo].guests).length > 0 && <b> · Có thẻ mới</b>}
            </span>
            {groups.length > 1 && (
              <button
                className="plain"
                aria-label="Cặp sau"
                disabled={preparing}
                onClick={() => select((photo + 1) % groups.length)}
              >
                <ChevronRight size={19} />
              </button>
            )}
          </div>
        </div>
      )}
      <div className="job-board">
        {jobs.map(([name, pay], job) => (
          <div key={job} className="line job-poster">
            <WorkScene job={job} previewGuest={job === 0 ? guest : undefined} />
            <h3 id={"job-" + job}>{name}</h3>
            <span className="gold" aria-hidden>
              {collected.includes(job) && <PawPrint className="job-stamp" size={18} />}
              <Money amount={pay} />
            </span>
            <button
              aria-label={pay + " xu"}
              aria-describedby={"job-" + job}
              disabled={preparing || maxed}
              onClick={() => update((s) => chooseShift(s, job))}
            />
          </div>
        ))}
      </div>
    </Sheet>
  )
}
