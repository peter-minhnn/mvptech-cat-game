import { useLayoutEffect, useRef } from "react"
import type { Coat } from "./coats"
import { catFrame, paintModel, type Frame } from "./pixels"
import { useGame } from "./shared"
import { dirtyCoat } from "./careFace"
import type { Trick } from "./skills"

export function TrickCat({
  coat,
  trick,
  rank = 3,
  direction = 1,
}: {
  coat: Coat
  trick: Trick
  rank?: number
  direction?: number
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { g } = useGame()
  const look = g.cat?.house?.look
  const dusty = !!g.cat && dirtyCoat(g.cat)
  const size = 224
  useLayoutEffect(() => {
    // The room already drives the same cue on its own live rig.
    if (ref.current!.closest(".pet")) return
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(size / 112, 0, 0, size / 112, 0, 0)
    const cue: Frame = catFrame("normal", 0)
    cue.dusty = dusty
    if (trick === "turn") cue.spin = { rank, ms: 0, direction }
    else cue.lesson = { trick, rank, ms: 0 }
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    let id = 0,
      elapsed = 0,
      last = 0
    const duration = trick === "turn" && rank < 3 ? 1050 : 1500
    function frame(now: number) {
      const still = media.matches || !g.motion
      elapsed = still ? duration : Math.min(duration, elapsed + Math.max(0, last ? now - last : 0))
      last = now
      if (cue.spin) cue.spin.ms = elapsed
      if (cue.lesson) cue.lesson.ms = elapsed
      paintModel?.(ctx, coat, "normal", cue, look, 1, now)
      if (elapsed < duration) id = requestAnimationFrame(frame)
    }
    function sync() {
      cancelAnimationFrame(id)
      last = 0
      if (document.hidden) return
      frame(performance.now())
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    media.addEventListener("change", sync)
    return () => {
      cancelAnimationFrame(id)
      document.removeEventListener("visibilitychange", sync)
      media.removeEventListener("change", sync)
    }
  }, [coat, trick, rank, direction, g.motion, look, size, dusty])
  return <canvas aria-hidden className="cat-art trick-cat" ref={ref} width={size} height={size} />
}
