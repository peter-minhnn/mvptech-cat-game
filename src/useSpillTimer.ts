import { useLayoutEffect, useRef, useState } from "react"
import { fullTrayWait, spillDelay, urgentWait } from "./careFace"
import { spill } from "./floor"
import { useGame } from "./shared"

// One timeout for the visible room. Healthy cats keep their remaining wait across
// panels. For the shorter sick/sulking warning, always allow a fresh 15 seconds.
export function useSpillTimer(paused = false) {
  const { g, panel, preparing, update } = useGame()
  const { day, quick } = g
  const delay = spillDelay(g)
  const watching = !paused && panel === "intro" && !preparing
  const clock = useRef({ day, quick, delay, remaining: delay })
  const [deadline, setDeadline] = useState(0)

  useLayoutEffect(() => {
    if (clock.current.day !== day || clock.current.delay !== delay || clock.current.quick !== quick)
      clock.current = { day, quick, delay, remaining: delay }
    setDeadline(0)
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
      const end = started + wait.remaining
      function warn() {
        if (document.hidden) return
        const remaining = end - performance.now()
        if (remaining > 0) {
          setDeadline(end)
          id = window.setTimeout(finish, remaining)
        } else finish()
      }
      function finish() {
        if (!document.hidden) update((s) => spill(s, day, delay))
      }
      if (wait.remaining <= urgentWait) warn()
      else id = window.setTimeout(warn, wait.remaining - urgentWait)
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
  return watching && delay ? deadline : 0
}
