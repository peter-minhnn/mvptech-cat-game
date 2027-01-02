import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  useTransition,
  type ReactNode,
} from "react"
import { createRoot } from "react-dom/client"
import { Volume2, VolumeX, Settings } from "./icons"
import "@fontsource/vt323/400.css"
import {
  audioRunning,
  autoGreet,
  greetOnTap,
  meowSound,
  onAudioChange,
  playbackSession,
  resumeAudio,
  silenceMeow,
  setRain,
  startHomeMeows,
  roomVoice,
} from "./audio"
import "./style.css"
import "./home.css"
import { afterExercise, mealDue, today, sync, advance, age, convalescence, type Game } from "./game"
import { growth } from "./houseState"
import { loadGame, saveGame, switchTrial, type GameStore } from "./save"
import { AppContext, type Panel } from "./shared"
import { Opening } from "./Intro"

const voicePitch = (game: Game) =>
  game.cat?.signed ? [1.07, 1, 0.89][growth(age(game))] * (1 - 0.12 * convalescence(game.cat)) : 1
const Onboarding = lazy(() => import("./Onboarding"))

// Load the room only after adoption. The street uses the same 3D painter.
const Home = lazy(() => import("./Home").then((room) => ({ default: room.Home })))
const Panels = lazy(() => import("./Home").then((room) => ({ default: room.Panels })))
const PhoneCheck = lazy(() => import("./PhoneCheck"))

function App({ store, children }: { store?: GameStore; children?: ReactNode }) {
  const [initial] = useState(() => loadGame(store))
  const [g, setGame] = useState(initial.g)
  const current = useRef(g)
  const [failed, setFailed] = useState(initial.failed)
  const [history, setHistory] = useState<Panel[]>(initial.history)
  const [message, setMessage] = useState("")
  const timer = useRef<number>(undefined)
  const update = useCallback((fn: (s: Game) => void) => {
    const next = structuredClone(current.current)
    fn(next)
    current.current = next
    setGame(next)
  }, [])
  const notify = (text: string) => {
    setMessage(text)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(""), 3400)
  }
  const [preparing, prepare] = useTransition()
  const open = (p: Panel) => {
    const show = () => setHistory((h) => (h.at(-1) === p ? h : [...h, p]))
    // Keep the existing scene until the lazy sprites are ready to paint.
    if (
      [
        "work",
        "games",
        "theatre",
        "theatrePrint",
        "bellTrail",
        "knocks",
        "house",
        "tailor",
        "food",
        "vet",
        "clean",
        "brush",
        "floor",
        "rest",
        "explore",
        "photos",
        "curtain",
        "lunch",
        "boat",
        "regatta",
        "lantern",
      ].includes(p)
    )
      prepare(show)
    else show()
  }
  const close = () => setHistory([])
  // Go back from the visible sheet, even if another panel is still loading.
  const back = () => setHistory(history.slice(0, -1))
  const panel = history.at(-1) ?? "intro"
  const opening = !g.cat && g.next <= g.day
  const homeVoice = g.cat?.signed ? roomVoice(g) : null
  const needsAudio = opening || !!homeVoice
  const speaker = useRef<HTMLButtonElement>(null)
  const ready = useSyncExternalStore(onAudioChange, audioRunning)
  const soundOn = !g.mute && ready
  const waiting = !g.mute && !ready
  const meow = (voice = roomVoice(current.current)) => {
    if (!voice || current.current.mute || document.hidden) return
    const pitch = voicePitch(current.current)
    if (g.cat?.asleep && !current.current.cat?.asleep && greetOnTap(voice, pitch)) return
    void meowSound(voice, false, pitch)
  }
  const toggleSound = () => {
    // A browser waiting for a gesture is different from a saved mute preference.
    update((s) => {
      s.mute = soundOn
    })
    if (soundOn) {
      silenceMeow()
      void setRain(false)
      playbackSession(false)
      return
    }
    playbackSession(true)
    void resumeAudio()
    meow()
  }
  const toggleTrial = () => {
    if (initial.failed || (failed && !current.current.quick)) return false
    const next = switchTrial(current.current, today(), store)
    if (!next) return false
    current.current = next
    setGame(next)
    setMessage("")
    setHistory(["settings"])
    return true
  }
  const step = (days = 1) => {
    if (!current.current.quick) return
    update((s) => advance(s, days))
    close()
  }
  useLayoutEffect(() => {
    if (initial.failed) return
    const error = !saveGame(g, history, store)
    // Back can interrupt a lazy panel. Don't enqueue a redundant update on every history rebase.
    if (error !== failed) setFailed(error)
  }, [g, history, initial.failed, store])
  useEffect(() => {
    let firstTouch = true
    let away = document.hidden
    const start = (event?: Event) => {
      if (away || document.hidden || current.current.mute) return
      // The speaker handles its own click, including the very first tap.
      if (event?.target instanceof Node && speaker.current?.contains(event.target)) return
      // Wake has its own trusted click. Until then roomVoice returns null and
      // opening a cold output device inside pointerup blocks the first pose.
      if (
        current.current.cat?.asleep &&
        event?.target instanceof Element &&
        event.target.closest("[data-wake]")
      )
        return
      if (!event && !audioRunning()) {
        const voice = roomVoice(current.current)
        if (voice) void autoGreet(voice, false, voicePitch(current.current))
        return
      }
      if (!audioRunning() || firstTouch) {
        if (event || audioRunning()) playbackSession(true)
        if (event && greetOnTap(roomVoice(current.current), voicePitch(current.current))) {
          firstTouch = false
          return
        }
        void resumeAudio()
        if (event) {
          firstTouch = false
          meow()
        }
      }
      if (opening && audioRunning()) void setRain(true)
    }
    const checkDay = () => {
      if (document.hidden) return
      if (!current.current.quick && current.current.date < today()) {
        update((s) => sync(s))
        close()
      } else if (mealDue(current.current.cat)) update((s) => afterExercise(s.cat!))
    }
    const pause = () => {
      away = true
      firstTouch = true
      void setRain(false)
      silenceMeow()
      playbackSession(false)
    }
    const restore = () => {
      if (document.hidden || !away) return
      away = false
      checkDay()
      if (!needsAudio || current.current.mute) return
      // Some phones keep the context running. No statechange will replay the greeting.
      if (audioRunning()) {
        firstTouch = false
        playbackSession(true)
        meow()
      }
      start()
    }
    const visibility = () => (document.hidden ? pause() : restore())
    if (needsAudio) start()
    // Keep resume() in the trusted event, including Safari's touchend.
    document.addEventListener("touchend", start, { capture: true, passive: true })
    document.addEventListener("pointerup", start, true)
    document.addEventListener("click", start, true)
    document.addEventListener("keydown", start, true)
    document.addEventListener("visibilitychange", visibility)
    window.addEventListener("pageshow", restore)
    window.addEventListener("pagehide", pause)
    const ticker = window.setInterval(checkDay, 30000)
    return () => {
      document.removeEventListener("touchend", start, true)
      document.removeEventListener("pointerup", start, true)
      document.removeEventListener("click", start, true)
      document.removeEventListener("keydown", start, true)
      document.removeEventListener("visibilitychange", visibility)
      window.removeEventListener("pageshow", restore)
      window.removeEventListener("pagehide", pause)
      clearInterval(ticker)
      silenceMeow()
      void setRain(false)
      playbackSession(false)
    }
  }, [g.mute, opening, needsAudio])
  useEffect(() => {
    if (g.mute || g.cat?.asleep || g.cat?.deadline) silenceMeow()
    else if (soundOn && !document.hidden) {
      playbackSession(true)
      if (opening) void setRain(true)
      if (opening || g.cat?.signed) meow()
    }
  }, [soundOn, g.mute, opening, g.cat?.asleep, g.cat?.deadline])
  const signing = !!g.cat && !g.cat.signed && age(g) > 0
  const active = signing && panel === "intro" ? "sign" : panel
  const checkAction =
    (active === "explore" ||
      active === "house" ||
      active === "theatre" ||
      active === "theatrePrint" ||
      active === "tailor" ||
      active === "vet" ||
      active === "story" ||
      active === "food" ||
      active === "lunch" ||
      active === "boat" ||
      active === "regatta" ||
      active === "lantern" ||
      active === "curtain" ||
      active === "playdate" ||
      active === "outing" ||
      active === "fair" ||
      active === "recipes" ||
      active === "floor" ||
      active === "rest" ||
      (g.cat?.floor && (active === "clean" || active === "play")) ||
      (active === "work" && !!g.stall)) &&
    children
  const pitch = voicePitch(g)
  const idleVoice = soundOn && active === "intro" ? homeVoice : null
  useEffect(() => {
    if (idleVoice && idleVoice !== "wet") return startHomeMeows(idleVoice, pitch)
  }, [idleVoice, pitch])
  return (
    <AppContext.Provider
      value={{
        g,
        update,
        notify,
        open,
        close,
        back,
        meow,
        step,
        toggleTrial,
        panel: active,
        preparing,
        checkAction,
      }}
    >
      <div className={"game " + (g.motion ? "" : "still")}>
        {opening ? (
          <Opening />
        ) : (
          <Suspense
            fallback={
              <div className="notice" role="status">
                Đang mở cửa…
              </div>
            }
          >
            <Home />
          </Suspense>
        )}
        <header className="tools">
          <button
            ref={speaker}
            className="round"
            aria-label={
              waiting ? "Chạm để phát âm thanh" : soundOn ? "Tắt âm thanh" : "Bật âm thanh"
            }
            title={waiting ? "Chạm để phát âm thanh" : undefined}
            onClick={toggleSound}
          >
            {g.mute ? <VolumeX /> : <Volume2 />}
          </button>
          <button
            className={g.quick ? "round ready" : "round"}
            aria-label="Cài đặt"
            title={g.quick ? "Bản thử · Cài đặt" : "Cài đặt"}
            onClick={() => open("settings")}
          >
            {g.quick ? <span className="trial-tag">Thử</span> : <Settings />}
          </button>
          {!checkAction && children}
        </header>
        {["choose", "name", "sign", "coat"].includes(active) && (
          <Suspense
            fallback={
              <div className="notice" role="status">
                Đang đón bé…
              </div>
            }
          >
            <Onboarding key={g.cat?.arrival ?? "new"} />
          </Suspense>
        )}
        {/* Resolve both exports from the same room chunk before the first tap on the shop. */}
        {(!opening || !["intro", "choose", "name", "sign", "coat"].includes(active)) && (
          <Suspense fallback={null}>
            <Panels />
          </Suspense>
        )}
        {(message || preparing) && (
          <div className="notice" role="status">
            {message || "Đang chuẩn bị…"}
          </div>
        )}
        {failed && (
          <div role="alert" className="save-warning">
            Trình duyệt không thể lưu tiến trình. Hãy kiểm tra bộ nhớ trước khi thoát.
          </div>
        )}
      </div>
    </AppContext.Provider>
  )
}
const root = createRoot(document.getElementById("root")!)
const url = new URL(location.href)
const checking = url.searchParams.get("kiemtra") === "1"
if (url.searchParams.has("3d")) {
  // Old bookmarks go to the same game. Never copy a demo over a real save.
  url.searchParams.delete("3d")
  history.replaceState(history.state, "", url)
}

function unavailable(message: string) {
  root.render(
    <main className="graphics-error">
      <section className="box">
        <h1>Mèo Ơi!</h1>
        <p role="alert">{message}</p>
        <button className="gold" onClick={() => location.reload()}>Thử lại</button>
      </section>
    </main>,
  )
}

root.render(<div className="notice" role="status">Đang mở phòng 3D…</div>)
import("./model/Game3D").then(
  ({ default: Game3D }) => root.render(
    <Game3D onFailure={() => unavailable("Chưa mở được 3D. Hãy bật tăng tốc đồ họa hoặc dùng trình duyệt hỗ trợ WebGL 2.")}>
      {checking ? (
        <Suspense fallback={<div className="notice">Đang mở bàn thử…</div>}>
          <PhoneCheck App={App} />
        </Suspense>
      ) : <App />}
    </Game3D>,
  ),
  () => unavailable("Chưa tải được phòng 3D. Kiểm tra kết nối mạng rồi thử lại nhé."),
)
