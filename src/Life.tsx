import { drawCat, ink, paper } from "./pixels"
import { drawRoom } from "./scenes"
import { useState } from "react"
import { Download, PawPrint, BookHeart, Heart, Gift, ChevronRight } from "./icons"
import { Sheet, useGame, Line, Actions, CatImage } from "./shared"
import { Signed } from "./Intro"
import { events } from "./events"
import {
  interview,
  age,
  catPose,
  level,
  levels,
  candidates,
  homeScore,
  rehome,
  rewards,
  treasures,
  log,
  type Cat,
  type Report,
} from "./game"

function Notes({ cat }: { cat: Cat }) {
  return (
    <div className="notes">
      {cat.log.map((entry, i) => (
        <p key={i}>
          <b>Ngày {entry.day}</b> {entry.text}
        </p>
      ))}
    </div>
  )
}
function Journal() {
  const { g, open } = useGame(),
    c = g.cat!
  const mark = ((c.stamps - 1) % 7) + 1
  return (
    <Sheet title={"Nhật ký của " + c.name}>
      <h3>Thẻ điểm danh • {c.stamps} ngày chăm tốt</h3>
      <div className="stamps">
        {rewards.map((item, i) => (
          <span className={mark > i ? "earned" : ""} key={i}>
            <PawPrint size={26} fill="currentColor" />
            <b>{i + 1}</b>
            <small>{item}</small>
          </span>
        ))}
      </div>
      <small>Lỡ một ngày, dấu chân cũ vẫn ở đây. Hết 7 dấu, bé sẽ tặng bạn một món quà.</small>
      <Line
        title={
          <>
            <Gift size={18} /> Quà bé tha về • {new Set(c.gifts).size}/4
          </>
        }
        note={
          c.gifts.length ? [...new Set(c.gifts)].join(", ") : "Gom đủ bộ để mở dây cờ trang trí phòng."
        }
      />
      {c.gifts.length >= treasures.length && <p className="accent">Đã treo dây cờ trong phòng!</p>}
      <Line title="Báo cáo 30 ngày" note={!c.reports.length ? "Có sau 30 ngày ở cùng nhau." : undefined}>
        <button className="soft" disabled={!c.reports.length} onClick={() => open("report")}>
          Xem thẻ
        </button>
      </Line>
      <Actions>
        <button className="soft" onClick={() => open("promise")}>
          Giấy hứa
        </button>
        <button className="soft" onClick={() => open("album")}>
          Album
        </button>
      </Actions>
      <Notes cat={c} />
    </Sheet>
  )
}
const checklist = [
  "Hỏi ý kiến cả nhà và chủ nhà.",
  "Dự trù tiền ăn, cát và quỹ khám bệnh.",
  "Chuẩn bị nhà an toàn và người trông khi đi vắng.",
  "Sẵn sàng chăm bé suốt hơn 15 năm.",
]
async function saveCard(cat: Cat, r: Report) {
  await document.fonts.load("48px VT323", "Mèo Ơi! Ngày bên")
  const canvas = document.createElement("canvas")
  canvas.width = 1140
  canvas.height = 1300
  const ctx = canvas.getContext("2d")!
  ctx.imageSmoothingEnabled = false
  ctx.fillStyle = "#e3a095"
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  const room = document.createElement("canvas")
  room.width = 285
  room.height = 270
  drawRoom(room.getContext("2d")!, 285)
  ctx.drawImage(room, 0, 55, 285, 145, 0, 0, 1140, 580)
  const pet = document.createElement("canvas")
  pet.width = 112
  pet.height = 112
  drawCat(pet.getContext("2d")!, cat.origin, "happy")
  ctx.drawImage(pet, 690, 60, 448, 448)
  function block(x: number, y: number, w: number, h: number) {
    ctx.fillStyle = ink
    ctx.fillRect(x, y, w, h + 10)
    ctx.fillStyle = paper
    ctx.fillRect(x + 6, y + 6, w - 12, h - 12)
  }
  block(48, 116, 630, 230)
  block(40, 535, 1060, 720)
  ctx.textAlign = "center"
  function print(text: string, y: number, size = 48, color = ink, x = 570, width = 990) {
    ctx.fillStyle = color
    ctx.font = size + "px VT323"
    ctx.fillText(text, x, y, width)
  }
  print("Mèo Ơi!", 219, 98, ink, 363, 560)
  print(r.days + " ngày bên " + cat.name, 295, 60, "#b34f45", 363, 560)
  print("Đã dọn cát " + r.litter + " lần", 627)
  print("Đã trả " + r.paid + " xu tiền thú y", 699)
  print("Quên cho ăn " + r.unfed + " ngày", 771)
  print("Bạn đã sẵn sàng cho một bé mèo thật chưa?", 883, 52, "#ae473d")
  checklist.forEach((line, i) => print(line, 972 + i * 69, 44))
  const link = document.createElement("a")
  link.download = "meo-oi-" + r.days + "-ngay.png"
  link.href = canvas.toDataURL()
  link.click()
}
function ReportCard() {
  const { g } = useGame(),
    c = g.cat!
  const [page, setPage] = useState(0)
  const r = c.reports[page]
  return (
    <Sheet title={r.days + " ngày bên " + c.name}>
      <div className="center">
        <CatImage origin={c.origin} size={94} />
      </div>
      <Line title="Số lần dọn cát">{r.litter} lần</Line>
      <Line title="Tiền thú y đã trả">{r.paid} xu</Line>
      <Line title="Quên cho ăn">{r.unfed} ngày</Line>
      <h3>Bạn đã sẵn sàng cho một bé mèo thật chưa?</h3>
      {checklist.map((line) => (
        <small key={line}>□ {line}</small>
      ))}
      <Actions>
        {c.reports.length > 1 && (
          <button className="soft" onClick={() => setPage((page + 1) % c.reports.length)}>
            Thẻ khác
          </button>
        )}
        <button className="gold" onClick={() => saveCard(c, r)}>
          <Download size={19} />
          Lưu thẻ
        </button>
      </Actions>
    </Sheet>
  )
}
function Album() {
  const { g, meow } = useGame()
  const [index, select] = useState(0)
  const [visit, show] = useState(false)
  const [offset, toWeek] = useState(0)
  const m = g.album[index]
  const weeks = m ? Math.floor((g.day - m.left) / 7) : 0
  return (
    <Sheet title="Album kỷ niệm">
      {!m ? (
        <p>Ảnh, giấy hứa và nhật ký của những bé từng sống cùng bạn sẽ ở đây.</p>
      ) : (
        <>
          <Actions>
            {g.album.map((x, i) => (
              <button
                key={i}
                className={i === index ? "gold" : "soft"}
                onClick={() => {
                  select(i)
                  show(false)
                  toWeek(0)
                }}
              >
                {x.cat.name}
              </button>
            ))}
          </Actions>
          <div className="center">
            <CatImage
              origin={m.cat.origin}
              size={155}
              sleep={
                m.reason === "farewell" || (!visit && m.reason === "home" && (weeks - offset) % 3 === 2)
              }
              pose={visit || (weeks - offset) % 3 === 1 ? "happy" : undefined}
            />
            <p>
              {m.reason === "home"
                ? m.owner +
                  (weeks
                    ? " đã gửi " + weeks + " ảnh về nhà. Bạn đang xem tuần " + (weeks - offset) + "."
                    : " sẽ gửi ảnh mỗi tuần.")
                : m.reason === "shelter"
                  ? "Bé đang ở trạm cứu hộ."
                  : "Cảm ơn những ngày bên nhau."}
            </p>
          </div>
          {m.reason === "home" && weeks > 1 && (
            <Actions>
              <button className="soft" disabled={offset >= weeks - 1} onClick={() => toWeek(offset + 1)}>
                Tuần trước
              </button>
              <button className="soft" disabled={!offset} onClick={() => toWeek(offset - 1)}>
                Tuần sau
              </button>
            </Actions>
          )}
          {m.reason === "shelter" && (
            <button
              className="soft"
              onClick={() => {
                show(true)
                meow("happy")
              }}
            >
              {visit ? "Bé nhận ra bạn rồi!" : "Ghé thăm bé"}
            </button>
          )}
          <Signed cat={m.cat} />
          <Notes cat={m.cat} />
        </>
      )}
    </Sheet>
  )
}
function Leaving() {
  const { g, panel, update, open, close } = useGame()
  const c = g.cat!
  const count = c.interviews.length
  if (panel === "leave")
    return (
      <Sheet title="Giấy hứa">
        <Signed cat={c} />
        <small>
          Hãy tìm một mái nhà tốt cho bé. Bạn sẽ chờ 7 ngày trước khi có thể đón một bé khác.
        </small>
        <Actions>
          <button className="soft" onClick={() => open("interview")}>
            Tìm chủ mới
          </button>
          <button className="soft" onClick={() => open("shelter")}>
            Gửi trạm cứu hộ
          </button>
          <button className="gold" onClick={close}>
            Ở lại cùng bé
          </button>
        </Actions>
      </Sheet>
    )
  if (panel === "shelter")
    return (
      <Sheet title="Gửi trạm cứu hộ">
        <p>
          600 xu là tiền lo cho bé đến khi tìm được nhà mới. Bạn có thể ghé thăm {c.name} ở trạm qua
          album. Sau 7 ngày bạn mới được đón bé khác.
        </p>
        <Actions>
          <button className="soft" onClick={close}>
            Ở lại
          </button>
          <button
            className="gold"
            disabled={g.coins < 600}
            onClick={() => {
              update((s) => rehome(s, -1))
              close()
            }}
          >
            Gửi bé • 600 xu
          </button>
        </Actions>
      </Sheet>
    )
  return (
    <Sheet title="Tìm chủ mới">
      <p>
        Mỗi ngày gặp một người. Sau 3 cuộc phỏng vấn, hãy chọn nhà có điểm từ {homeScore(c)} trở lên,
        bằng hoặc hơn nhà bạn.
      </p>
      {candidates.map(([name, desc, score], i) => (
        <Line
          title={i < count ? name + " • " + score + "/100" : name}
          note={i < count ? desc : "Chưa phỏng vấn"}
          key={i}
        >
          {count === 3 && (
            <button
              className="soft"
              disabled={score < homeScore(c)}
              onClick={() => {
                update((s) => rehome(s, i))
                close()
              }}
            >
              Chọn nhà
            </button>
          )}
        </Line>
      ))}
      {count < 3 && (
        <Actions>
          <button
            className="gold"
            disabled={c.interviews.at(-1) === g.day}
            onClick={() => update(interview)}
          >
            {c.interviews.at(-1) === g.day ? "Hẹn ngày mai" : "Phỏng vấn " + candidates[count][0]}
          </button>
        </Actions>
      )}
    </Sheet>
  )
}
function SettingsPanel() {
  const { g, update, open } = useGame()
  const flags = [
    ["kids", "Chế độ trẻ em", "Khi chia tay, bé sẽ về sống ở trạm cứu hộ."],
    ["motion", "Chuyển động", "Hiệu ứng mưa và chuyển động của bé."],
    [
      "quick",
      "Chơi thử nhiều ngày",
      "Cho phép sang ngày mới bằng tay. Ngày đã qua sẽ được lưu, kể cả khi tắt chế độ này.",
    ],
  ] as const
  return (
    <Sheet title="Cài đặt">
      {flags.map(([key, title, note]) => (
        <Line title={title} note={note} key={key}>
          <button
            role="switch"
            aria-label={title}
            aria-checked={g[key]}
            className="toggle"
            onClick={() =>
              update((s) => {
                s[key] = !s[key]
              })
            }
          >
            <span />
          </button>
        </Line>
      ))}
      {g.quick && (
        <button className="soft" onClick={() => open("tomorrow")}>
          Sang ngày mới
        </button>
      )}
      <Line title="Cách chơi" note="Tiến trình tự lưu trên trình duyệt này.">
        <button className="soft" onClick={() => open("help")}>
          <ChevronRight aria-label="Cách chơi" />
        </button>
      </Line>
      <Actions>
        <button className="soft" onClick={() => open("album")}>
          <BookHeart size={18} />
          Album kỷ niệm
        </button>
        {g.cat?.signed && !g.cat.deadline && (
          <button className="soft" onClick={() => open("sitter")}>
            Nhờ người trông
          </button>
        )}
      </Actions>
      {g.cat?.signed && !g.cat.deadline && (
        <button className="link" onClick={() => open("leave")}>
          Không nuôi nữa
        </button>
      )}
    </Sheet>
  )
}
function Story() {
  const { g, update, close, open, notify } = useGame()
  const story = events[age(g) % 30]
  if (!story) return null
  const handle = (answer: string) => {
    update((s) => {
      s.cat!.eventDone = s.day
      log(s, story[0] + " • " + answer + ".")
    })
    close()
    if (answer === "Nhờ người trông") open("sitter")
    else notify(answer + " • Đã ghi vào nhật ký")
  }
  return (
    <Sheet title={story[0]}>
      <div className="center">
        <CatImage animated size={136} origin={g.cat!.origin} pose={catPose(g)} />
      </div>
      <p>{story[1]}</p>
      <Actions>
        {story
          .slice(2)
          .filter(Boolean)
          .map((a) => (
            <button className="soft" key={a} onClick={() => handle(a)}>
              {a}
            </button>
          ))}
      </Actions>
    </Sheet>
  )
}
export function LifePanels() {
  const { g, panel, step, close } = useGame()
  if (panel === "settings") return <SettingsPanel />
  if (panel === "album") return <Album />
  if (panel === "help")
    return (
      <Sheet title="Mỗi ngày với bé">
        <p>
          Chạm vào Bụng, Sạch, Khỏe và Vui để chăm bé. Khi đủ bốn dấu tích, bé gắn bó với bạn thêm một
          ngày. Xu không mua được tình cảm.
        </p>
        <p>
          Ăn và cát tốn 30 xu mỗi ngày. Bạn được làm tối đa 3 ca. Có thể khám trước và trả dần cho bác
          sĩ.
        </p>
        <p>Ngày mới bắt đầu lúc nửa đêm trên thiết bị. Nếu bận, nhờ người trông trước tối đa 14 ngày.</p>
        <p>
          Vắng 2 ngày cần dỗ bằng pate, 3–4 ngày khám 100 xu, 5–6 ngày nhập viện 250 xu. Sau 7 ngày bé
          mất một mạng. Bệnh viện chờ 7 ngày từ khi bạn trở lại, trừ khi đã hết 9 mạng.
        </p>
      </Sheet>
    )
  if (panel === "tomorrow")
    return (
      <Sheet title="Sang ngày mới?">
        <p>Việc chưa làm hôm nay sẽ tính là bỏ lỡ. Thời gian đã qua không thể quay lại.</p>
        <Actions>
          <button className="soft" onClick={close}>
            Ở lại
          </button>
          <button className="gold" onClick={step}>
            Sang ngày mới
          </button>
        </Actions>
      </Sheet>
    )
  if (!g.cat) return null
  if (panel === "newday") return <NewDay />
  if (panel === "book") return <Journal />
  if (panel === "report") return <ReportCard />
  if (panel === "story") return <Story />
  if (panel === "promise")
    return (
      <Sheet title="Giấy hứa">
        <Signed cat={g.cat} />
        <Actions>
          <button className="gold" onClick={close}>
            <Heart /> Về với bé
          </button>
        </Actions>
      </Sheet>
    )
  if (["interview", "leave", "shelter"].includes(panel)) return <Leaving />
  return null
}

function NewDay() {
  const { g, update, meow, close, open } = useGame(),
    c = g.cat!
  const warnings = [
    "",
    "Bé meo ở cửa, tô trống và chậu cát đầy. Chăm như ngày thường nhé.",
    "Bé dỗi, quay lưng lại. Nhớ dỗ bé bằng pate.",
    "Bé ốm và bỏ ăn, cần khám 100 xu.",
    "Bé cần khám 100 xu. Nếu kéo dài thêm một ngày, bé sẽ phải nhập viện.",
    "Bé cần nhập viện, chi phí 250 xu.",
    "Bé cần nhập viện 250 xu. Nếu không chăm hôm nay, bé sẽ mất một mạng.",
  ]
  return (
    <Sheet title={"Ngày " + age(g) + " bên " + c.name} lock>
      <div className="center">
        <CatImage
          animated
          origin={c.origin}
          pose={catPose(g)}
          size={149}
        />
      </div>
      <p className="center">{warnings[c.missed] || levels[level(c)][2]}</p>
      {c.missed > 0 && (
        <small className="center">
          Đã bỏ lỡ {c.missed} ngày. Sau 7 ngày bé sẽ mất một mạng. Phòng khám luôn cho trả dần.
        </small>
      )}
      {c.sitterUntil >= g.day && <small className="center">Đã có người trông bé hôm nay.</small>}
      <Actions>
        <button
          className="gold"
          onClick={() => {
            update((s) => {
              s.cat!.greeted = s.day
            })
            meow()
            close()
            if (events[age(g) % 30]) open("story")
          }}
        >
          Mở cửa vào nhà
        </button>
      </Actions>
    </Sheet>
  )
}
