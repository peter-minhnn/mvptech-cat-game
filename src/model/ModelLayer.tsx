import { useEffect, useRef, useState } from "react"
import type { Coat } from "../coats"
import { seasonForDay, type Look } from "../houseState"
import { age, canExplore } from "../game"
import { useGame } from "../shared"
import { releaseIdleImages, releasePanels, warmRoom } from "./portraits"
import { mountRoom, type ModelState } from "./view"

type Props = { coat: Coat; look?: Look; state: ModelState; ready: (ok: boolean) => void }

export default function ModelLayer({ coat, look, state, ready }: Props) {
  const layer = useRef<HTMLDivElement>(null)
  const current = useRef<ReturnType<typeof mountRoom> | undefined>(undefined)
  const latest = useRef(state)
  const [failed, setFailed] = useState(false)
  const { g } = useGame()
  const house = g.cat?.house
  const season = seasonForDay(age(g))
  const wall = house?.furnishing?.wall
  const post = !!house?.furnishing?.pieces.rope
  const home = state.active && !state.stage
  const explore = !!g.cat && canExplore(g.cat)
  useEffect(() => {
    if (!home) return
    // Leave time for a quick reopen, or a transition through the home screen.
    const timer = window.setTimeout(releasePanels, 1000)
    const photos = window.setTimeout(releaseIdleImages, 30_000)
    return () => {
      clearTimeout(timer)
      clearTimeout(photos)
    }
  }, [home])
  useEffect(() => {
    if (failed || !home || !explore || (house?.page && house.page !== "rooms")) return
    const view = house?.room ?? "hall"
    const cancelEntrance = warmRoom(view, season, wall, post)
    const cancelNeighbor = warmRoom(view, season, wall, post, "neighbor")
    return () => {
      cancelEntrance?.()
      cancelNeighbor?.()
    }
  }, [failed, home, explore, house?.page, house?.room, season, wall, post])
  useEffect(() => {
    latest.current = state
    current.current?.update(state)
  }, [state])
  useEffect(() => {
    if (failed) return
    let alive = true
    const fallback = () => {
      if (alive) {
        setFailed(true)
        ready(false)
      }
    }
    try {
      current.current = mountRoom(layer.current!, coat, look, latest.current, fallback)
      ready(true)
    } catch {
      fallback()
    }
    return () => {
      alive = false
      current.current?.dispose()
      current.current = undefined
      ready(false)
    }
  }, [coat, look, ready, failed])
  return failed ? (
    <span className="model-warning" role="status">
      3D chưa khả dụng · Đang dùng pixel
    </span>
  ) : (
    <div ref={layer} className="model-layer" aria-hidden />
  )
}
