import { type PointerEvent, type RefObject, useEffect, useRef } from "react"
import { watchGrip } from "./grip"

type Press = PointerEvent<HTMLButtonElement>
// Scene coordinates stay aligned at any pixel scale. Return false on a miss
// to glide back to the starting point. A successful drop owns its animation.
export function useCarry(
  drop: (x: number, y: number) => boolean,
  target?: RefObject<HTMLElement | null>,
  over?: (x: number, y: number) => boolean,
) {
  const grip = useRef<{
    id: number
    x: number
    y: number
    dx: number
    dy: number
    area: DOMRect
    events: AbortController
  }>(null)
  const moved = useRef(false)
  const picture = useRef<HTMLCanvasElement>(null)
  const returning = useRef<Animation | null>(null)
  useEffect(() => {
    return () => {
      grip.current?.events.abort()
      returning.current?.cancel()
    }
  }, [])

  function grab(e: Press) {
    if (!e.isPrimary || e.button !== 0 || grip.current) return
    const el = e.currentTarget
    returning.current?.cancel()
    el.dataset.carry = ""
    el.setPointerCapture(e.pointerId)
    moved.current = false
    grip.current = {
      id: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      dx: 0,
      dy: 0,
      area: (target?.current ?? el.parentElement!).getBoundingClientRect(),
      events: watchGrip(() => finish(el)),
    }
  }
  function move(e: Press) {
    const d = grip.current
    if (!d || d.id !== e.pointerId) return
    const dx = e.clientX - d.x,
      dy = e.clientY - d.y
    if (!moved.current && Math.hypot(dx, dy) < 5) return
    moved.current = true
    d.dx = dx
    d.dy = dy
    const style = (picture.current ?? e.currentTarget).style
    if (over) {
      const near = over((e.clientX - d.area.x) / d.area.width, (e.clientY - d.area.y) / d.area.height)
      if (near !== e.currentTarget.hasAttribute("data-near"))
        e.currentTarget.toggleAttribute("data-near", near)
    }
    style.transform = "translate3d(" + dx + "px," + dy + "px,0)"
  }
  function release(e: Press) {
    if (grip.current?.id === e.pointerId)
      finish(e.currentTarget, e.type === "pointerup" ? e : undefined)
  }
  function finish(button: HTMLButtonElement, up?: Press) {
    const d = grip.current
    if (!d) return
    grip.current = null
    d.events.abort()
    const el = picture.current ?? button
    delete button.dataset.carry
    delete button.dataset.near
    const style = el.style,
      from = style.transform
    style.removeProperty("transform")
    // Keep native capture until pointerup so a cancelled press cannot click
    // whatever happens to be under the finger after a resize.
    if (!up) moved.current = true
    if (up) {
      if (!picture.current) style.setProperty("--release", from || "none")
      if (!moved.current) return
      const area = (target?.current ?? button.parentElement!).getBoundingClientRect()
      if (
        area.width === d.area.width &&
        area.height === d.area.height &&
        drop((up.clientX - area.x) / area.width, (up.clientY - area.y) / area.height)
      )
        return
    }
    style.removeProperty("--release")
    // Return only the sprite. Keep the button in place for an immediate retry.
    const sprite = picture.current ?? button.querySelector("canvas")
    if (
      sprite &&
      from &&
      !button.closest(".still") &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      returning.current = sprite.animate(
        [{ translate: d.dx + "px " + d.dy + "px" }, { translate: "0 0" }],
        {
          duration: 210,
          easing: "cubic-bezier(.2,.72,.3,1.08)",
        },
      )
  }
  return {
    handlers: {
      onPointerDown: grab,
      onPointerMove: move,
      onPointerUp: release,
      onPointerCancel: release,
      onLostPointerCapture: release,
    },
    moved,
    picture,
  }
}
