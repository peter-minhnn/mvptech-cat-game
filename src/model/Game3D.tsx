import { useLayoutEffect, useState, type ReactNode } from "react"
import { PropPainter, StreetBackdrop } from "../shared"
import Backdrop from "./Backdrop3D"
import {
  releaseIdleImages,
  disposePortraits,
  installPortraits,
  propImage,
} from "./portraits"
import "./model.css"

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
        <StreetBackdrop.Provider value={Backdrop}>{children}</StreetBackdrop.Provider>
      </PropPainter.Provider>
    </div>
  )
}
