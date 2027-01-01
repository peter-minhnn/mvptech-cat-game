import {
  useLayoutEffect,
  useRef,
  type RefObject,
  type PointerEvent,
  type KeyboardEvent,
  type MouseEvent,
} from "react"

// Keep vertical scrolling native. The page is committed only on release,
// so interruption never writes a partial page turn to the save.
export function usePageTurn(
  print: RefObject<HTMLElement | null>,
  page: number,
  total: number,
  turn: (page: number) => void,
) {
  const drag = useRef({ id: -1, x: 0, y: 0, width: 0, moved: false })
  const previous = useRef(page)
  const listeners = useRef<AbortController | null>(null)
  function reset() {
    listeners.current?.abort()
    listeners.current = null
    const el = print.current
    const d = drag.current
    if (d.id < 0 || !el) return
    const id = d.id
    d.id = -1
    el.style.removeProperty("transform")
    delete el.dataset.pulling
    if (el.hasPointerCapture(id)) el.releasePointerCapture(id)
  }
  useLayoutEffect(() => {
    const el = print.current!
    if (previous.current !== page) {
      el.dataset.enter = page > previous.current ? "next" : "prev"
      previous.current = page
    }
    return reset
  }, [page, print, total])
  function available(next: number) {
    return next >= 1 && next <= total
  }
  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (!e.isPrimary || e.button !== 0 || total < 2 || drag.current.id >= 0) return
      const el = e.currentTarget
      delete el.dataset.enter
      drag.current = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        width: el.clientWidth,
        moved: false,
      }
      el.setPointerCapture(e.pointerId)
      const controller = (listeners.current = new AbortController())
      const options = { signal: controller.signal }
      window.addEventListener("resize", reset, options)
      window.addEventListener("pagehide", reset, options)
      document.addEventListener("visibilitychange", reset, options)
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      const d = drag.current
      if (d.id !== e.pointerId) return
      const dx = e.clientX - d.x
      if (!d.moved && Math.max(Math.abs(dx), Math.abs(e.clientY - d.y)) < 7) return
      d.moved = true
      if (!e.currentTarget.hasAttribute("data-pulling") && Math.abs(e.clientY - d.y) > Math.abs(dx))
        return reset()
      const el = e.currentTarget
      const offset = Math.tanh((dx / d.width) * 2) * (available(page - Math.sign(dx)) ? 0.28 : 0.06)
      if (!el.hasAttribute("data-pulling")) el.dataset.pulling = ""
      el.style.transform = `translateX(${offset * 100}%) rotate(${offset * 9}deg)`
    },
    onPointerUp(e: PointerEvent<HTMLElement>) {
      const d = drag.current
      if (d.id !== e.pointerId) return
      const dx = e.clientX - d.x
      reset()
      const next = page - Math.sign(dx)
      if (d.moved && Math.abs(dx) >= d.width * 0.16 && available(next)) turn(next)
    },
    onLostPointerCapture(e: PointerEvent) {
      if (e.pointerId === drag.current.id) reset()
    },
    onPointerCancel(e: PointerEvent) {
      if (e.pointerId === drag.current.id) reset()
    },
    onClickCapture(e: MouseEvent) {
      if (e.detail && drag.current.moved) e.stopPropagation()
    },
    onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" && drag.current.id >= 0) {
        e.preventDefault()
        reset()
      }
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return
      e.preventDefault()
      const next = page + (e.key === "ArrowRight" ? 1 : -1)
      if (available(next)) turn(next)
    },
  }
}
