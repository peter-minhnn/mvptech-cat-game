// Pointer lock supplies relative motion even at the edges of the display.
// If the host refuses it, keep the same centre aim inside the canvas.
export function firstPerson(canvas: HTMLCanvasElement, signal: AbortSignal, events: {
  live(): boolean
  changed(locked: boolean): void
  fallback(): void
  turn(dx: number, dy: number): void
  use(): void
  walk(held: boolean): void
}) {
  const desktop = matchMedia("(pointer: fine)")
  const ownsLock = () => document.pointerLockElement === canvas
  let pending = false
  let mode: "free" | "relative" | "bounded" = "free"
  let anchor = false, x = 0, y = 0

  function change(next: typeof mode) {
    pending = anchor = false
    if (mode === next) return
    mode = next
    if (!signal.aborted) events.changed(mode !== "free")
  }
  function unlock() {
    change("free")
    if (ownsLock()) document.exitPointerLock()
  }
  function denied() {
    if (!pending || signal.aborted || !events.live()) return
    change("bounded")
    events.fallback()
  }
  function lock() {
    if (pending || mode !== "free" || !events.live()) return
    pending = true
    try {
      // Some browsers return void and fire pointerlockerror instead.
      canvas.requestPointerLock()?.catch(denied)
    } catch {
      denied()
    }
  }
  const opts = { signal }
  document.addEventListener("pointerlockerror", denied, opts)
  document.addEventListener("pointerlockchange", () => {
    if (ownsLock()) {
      if (!pending || !events.live()) return unlock()
      change("relative")
    } else if (mode === "relative") change("free")
  }, opts)
  document.addEventListener("mousemove", e => {
    if (mode === "free" || !events.live()) return
    if (mode === "relative") {
      if (e.movementX || e.movementY) events.turn(e.movementX, e.movementY)
    } else {
      if (anchor && e.target === canvas) events.turn(e.clientX - x, e.clientY - y)
      x = e.clientX
      y = e.clientY
      anchor = e.target === canvas
    }
  }, opts)
  canvas.addEventListener("mouseleave", () => { anchor = false }, opts)
  canvas.addEventListener("mousedown", e => {
    if (!events.live()) return
    if (mode === "free") {
      if (desktop.matches && e.button === 0) lock()
      return
    }
    if (e.button === 0) events.use()
    if (e.button === 2) events.walk(true)
  }, opts)
  document.addEventListener("mouseup", e => {
    if (mode !== "free" && e.button === 2) events.walk(false)
  }, opts)
  signal.addEventListener("abort", unlock, { once: true })
  return {
    get locked() { return mode !== "free" },
    get desktop() { return desktop.matches },
    lock, unlock,
  }
}
