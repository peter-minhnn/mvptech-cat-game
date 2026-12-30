// Record only active frames. Sorting and report formatting happen after the game stops.
export function frameStats() {
  let previous: number | undefined
  let slow = 0,
    total = 0
  const intervals = new Map<number, number>()
  return {
    frame(now: number) {
      if (previous !== undefined && now > previous) {
        const ms = now - previous
        if (ms > 50) slow++
        const tenth = Math.round(ms * 10)
        intervals.set(tenth, (intervals.get(tenth) ?? 0) + 1)
        total++
      }
      previous = now
    },
    pause() {
      previous = undefined
    },
    result() {
      let count = 0
      for (const [key, n] of [...intervals].sort(([a], [b]) => a - b)) {
        count += n
        if (count >= Math.ceil(total * 0.95)) return { total, slow, p95: key / 10 }
      }
      return { total, slow, p95: null }
    },
  }
}

export function median(values: number[]) {
  if (!values.length) return null
  const sorted = [...values].sort((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return (sorted[middle] + sorted[sorted.length - middle - 1]) / 2
}

export function measurePhone() {
  const frames = frameStats()
  const touches: number[] = []
  let album: number | null = null
  let returns = 0
  let paused = document.hidden
  let raf = 0
  let pending: { start: number; kind: "wand" | "album"; changed: () => boolean } | undefined

  function tick(now: number) {
    frames.frame(now)
    if (pending) {
      const ms = performance.now() - pending.start
      if (pending.changed()) {
        if (pending.kind === "album") album = Math.round(ms)
        else touches.push(Math.round(ms))
        pending = undefined
      } else if (pending.kind === "wand" && ms > 1000) pending = undefined
    }
    raf = requestAnimationFrame(tick)
  }
  // Capture before React handles the tap. Read only while awaiting a visual response.
  function input(event: Event) {
    if (paused || !(event.target instanceof Element)) return
    const target = event.target
    if (event.type === "click" && target.closest("[data-open-mail]") && album === null) {
      pending = {
        start: performance.now(),
        kind: "album",
        changed: () => !!document.querySelector(".mail-print canvas"),
      }
    } else if (event.type === "pointerdown" && target.closest(".mode-wand.running .play-board")) {
      const cat = document.querySelector<HTMLElement>(".pet .cat-art")
      if (!cat) return
      const before = cat.style.transform
      pending = {
        start: performance.now(),
        kind: "wand",
        changed: () => cat.isConnected && cat.style.transform !== before,
      }
    }
  }
  function pause() {
    paused = true
    pending = undefined
    frames.pause()
    cancelAnimationFrame(raf)
  }
  function resume() {
    if (!paused || document.hidden) return
    returns++
    paused = false
    raf = requestAnimationFrame(tick)
  }
  const visibility = () => (document.hidden ? pause() : resume())
  const events = new AbortController()
  const options = { capture: true, signal: events.signal }
  document.addEventListener("pointerdown", input, options)
  document.addEventListener("click", input, options)
  document.addEventListener("visibilitychange", visibility, options)
  window.addEventListener("pagehide", pause, options)
  window.addEventListener("pageshow", resume, options)
  if (!paused) raf = requestAnimationFrame(tick)
  return {
    dispose() {
      events.abort()
      pause()
    },
    result() {
      return {
        ...frames.result(),
        returns,
        album,
        taps: touches.length,
        wand: median(touches),
        width: window.innerWidth,
        height: window.innerHeight,
      }
    },
  }
}

export type Reading = ReturnType<ReturnType<typeof measurePhone>["result"]>
