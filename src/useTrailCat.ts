import { useLayoutEffect, type RefObject } from "react"
import { meowTime } from "./audio"
import type { Coat } from "./coats"
import { catFrame, drawCat, paintModel, type Pose } from "./pixels"
import { crossing, trailLayout, type Stop } from "./trailPath"
import type { Hideout } from "./trail"
import type { PawInk } from "./postcard"
import { drawGift } from "./TrailGift"

export type Journey = { from?: Hideout; to: Hideout; parcel?: PawInk }
type Action = { visit?: Journey; sniff?: Hideout; celebrate: boolean }
const unit = (n: number) => (n * 100) / 270 + "dvh"

// Move the live room sprite. Only a new stride or expression needs another pixel drawing.
export function useTrailCat(
  stage: RefObject<HTMLCanvasElement | null>,
  coat: Coat,
  width: number,
  motion: boolean,
  resting: Hideout | undefined,
  action: Action,
  arrived: () => void,
) {
  useLayoutEffect(() => {
    const sprite = stage.current!
    const holder = sprite.parentElement!
    const ctx = sprite.getContext("2d")!
    const scale = sprite.width / 112
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    const layout = trailLayout(width)
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    const start = performance.now()
    const { visit, sniff, celebrate } = action
    const outward = visit && crossing(layout.at(visit.from), layout.at(visit.to))
    const homeward = visit?.parcel && crossing(layout.at(visit.to), layout.home)
    let id = 0,
      idle = 0,
      previous = "",
      done = false
    function paint(
      { x, y, size }: Stop,
      pose: Pose,
      ms: number,
      direction = 1,
      smelling = false,
      parcel?: PawInk,
    ) {
      const live = !!paintModel && motion && !media.matches
      const dx = pose === "walking" && !live ? 57 : 49
      const scale = size / 112
      holder.style.transform =
        "translate(" +
        unit(x - dx * direction * scale) +
        "," +
        unit(y - size) +
        ") scale(" +
        direction * scale +
        "," +
        scale +
        ")"
      const tick = pose + Math.floor(ms / 100) + smelling
      if (tick === previous && !live) return
      previous = tick
      const frame = catFrame(pose, ms, meowTime(), smelling ? "sniff" : undefined)
      if (sniff) frame.look = layout.targets[sniff].pin.x < x ? -2 : 2
      drawCat(ctx, coat, pose, frame, undefined, undefined, 1, live ? performance.now() : undefined)
      if (parcel) {
        // Keep the bow at the mouth through the jump and each walking stride.
        ctx.save()
        if (pose === "walking") ctx.translate(39, 64 - [0, 2, 1][frame.stride % 3])
        else ctx.translate(21, 49 - frame.breath)
        drawGift(ctx, parcel, coat, true)
        ctx.restore()
      }
    }
    function settle() {
      if (!done) {
        done = true
        arrived()
      }
    }
    function animate() {
      if (!visit || !outward) return
      const ms = performance.now() - start
      const after = ms - outward.duration
      if (after < 0) {
        const p = outward.at(ms)
        paint(p, p.jumping ? "pounce" : "walking", ms, p.direction)
      } else if (after < 450) {
        paint(layout.at(visit.to), "normal", after, 1, true)
      } else if (homeward && after < 450 + homeward.duration) {
        const p = homeward.at(after - 450)
        paint(p, p.jumping ? "pounce" : "walking", after - 450, p.direction, false, visit.parcel)
      } else {
        settle()
        return
      }
      id = requestAnimationFrame(animate)
    }
    function stop() {
      cancelAnimationFrame(id)
      clearInterval(idle)
    }
    function sync() {
      stop()
      const still = !motion || media.matches
      if (visit && !done) {
        if (still || document.hidden) settle()
        else animate()
        return
      }
      const rest = () =>
        paint(
          layout.at(resting),
          celebrate ? "content" : resting && !sniff ? "happy" : "normal",
          still ? 300 : performance.now() - start,
          1,
          !!sniff,
        )
      rest()
      if (!still && !document.hidden) {
        if (paintModel)
          id = requestAnimationFrame(function loop() {
            rest()
            id = requestAnimationFrame(loop)
          })
        else idle = window.setInterval(rest, 100)
      }
    }
    sync()
    media.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      stop()
      media.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
      holder.style.removeProperty("transform")
    }
  }, [stage, coat, width, motion, resting, action, arrived])
}
