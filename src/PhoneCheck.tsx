import { useLayoutEffect, useRef, useState, type ComponentType, type ReactNode } from "react"
import { adopt, advance, care, leave, newGame, treasures } from "./game"
import {
  Bell,
  BookHeart,
  Camera,
  Check,
  ChevronRight,
  CloudMoonRain,
  MoonStar,
  PawPrint,
  Timer,
  Wand,
} from "./icons"
import { measurePhone, type Reading } from "./phoneMeter"
import { plantSeed, water } from "./gardenGame"
import { catFrame, drawCat } from "./pixels"
import { newMatch } from "./play"
import { saveGame, trialKey, type Panel } from "./save"
import "./phone.css"

const scenes = {
  journey: {
    title: "Hành trình của bé",
    icon: BookHeart,
    hint: "Chạm một mốc khóa để xem gợi ý, rồi trở về Hôm nay và tìm tiếp dấu chân Mực.",
  },
  butterfly: {
    title: "Khách ghé vườn · Bướm Mơ",
    icon: Camera,
    hint: "Mời bướm đậu trên đầu bé hoặc trên hoa. Chụp ảnh rồi về với bé.",
  },
  sparrow: {
    title: "Khách ghé vườn · Sẻ Nâu",
    icon: Camera,
    hint: "Chạm sẻ, chọn chỗ đậu rồi thử đổi chỗ. Chụp ảnh để lưu vào Album.",
  },
  garden: {
    title: "Vườn sao · Gieo hạt",
    icon: MoonStar,
    hint: "Chọn chậu, gieo hạt rồi hứng ba giọt sương. Về với bé để xem kết quả.",
  },
  bloom: {
    title: "Vườn sao · Hoa nở",
    icon: PawPrint,
    hint: "Hứng sương trên lá để hoa nở. Thử xoay máy và chạm vào bé.",
  },
  fishDream: {
    title: "Mơ cùng bé · Cá bông",
    icon: MoonStar,
    hint: "Chọn sao hoặc mây, thả cá lên trăng. Bấm Ngủ ngon rồi xem kết quả.",
  },
  pawDream: {
    title: "Mơ cùng bé · Gối trái tim",
    icon: PawPrint,
    hint: "Thắp hai dấu chân, chạm trái tim và xoay máy. Bấm Ngủ ngon rồi xem kết quả.",
  },
  trail: {
    title: "Theo dấu chân Mực",
    icon: PawPrint,
    hint: "Bấm Đánh hơi, tìm ba dấu xanh rồi mở quà. Thử xoay máy giữa lúc bé chạy.",
  },
  postcard: {
    title: "Bưu thiếp từ khu phố",
    icon: BookHeart,
    hint: "Lật bưu thiếp, chọn màu dấu chân rồi chạm lại vào tranh. Thử lưu bưu thiếp.",
  },
  neighbors: {
    title: "Bạn bên cửa sổ",
    icon: PawPrint,
    hint: "Gọi Mây, chọn vật trang trí rồi lật xem lần gặp trước. Đóng bảng để xem kết quả.",
  },
  decor: {
    title: "Góc riêng của bé",
    icon: MoonStar,
    hint: "Thử vài mẫu, đặt giỏ cá voi rồi đợi bé chui vào giỏ. Chạm “Kết quả” khi bé nằm xuống.",
  },
  training: {
    title: "Dạy bé đập tay",
    icon: PawPrint,
    hint: "Chạm vào tranh, mở “Bí mật ngày mưa” rồi đập tay với bé. Đóng bảng để xem kết quả.",
  },
  rain: {
    title: "Mưa và tiếng mèo",
    icon: CloudMoonRain,
    hint: "Chạm “Meo…”, đổi ứng dụng rồi quay lại. Lắng nghe tiếng mưa và tiếng mèo.",
  },
  bell: {
    title: "Tiếng chuông",
    icon: Bell,
    hint: "Rung chuông, đổi ứng dụng rồi thử lại. Đóng cửa sổ để xem kết quả.",
  },
  wand: {
    title: "Cần câu mèo",
    icon: Wand,
    hint: "Bắt đầu rồi chạm luân phiên hai bên 6 lần. Xoay ngang và chơi tiếp.",
  },
  album: {
    title: "Ảnh từ nhà mới",
    icon: Camera,
    hint: "Chạm “Ảnh mới nhất”, lật ảnh và đổi tuần. Đóng album để xem kết quả.",
  },
}
type Scene = keyof typeof scenes

// Use the real save path in a different storage area, even when switching to a trial.
function prepare(scene: Scene) {
  const g = newGame()
  const panels: Panel[] = []
  if (scene === "album") {
    adopt(g, 0, "Bắp")
    const old = g.cat!
    old.choices = { 1: 1, 6: 0, 9: 1, 13: 1, 52: 1 }
    old.gifts = [...treasures]
    old.habits = ["playful", "playful"]
    old.pairPhotos = { close: 25 }
    old.room = { photos: { butterfly: 5 }, frame: "close", explored: [] }
    g.day = 56
    leave(g, "home", "Cô Lan")
    advance(g, 59)
    panels.push("book")
  }
  if (scene !== "rain") {
    adopt(g, 0, "Cam")
    const c = g.cat!
    if (scene !== "album") g.day = 3
    if (scene === "neighbors") {
      g.day = 10
      c.neighbors = [{ day: 7, answer: 1 }]
      panels.push("neighbors")
    }
    const visiting = scene === "butterfly" || scene === "sparrow"
    const gardening = scene === "garden" || scene === "bloom" || visiting
    const dreaming = scene === "fishDream" || scene === "pawDream" || gardening
    if (scene === "postcard" || scene === "trail" || scene === "journey" || dreaming) {
      g.day = 17
      c.neighbors = ([1, 1, 0, 1, 1, 0, 1] as const).map((answer, i) => ({ day: 7 + i, answer }))
      if (scene === "trail") c.postcard = { read: 16, reply: { day: 17, ink: "blue" } }
      if (dreaming) {
        c.postcard = {
          read: 16,
          reply: { day: 17, ink: scene === "fishDream" || scene === "garden" ? "blue" : "red" },
          trail: { step: 3, opened: 17 },
        }
        panels.push(gardening ? "garden" : "dream")
      } else if (scene === "journey") {
        c.postcard = { read: 16, reply: { day: 17, ink: "blue" }, trail: { step: 1 } }
        panels.push("book", "journey")
      } else panels.push(scene)
    }
    c.arrival = 1
    c.coat = "calico"
    c.greeted = c.eventDone = g.day
    for (const task of ["food", "water", "litter", "health", "play"] as const) care(g, task)
    if (dreaming) {
      c.asleep = true
      if (gardening) {
        c.dream = { night: 17, first: scene === "sparrow" ? 1 : 0, step: 3 }
        advance(g, 1)
        if (scene === "bloom" || visiting) {
          const flower = scene === "sparrow" ? "paw" : "heart"
          plantSeed(g, flower, "sea")
          for (const drop of [1, 2, 4] as const) water(g, flower, "soil", drop)
          c.sitterFrom = c.sitterUntil = g.day
          advance(g, 1)
          if (visiting) for (const drop of [1, 2, 4] as const) water(g, flower, "bud", drop)
        }
        c.greeted = c.eventDone = g.day
      }
    }
    c.bond = c.stamps = g.day
    if (scene === "bell") panels.push("play")
    if (scene === "training") panels.push("play", "training")
    if (scene === "decor") panels.push("shop", "decor")
    if (scene === "wand") {
      c.match = newMatch("wand")
      panels.push("games")
    }
  }
  const store = sessionStorage
  store.removeItem(trialKey)
  if (!saveGame(g, panels, store)) throw Error("storage")
  return store
}

function Mascot() {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    drawCat(ref.current!.getContext("2d")!, "calico", "happy", catFrame("happy", 600))
  }, [])
  return <canvas aria-hidden ref={ref} width="112" height="112" />
}

function duration(ms: number | null) {
  return ms === null ? "Chưa đo" : ms.toLocaleString("vi-VN") + " ms"
}

function Results({ scene, reading: r, reset }: { scene: Scene; reading: Reading; reset: () => void }) {
  const [sound, confirm] = useState("")
  const [copy, setCopy] = useState<"done" | "manual">()
  const lines = [
    ["Số khoảng đã đo", r.total],
    ["Khoảng trên 50 ms", r.slow],
    ["Giữa hai khung hình (P95)", duration(r.p95)],
    ["Lần quay lại", r.returns],
  ]
  if (scene === "wand") lines.unshift(["Phản hồi · " + r.taps + " chạm", duration(r.wand)])
  if (scene === "album") lines.unshift(["Mở ảnh đầu tiên", duration(r.album)])
  const listen = scene === "rain" || scene === "bell"
  const report = [
    "Mèo Ơi! · " + scenes[scene].title + " · " + r.width + " × " + r.height,
    ...lines.map((row) => row.join(" • ")),
    ...(listen ? ["Loa • " + (sound || "Chưa xác nhận")] : []),
  ].join("\n")
  async function copyReport() {
    try {
      await navigator.clipboard.writeText(report)
      setCopy("done")
    } catch {
      setCopy("manual")
    }
  }
  return (
    <>
      <dl className="check-lines">
        {lines.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <small>95% khoảng cách giữa các khung hình không vượt quá P95. Chỉ tính lúc mở game.</small>
      {listen && (
        <div className="check-heard">
          <p>{r.returns ? "Khi quay lại, bạn nghe thế nào?" : "Bạn có nghe thấy âm thanh?"}</p>
          <div role="group" aria-label="Âm thanh trên máy">
            {["Nghe rõ", "Mất tiếng"].map((label) => (
              <button
                key={label}
                aria-pressed={label === sound}
                className={label === sound ? "gold" : "soft"}
                onClick={() => {
                  confirm(label)
                  setCopy(undefined)
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}
      {copy === "manual" && (
        <label>
          Chạm để chọn rồi sao chép kết quả
          <textarea readOnly value={report} rows={7} onFocus={(e) => e.currentTarget.select()} />
        </label>
      )}
      <div className="check-actions">
        <button className="soft" onClick={reset}>
          Đổi cảnh
        </button>
        <button className="gold" onClick={() => void copyReport()}>
          {copy === "done" ? (
            <>
              <Check size={18} />
              Đã chép
            </>
          ) : (
            "Sao chép"
          )}
        </button>
      </div>
    </>
  )
}

export default function PhoneCheck({
  App,
}: {
  App: ComponentType<{ store: Storage; children?: ReactNode }>
}) {
  const [run, setRun] = useState<{ scene: Scene; store: Storage }>()
  const [result, finish] = useState<Reading>()
  const [error, fail] = useState(false)
  const meter = useRef<ReturnType<typeof measurePhone>>(undefined)
  useLayoutEffect(() => {
    document.title = "Mèo Ơi! · Thử trên điện thoại"
  }, [])
  useLayoutEffect(() => {
    if (!run || result) return
    meter.current = measurePhone()
    return meter.current.dispose
  }, [run, result])
  function begin(scene: Scene) {
    try {
      setRun({ scene, store: prepare(scene) })
    } catch {
      fail(true)
    }
  }
  return (
    <>
      <meta name="robots" content="noindex" />
      {run && !result ? (
        <App store={run.store}>
          <button className="gold check-finish" onClick={() => finish(meter.current!.result())}>
            <Timer size={18} />
            Kết quả
          </button>
        </App>
      ) : (
        <main className="phone-check">
          <section className="box check-paper">
            <header>
              <Mascot />
              <div>
                <small>
                  <PawPrint size={19} /> Mèo Ơi!
                </small>
                <h1>{run ? scenes[run.scene].title : "Thử trên điện thoại"}</h1>
              </div>
            </header>
            {result && run ? (
              <Results
                scene={run.scene}
                reading={result}
                reset={() => {
                  setRun(undefined)
                  finish(undefined)
                }}
              />
            ) : (
              <>
                <p>
                  Chọn một cảnh rồi bấm <b>Kết quả</b> khi chơi xong. Các cảnh dùng bản lưu riêng.
                </p>
                <div className="check-list">
                  {(Object.keys(scenes) as Scene[]).map((key) => {
                    const { title, icon: Icon, hint } = scenes[key]
                    return (
                      <button key={key} onClick={() => begin(key)}>
                        <Icon size={28} />
                        <span>
                          {title}
                          <small>{hint}</small>
                        </span>
                        <ChevronRight size={19} />
                      </button>
                    )
                  })}
                </div>
                {error && (
                  <p role="alert">Máy đang chặn bộ nhớ của thẻ này. Hãy thử lại trong thẻ thường.</p>
                )}
                <a href="./">Về game</a>
              </>
            )}
          </section>
        </main>
      )}
    </>
  )
}
