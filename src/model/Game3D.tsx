import { useLayoutEffect, useState, type ReactNode } from "react"
import { PropPainter, RoomPainter } from "../shared"
import Backdrop from "./Backdrop3D"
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
import "./model.css"
import MomentStage from "./MomentStage"
import * as sets from "./sets"
import { yarnRoute } from "./curiosity"

const painter = {
  ...roomPainter,
  Backdrop,
  ModelLayer,
  Contact,
  FloorYarn,
  yarnRoute,
  MomentStage,
  sets,
}

type Props = { children: ReactNode; onFailure: () => void }

export default function Game3D({ children, onFailure }: Props) {
  const [ready, setReady] = useState(false)
  useLayoutEffect(() => {
    // Wait for a usable renderer before mounting any game or save effects.
    if (!installPortraits(onFailure)) {
      onFailure()
      return
    }
    setReady(true)
    const hide = () => {
      if (document.hidden) releaseIdleImages()
    }
    document.addEventListener("visibilitychange", hide)
    return () => {
      document.removeEventListener("visibilitychange", hide)
      disposePortraits()
    }
  }, [onFailure])
  if (!ready) return null
  return (
    <div className="room-3d">
      <PropPainter.Provider value={propImage}>
        <RoomPainter.Provider value={painter}>{children}</RoomPainter.Provider>
      </PropPainter.Provider>
    </div>
  )
}
