import { useState, useTransition } from "react"
import { coatOf } from "./coats"
import { canExplore, jobs } from "./game"
import { invite, preferences } from "./playdateGame"
import { Bath, Bike, BriefcaseBusiness, Camera, Cat, Coffee, Hospital, PawPrint } from "./icons"
import JobCharm from "./JobCharm"
import { orderNames, patrons, readLetter, showGift, stamps } from "./regulars"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import "./regulars.css"

const labels = ["Cà phê", "Trông mèo", "Spa", "Chụp ảnh", "Giao pate", "Cứu hộ"]
const symbols = [Coffee, Cat, Bath, Camera, Bike, Hospital]

function Envelope() {
  return (
    <svg aria-hidden viewBox="0 0 18 14" width="23" height="18" shapeRendering="crispEdges">
      <path fill="var(--ink)" d="M0 0h18v14H0z" />
      <path fill="#fff8e6" d="M1 1h16v12H1z" />
      <path fill="#ba7755" d="M1 2h2v1h2v1h2v1h4V4h2V3h2V2h2v2h-2v1h-2v1H5V5H3V4H1z" />
      <path fill="#d64e49" d="M6 5h2v1h2V5h2v4h-1v1h-1v1H8v-1H7V9H6z" />
    </svg>
  )
}

export default function RegularsPanel() {
  const { g, update, open, close } = useGame()
  const c = g.cat!
  const visits = c.regulars?.visits ?? []
  const earned = stamps(c)
  const unread = visits.filter((visit) => !visit.read)
  const invited = visits.filter((v) => v.photo && !v.trip?.day)
  const [opening, startOpening] = useTransition()
  const [selected, select] = useState(
    () => c.regulars?.invited ?? unread[0]?.job ?? c.regulars?.display ?? earned[0] ?? 0,
  )
  const visit = visits.find((entry) => entry.job === selected)
  const patron = patrons[selected]
  const displaying = c.regulars?.display === selected
  const available = !c.asleep && g.shifts < g.limit

  function start(panel: "playdate" | "outing") {
    update((s) => invite(s, selected))
    startOpening(() => open(panel))
  }

  function inspect(job: number) {
    select(job)
    if (unread.some((entry) => entry.job === job)) update((s) => readLetter(s, job))
  }

  return (
    <Sheet title="Khách quen của bé">
      <div className="regular-book">
        <div className="regular-count">
          <span>
            <PawPrint size={20} /> {earned.length}/{jobs.length} dấu
          </span>
          {unread.length ? (
            <span className="accent">
              <Envelope /> {unread.length} thư mới
            </span>
          ) : invited.length ? (
            <span className="accent">
              <Envelope /> {invited.length} lời mời
            </span>
          ) : (
            <small>{earned.length === jobs.length ? "Đủ bộ rồi!" : "Chạm để xem dấu"}</small>
          )}
        </div>
        <div className="regular-stamps" role="group" aria-label="Dấu theo công việc">
          {patrons.map(({ name, coat }, i) => {
            const Icon = symbols[i]
            const saved = visits.find((entry) => entry.job === i)
            return (
              <button
                key={i}
                data-job={i}
                data-earned={saved ? "" : undefined}
                aria-pressed={selected === i}
                aria-label={saved ? "Thư của " + name : jobs[i][0]}
                aria-description={
                  saved
                    ? !saved.read
                      ? "Thư mới"
                      : invited.includes(saved)
                        ? "Có lời mời"
                        : jobs[i][0]
                    : "Xem cách nhận dấu"
                }
                onClick={() => inspect(i)}
              >
                {saved ? <CatImage coat={coat} pose={saved.reunion ? "happy" : "normal"} /> : <Icon />}
                {saved ? name : labels[i]}
                {saved && (!saved.read || invited.includes(saved)) && <Envelope />}
              </button>
            )
          })}
        </div>
        <div className="regular-detail" aria-live="polite">
          {visit?.read ? (
            <>
              <article className="regular-letter" key={selected}>
                <header>
                  <h3>Thư của {patron.name}</h3>
                  <small>Ngày {visit.day}</small>
                </header>
                <p>{patron.letter}</p>
                <small>
                  {visit.reunion
                    ? "Ngày " + visit.reunion + " • " + patron.reunion
                    : "Món quen ở quán cà phê • " + orderNames[patron.order]}
                </small>
                {visit.reunion && !visit.photo && <p className="accent">{preferences[selected].hint}</p>}
                {visit.photo && !visit.trip?.day && (
                  <p className="accent">
                    {visit.trip
                      ? "Đang tìm cùng " + patron.name + " • " + visit.trip.step + "/3"
                      : patron.name + " mời bé sang nhà!"}
                  </p>
                )}
              </article>
              <div className="regular-gift">
                <JobCharm job={selected} />
                <span>
                  {patron.gift}
                  {displaying && <small>Đang trưng</small>}
                </span>
                <button
                  className="soft"
                  onClick={() => update((s) => showGift(s, displaying ? undefined : selected))}
                >
                  {displaying ? "Cất kỷ vật" : "Trưng trong phòng"}
                </button>
              </div>
            </>
          ) : (
            <div className="regular-hint">
              <CatImage coat={coatOf(c)} pose={visit ? "happy" : "normal"} animated />
              <div>
                <h3>{jobs[selected][0]}</h3>
                {visit ? (
                  <button className="soft" onClick={() => inspect(selected)}>
                    <Envelope /> Mở thư của {patron.name}
                  </button>
                ) : (
                  <p>Nhận lương ở đây để có dấu và thư của {patron.name}.</p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
      <Actions>
        {visit?.photo && canExplore(c) ? (
          <button className="soft" disabled={opening} onClick={() => start("playdate")}>
            Ảnh với {patron.name}
          </button>
        ) : (
          <button className="soft" onClick={close}>
            Về phòng
          </button>
        )}
        {visit?.read && visit.reunion && canExplore(c) ? (
          <button
            className="gold"
            disabled={opening}
            onClick={() => start(visit.photo ? "outing" : "playdate")}
          >
            {opening
              ? "Đang mở…"
              : visit.photo
                ? visit.trip && !visit.trip.day
                  ? "Tìm tiếp"
                  : "Ghé nhà " + patron.name
                : "Mời " + patron.name + " chơi"}
          </button>
        ) : available ? (
          <button className="gold" onClick={() => open("work")}>
            <BriefcaseBusiness size={20} /> Đi làm thêm
          </button>
        ) : (
          <small>{c.asleep ? "Để bé ngủ nhé!" : "Mai lại có ca mới."}</small>
        )}
      </Actions>
    </Sheet>
  )
}
