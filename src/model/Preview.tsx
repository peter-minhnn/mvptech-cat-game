import { useLayoutEffect, useState, type ComponentType } from "react"
import { PropPainter, RoomPainter } from "../shared"
import { Home, Panels } from "../Home"
import ModelLayer from "./ModelLayer"
import Contact from "./Contact"
import FloorYarn from "./FloorYarn"
import {
  releaseIdleImages,
  disposePortraits,
  installPortraits,
  propImage,
  roomPainter,
} from "./portraits"
import { adopt, care, newGame } from "../game"
import { loadGame, saveGame, storageKey, type GameStore } from "../save"
import "./model.css"
import MomentStage from "./MomentStage"
import * as sets from "./sets"
import { yarnRoute } from "./curiosity"

// Fetch the room shell and its renderer alongside the opt-in preview. Nested
// lazy boundaries otherwise commit the opening, pixel room and model in turn.
const previewPainter = {
  ...roomPainter,
  Home,
  Panels,
  ModelLayer,
  Contact,
  FloorYarn,
  yarnRoute,
  MomentStage,
  sets,
}

// A per-tab copy, including a separate key for the fast-forward feature.
function previewStore() {
  const key = (name: string) => "3d:" + name
  const store: GameStore = {
    getItem: (name) => sessionStorage.getItem(key(name)),
    setItem: (name, value) => sessionStorage.setItem(key(name), value),
    removeItem: (name) => sessionStorage.removeItem(key(name)),
  }
  try {
    if (store.getItem(storageKey)) return store
    const saved = loadGame().g
    const game = saved.cat?.signed && !saved.quick ? saved : newGame()
    if (!game.cat) {
      adopt(game, 0, "Bắp")
      const c = game.cat!
      c.coat = "ginger"
      game.day = c.greeted = c.eventDone = 4
      c.bond = c.stamps = 4
      for (const task of ["food", "water", "litter", "health"] as const) care(game, task)
    }
    if (saveGame(game, [], store)) return store
  } catch {
    /* Session storage can be disabled. Never use the real save as a fallback. */
  }
}

export default function Preview({ App }: { App: ComponentType<{ store: GameStore }> }) {
  const [store] = useState(previewStore)
  // A restored dialog can mount in the first commit, before this parent's
  // layout effect. Install the painters before any canvas chooses its size.
  const [ready, setReady] = useState(false)
  useLayoutEffect(() => {
    installPortraits()
    setReady(true)
    const hide = () => {
      if (document.hidden) releaseIdleImages()
    }
    document.addEventListener("visibilitychange", hide)
    return () => {
      document.removeEventListener("visibilitychange", hide)
      disposePortraits()
    }
  }, [])
  if (!ready) return null
  return (
    <div className="preview-room">
      <meta name="robots" content="noindex" />
      <PropPainter.Provider value={propImage}>
        <RoomPainter.Provider value={previewPainter}>
          {store ? (
            <App store={store} />
          ) : (
            <p className="notice">Cần bật bộ nhớ phiên để thử 3D.</p>
          )}
        </RoomPainter.Provider>
      </PropPainter.Provider>
      <a
        href="./"
        className="exit-preview box"
        aria-label="Về bản chính"
        title="Bản 3D lưu riêng trong thẻ này. Về game chính"
      >
        2D
      </a>
    </div>
  )
}
