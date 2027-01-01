import { watchRounds } from "./roundProbe.ts"

// Record only active frames. Sorting and report formatting happen after the game stops.
export function frameStats() {
  let previous: number | undefined
  let elapsed = 0
  let slow = 0,
    total = 0
  const intervals = new Map<number, number>()
  return {
    frame(now: number) {
      if (previous !== undefined && now > previous) {
        const ms = now - previous
        elapsed += ms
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
    elapsed: () => elapsed,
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

export function roundStats() {
  const games = new Map<string, ReturnType<typeof frameStats>>()
  let current: ReturnType<typeof frameStats> | undefined
  const pause = () => {
    current?.pause()
    current = undefined
  }
  return {
    pause,
    sample(label: string, now?: number) {
      if (now === undefined) return pause()
      let stats = games.get(label)
      if (!stats) {
        stats = frameStats()
        games.set(label, stats)
      }
      if (current !== stats) pause()
      current = stats
      stats.frame(now)
    },
    result: () =>
      Array.from(games, ([label, stats]) => ({ label, ...stats.result() })).filter(
        (r): r is typeof r & { p95: number } => r.p95 !== null,
      ),
  }
}

export function measurePhone(mode: "check" | "3d" = "check") {
  const frames = frameStats()
  const touches: number[] = []
  const clues: number[] = []
  const doors: number[] = []
  const switches: number[] = []
  const albums: number[] = []
  const knocks: number[] = []
  const decorations: number[] = []
  let group: number | null = null
  let gift: number | null = null
  let album: number | null = null
  let returns = 0
  let paused = document.hidden
  const rounds = roundStats()
  const detach =
    mode === "3d"
      ? watchRounds((label, now) => {
          if (!paused) rounds.sample(label, now)
        })
      : undefined
  let raf = 0
  let pending:
    | {
        start: number
        kind:
          | "door"
          | "wand"
          | "album"
          | "gift"
          | "clue"
          | "decorate"
          | "group"
          | "room"
          | "photos"
          | "knocks"
        changed: () => boolean
      }
    | undefined

  function tick(now: number) {
    frames.frame(now)
    if (pending) {
      const ms = performance.now() - pending.start
      if (pending.changed()) {
        if (pending.kind === "door") doors.push(Math.round(ms * 10) / 10)
        else if (pending.kind === "room") switches.push(Math.round(ms))
        else if (pending.kind === "photos") albums.push(Math.round(ms))
        else if (pending.kind === "knocks") knocks.push(Math.round(ms))
        else if (pending.kind === "album") album = Math.round(ms)
        else if (pending.kind === "gift") gift = Math.round(ms)
        else if (pending.kind === "clue") clues.push(Math.round(ms))
        else if (pending.kind === "decorate") decorations.push(Math.round(ms))
        else if (pending.kind === "group") group = Math.round(ms)
        else touches.push(Math.round(ms))
        pending = undefined
      } else if (pending.kind !== "album" && ms > (pending.kind === "knocks" ? 10000 : 1000))
        pending = undefined
    }
    raf = requestAnimationFrame(tick)
  }
  // Capture before React handles the tap. Read only while awaiting a visual response.
  function input(event: Event) {
    if (paused || !(event.target instanceof Element)) return
    const target = event.target
    if (mode === "3d") {
      if (target.closest(".room-switch button")) {
        const before = document.querySelector(".dayhouse .house-bg")
        pending = {
          kind: "room",
          start: performance.now(),
          changed: () => !before?.isConnected && !!document.querySelector(".dayhouse .house-bg"),
        }
      } else if (target.closest(".house-door, [data-open-album], [data-open-knocks]")) {
        const kind = target.closest(".house-door")
          ? "door"
          : target.closest("[data-open-knocks]")
            ? "knocks"
            : "photos"
        const panel = kind === "door" ? "house" : kind === "photos" ? "album" : "knocks"
        pending = {
          kind,
          start: performance.now(),
          changed: () => !!document.querySelector("dialog[open][data-panel=" + panel + "]"),
        }
      }
      return
    }
    if (event.type === "click" && target.closest(".house-door")) {
      if (pending?.kind !== "door")
        pending = {
          kind: "door",
          start: performance.now(),
          changed: () => !!document.querySelector("dialog[open] .dayhouse .hold-this.roll"),
        }
      return
    }
    if (
      (event.type === "click" || event.type === "pointerup") &&
      target.closest(".fair-hook,.fair-rope,.fair + footer .gold")
    ) {
      const scene = document.querySelector<HTMLElement>(".fair")
      const step = scene?.dataset.step
      if (!scene) return
      pending =
        step === "3"
          ? {
              start: performance.now(),
              kind: "group",
              changed: () => !!document.querySelector(".fair-photo canvas"),
            }
          : {
              start: performance.now(),
              kind: "decorate",
              changed: () => scene.isConnected && scene.dataset.step !== step,
            }
      return
    }
    const spot = target.closest<HTMLButtonElement>(".outing-spots button")
    if (event.type === "click" && spot && !spot.disabled) {
      pending = {
        start: performance.now(),
        kind: "clue",
        changed: () => spot.isConnected && spot.disabled,
      }
    } else if (
      (event.type === "pointerup" || event.type === "click") &&
      target.closest(".pack-options button")
    ) {
      pending = {
        start: performance.now(),
        kind: "gift",
        changed: () => !!document.querySelector(".outing-stage"),
      }
    } else if (event.type === "click" && target.closest("[data-open-mail]") && album === null) {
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
    rounds.pause()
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
  if (mode === "check") {
    document.addEventListener("pointerdown", input, options)
    document.addEventListener("pointerup", input, options)
  }
  document.addEventListener("click", input, options)
  document.addEventListener("visibilitychange", visibility, options)
  window.addEventListener("pagehide", pause, options)
  window.addEventListener("pageshow", resume, options)
  if (!paused) raf = requestAnimationFrame(tick)
  return {
    dispose() {
      detach?.()
      events.abort()
      pause()
    },
    result() {
      return {
        ...frames.result(),
        rounds: rounds.result(),
        elapsed: frames.elapsed(),
        roomSwitch: median(switches),
        photos: median(albums),
        firstKnocks: knocks[0] ?? null,
        reopenKnocks: median(knocks.slice(1)),
        house: doors[0] ?? null,
        reopens: Math.max(0, doors.length - 1),
        reopen: median(doors.slice(1)),
        returns,
        decorations: decorations.length,
        decorate: median(decorations),
        group,
        album,
        gift,
        clues: clues.length,
        discovery: median(clues),
        taps: touches.length,
        wand: median(touches),
        width: window.innerWidth,
        height: window.innerHeight,
      }
    },
  }
}

export type Reading = ReturnType<ReturnType<typeof measurePhone>["result"]>
