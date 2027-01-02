// A gesture can end before the browser sends another pointer event.
// Only keep these listeners until the current grip is released.
export function watchGrip(cancel: () => void) {
  const events = new AbortController()
  const options = { signal: events.signal }
  window.addEventListener("resize", cancel, options)
  window.addEventListener("blur", cancel, options)
  window.addEventListener("pagehide", cancel, options)
  document.addEventListener("visibilitychange", cancel, options)
  function escape(event: KeyboardEvent) {
    if (event.key !== "Escape") return
    event.preventDefault()
    cancel()
  }
  window.addEventListener("keydown", escape, options)
  return events
}
