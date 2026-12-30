import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import { createRoot } from "react-dom/client"
import { Volume2, VolumeX, Settings } from "./icons"
import "@fontsource/vt323/400.css"
import {
  audioRunning,
  meowSound,
  onAudioChange,
  resumeAudio,
  silenceMeow,
  setRain,
  startHomeMeows,
  voiceFor,
} from "./audio"
import "./style.css"
import "./home.css"
import { newGame, today, sync, advance, age, type Game } from "./game"
import { AppContext, type Panel } from "./shared"
import { Onboarding, Opening } from "./Intro"
import { Home, Panels } from "./Home"
import { Work } from "./Work"

const storageKey = "meo-oi-v1"
let readFailed = false
function initialGame() {
  try {
    const data = localStorage.getItem(storageKey)
    if (data) {
      const game = JSON.parse(data) as Game
      if (!Array.isArray(game.album) || !Number.isInteger(game.day)) throw Error()
      sync(game)
      return game
    }
  } catch {
    readFailed = true
  }
  return newGame()
}

function App() {
  const [g, setGame] = useState(initialGame)
  const current = useRef(g)
  const [failed, setFailed] = useState(readFailed)
  const [history, setHistory] = useState<Panel[]>([])
  const [message, setMessage] = useState("")
  const timer = useRef<number>(undefined)
  const update = (fn: (s: Game) => void) => {
    const next = structuredClone(current.current)
    fn(next)
    current.current = next
    setGame(next)
  }
  const notify = (text: string) => {
    setMessage(text)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setMessage(""), 3400)
  }
  const open = (p: Panel) => setHistory((h) => [...h, p])
  const close = () => setHistory([])
  const back = () => setHistory((h) => h.slice(0, -1))
  const panel = history.at(-1) ?? "intro"
  const opening = !g.cat && g.next <= g.day
  const homeVoice = g.cat?.signed ? voiceFor(g.cat) : null
  const needsAudio = opening || !!homeVoice
  const speaker = useRef<HTMLButtonElement>(null)
  const ready = useSyncExternalStore(onAudioChange, audioRunning)
  const soundOn = !g.mute && ready
  const meow = (voice = voiceFor(current.current.cat)) => {
    if (voice && !current.current.mute && !document.hidden) void meowSound(voice)
  }
  const toggleSound = () => {
    // A browser waiting for a gesture is different from a saved mute preference.
    update((s) => {
      s.mute = soundOn
    })
    if (soundOn) return
    void resumeAudio()
    if (!opening) meow()
  }
  const step = () => {
    if (!current.current.quick) return
    update((s) => advance(s, 1))
    close()
  }
  useEffect(() => {
    if (readFailed) return
    try {
      localStorage.setItem(storageKey, JSON.stringify(g))
      setFailed(false)
    } catch {
      setFailed(true)
    }
  }, [g])
  useEffect(() => {
    const start = (event?: Event) => {
      if (document.hidden || current.current.mute) return
      // The speaker handles its own click, including the very first tap.
      if (event?.target instanceof Node && speaker.current?.contains(event.target)) return
      if (!audioRunning()) void resumeAudio()
      else if (opening) void setRain(true)
    }
    const checkDay = () => {
      if (!document.hidden && current.current.date < today()) {
        update((s) => sync(s))
        close()
      }
    }
    const visibility = () => {
      if (document.hidden) {
        void setRain(false)
        silenceMeow()
        return
      }
      checkDay()
      if (needsAudio) start()
    }
    if (needsAudio) start()
    // Touch input grants activation on release, after pointerdown.
    document.addEventListener("pointerup", start, true)
    document.addEventListener("click", start, true)
    document.addEventListener("keydown", start, true)
    document.addEventListener("visibilitychange", visibility)
    const ticker = window.setInterval(checkDay, 30000)
    return () => {
      document.removeEventListener("pointerup", start, true)
      document.removeEventListener("click", start, true)
      document.removeEventListener("keydown", start, true)
      document.removeEventListener("visibilitychange", visibility)
      clearInterval(ticker)
      void setRain(false)
    }
  }, [g.mute, opening, needsAudio])
  useEffect(() => {
    if (!soundOn || g.cat?.asleep || g.cat?.deadline) silenceMeow()
    else if (opening && !document.hidden) {
      void setRain(true)
      meow()
    }
  }, [soundOn, opening, g.cat?.asleep, g.cat?.deadline])
  const signing = !!g.cat && !g.cat.signed && age(g) > 0
  const active = signing && panel === "intro" ? "sign" : panel
  const idleVoice = soundOn && active === "intro" ? homeVoice : null
  useEffect(() => {
    if (idleVoice && idleVoice !== "wet") return startHomeMeows(idleVoice)
  }, [idleVoice])
  return (
    <AppContext.Provider value={{ g, update, notify, open, close, back, meow, step, panel: active }}>
      <div className={"game " + (g.motion ? "" : "still")}>
        {opening ? <Opening /> : <Home />}
        <header className="tools">
          <button
            ref={speaker}
            className="round"
            aria-label={soundOn ? "Tắt âm thanh" : "Bật âm thanh"}
            onClick={toggleSound}
          >
            {soundOn ? <Volume2 /> : <VolumeX />}
          </button>
          <button className="round" aria-label="Cài đặt" onClick={() => open("settings")}>
            <Settings />
          </button>
        </header>
        <Onboarding key={g.cat?.arrival ?? "new"} />
        {active === "work" ? <Work /> : <Panels />}
        {message && (
          <div className="notice" role="status">
            {message}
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
createRoot(document.getElementById("root")!).render(<App />)
