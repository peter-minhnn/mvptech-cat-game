import { useLayoutEffect, useRef } from "react"
import { fullTrayWait, spillDelay } from "./careFace"
import { spill } from "./floor"
import { useGame } from "./shared"

// One timeout for the visible room. Healthy cats keep their remaining wait across
// panels. For the shorter sick/sulking warning, always allow a fresh 15 seconds.
export function useSpillTimer() {
  const { g, panel, preparing, update } = useGame()
  const { day, quick } = g
  const delay = spillDelay(g)
  const watching = panel === "intro" && !preparing
  const clock = useRef({ day, quick, delay, remaining: delay })

  useLayoutEffect(() => {
    if (clock.current.day !== day || clock.current.delay !== delay || clock.current.quick !== quick)
      clock.current = { day, quick, delay, remaining: delay }
    if (!watching || !delay) return

    const wait = clock.current
    let id: number | undefined
    let started = 0
    function pause() {
      if (id === undefined) return
      clearTimeout(id)
      id = undefined
      if (delay === fullTrayWait)
        wait.remaining = Math.max(0, wait.remaining - (performance.now() - started))
    }
    function resume() {
      pause()
      if (document.hidden) return
      started = performance.now()
      id = window.setTimeout(() => {
        if (!document.hidden) update((s) => spill(s, day, delay))
      }, wait.remaining)
    }
    resume()
    document.addEventListener("visibilitychange", resume)
    window.addEventListener("pagehide", pause)
    window.addEventListener("pageshow", resume)
    return () => {
      pause()
      document.removeEventListener("visibilitychange", resume)
      window.removeEventListener("pagehide", pause)
      window.removeEventListener("pageshow", resume)
    }
  }, [day, quick, delay, watching, update])
}
