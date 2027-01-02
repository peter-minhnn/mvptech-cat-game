import { useEffect, useRef, useLayoutEffect } from "react"
import type { Coat } from "../coats"
import { seasonForDay, type Look } from "../houseState"
import { age, canExplore } from "../game"
import { useGame } from "../shared"
import { releaseIdleImages, releasePanels, stopGraphics, warmRoom } from "./portraits"
import { mountRoom, type ModelState } from "./view"

type Props = { coat: Coat; look?: Look; state: ModelState; ready: (ok: boolean) => void; width: (w: number) => void }

export default function ModelLayer({ coat, look, state, ready, width }: Props) {
  const layer = useRef<HTMLDivElement>(null)
  const current = useRef<ReturnType<typeof mountRoom> | undefined>(undefined)
  const latest = useRef(state)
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
    if (!home || !explore || (house?.page && house.page !== "rooms")) return
    const view = house?.room ?? "hall"
    const cancelEntrance = warmRoom(view, season, wall, post)
    const cancelNeighbor = warmRoom(view, season, wall, post, "neighbor")
    return () => {
      cancelEntrance?.()
      cancelNeighbor?.()
    }
  }, [home, explore, house?.page, house?.room, season, wall, post])
  useEffect(() => {
    latest.current = state
    current.current?.update(state)
  }, [state])
  useLayoutEffect(() => {
    try {
      current.current = mountRoom(layer.current!, coat, look, latest.current, stopGraphics, width)
      ready(true)
    } catch {
      stopGraphics()
    }
    return () => {
      current.current?.dispose()
      current.current = undefined
      ready(false)
    }
  }, [coat, look, ready, width])
  return <div ref={layer} className="model-layer" aria-hidden />
}
