import { useLayoutEffect, useState } from "react"
import { measurePhone, type Reading } from "../phoneMeter"
import { Line, useGame } from "../shared"

// Settings unmounts while playing. Keep just one short recording in this tab.
let active: ReturnType<typeof measurePhone> | undefined
let timer: number | undefined
let history: Reading[] = []

function finish() {
  if (!active) return
  clearTimeout(timer)
  active.dispose()
  history = [active.result(), ...history.slice(0, 1)]
  active = undefined
}

const ms = (n: number) => n.toLocaleString("vi-VN", { maximumFractionDigits: 1 }) + " ms"

function result(r: Reading, label: string) {
  if (r.p95 === null) return label + " · Chưa đủ khung hình."
  const seconds = Math.round(r.elapsed / 1000)
  const duration =
    seconds < 1
      ? "dưới 1 giây"
      : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`
  const timings = [
    r.house !== null && "Vào nhà " + ms(r.house),
    r.roomSwitch !== null && "Đổi phòng " + ms(r.roomSwitch),
    r.photos !== null && "Album " + ms(r.photos),
    r.firstKnocks !== null && "Mật hiệu " + ms(r.firstKnocks),
    r.reopenKnocks !== null && "Mở lại mật hiệu " + ms(r.reopenKnocks),
  ].filter(Boolean)
  return (
    <>
      <b>
        {label} · {duration}
      </b>{" "}
      · P95 {ms(r.p95)}
      <br />
      {r.slow}/{r.total} khoảng trên 50 ms.
      {r.rounds.map((game) => (
        <span key={game.label}>
          <br />
          {game.label} · P95 {ms(game.p95)} · {game.slow}/{game.total} khoảng trên 50 ms
        </span>
      ))}
      {timings.length > 0 && (
        <>
          <br />
          {timings.join(" · ")}
        </>
      )}
    </>
  )
}

export default function SessionMeter() {
  const { close } = useGame()
  const [readings, setReadings] = useState(history)
  useLayoutEffect(() => {
    finish()
    setReadings(history)
  }, [])

  function start() {
    active = measurePhone("3d")
    timer = window.setTimeout(finish, 10 * 60_000)
    close()
  }

  const [latest, previous] = readings
  const note = latest ? (
    <>
      {result(latest, "Vừa đo")}
      {previous && (
        <>
          <br />
          {result(previous, "Lần trước")}
        </>
      )}
    </>
  ) : (
    "Bật chuyển động, chơi rồi mở lại Cài đặt. Nếu phòng tự giảm tải, xem riêng dòng “Mèo trong phòng (nhẹ)”. Tự dừng sau 10 phút."
  )
  return (
    <Line title="Độ mượt 3D" note={<span role="status">{note}</span>}>
      <button className="soft" onClick={start}>
        {latest ? "Đo lại" : "Đo độ mượt"}
      </button>
    </Line>
  )
}
