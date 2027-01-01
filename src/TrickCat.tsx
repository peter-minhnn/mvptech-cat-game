import { useLayoutEffect, useRef } from "react"
import type { Coat } from "./coats"
import type { Look } from "./houseState"
import {
  catFrame,
  dirt,
  drawCat,
  drawHeart,
  ink,
  paintModel,
  palettes,
  paper,
  pixels,
  type Pose,
  type Frame,
} from "./pixels"
import { meowTime } from "./audio"
import { useGame } from "./shared"
import { dirtyCoat } from "./careFace"
import type { Trick } from "./skills"

// A rear view between the two walking profiles keeps the paws on the rug during a turn.
function backView(ctx: CanvasRenderingContext2D, coat: Coat, n: number, dusty: boolean) {
  const { ellipse: e, poly: p, rect: r } = pixels(ctx)
  const [fur, light, shade, stripe] = palettes[coat]
  const x = 55 + (n - 7) * 3
  for (const s of [-1, 1]) {
    const y = 97 - (s === 1 ? n % 2 : 1 - (n % 2)) * 4
    e(ink, x + s * 13, y, 9, 6)
    e(paper, x + s * 13, y, 8, 5)
    for (const k of [0, 1])
      p(k ? (coat === "siamese" ? stripe : fur) : ink, [
        [x + s * (29 - k), 49],
        [x + s * 27, 9 + k * 3],
        [x + s * (5 + k), 35],
      ])
  }
  e(ink, x, 43, 34, 26)
  e(fur, x, 43, 33, 25)
  if (coat === "calico") {
    e(stripe, x - 16, 35, 13, 14)
    e("#ef9849", x + 13, 30, 12, 10)
  } else if (coat === "ginger" || coat === "grey" || coat === "white")
    for (const dx of [-8, 0, 8]) r(stripe, x + dx - 2, 19, 4, dx ? 10 : 14)
  e(ink, x, 64, 24, 7)
  e("#537bc4", x, 64, 23, 6)
  e(ink, x, 82, 28, 19)
  e(fur, x, 82, 27, 18)
  for (const dx of [-10, 0, 10]) r(shade, x + dx - 2, 65, 5, 12)
  if (dusty) dirt(pixels(ctx), x - 14, 82)
  const sway = (7 - n) * 9
  for (const radius of [8, 7]) {
    for (let i = 0; i < 21; i++)
      e(
        radius === 8 ? ink : i > 16 ? light : stripe,
        x + Math.round(sway * Math.sin(i / 11)),
        89 - i * 2,
        radius,
        radius,
      )
  }
}

function perform(
  ctx: CanvasRenderingContext2D,
  coat: Coat,
  trick: Trick,
  rank: number,
  tick: number,
  still: boolean,
  dusty: boolean,
  look?: Look,
  now?: number,
) {
  const { rect: r } = pixels(ctx)
  const n = still ? 10 : tick
  let pose: Pose = "normal"
  let mirror = false
  if (rank === 1) {
    // The first cue is misunderstood.
    pose =
      trick === "five" ? "normal" : trick === "turn" ? "walking" : trick === "down" ? "belly" : "happy"
    mirror = trick === "turn"
  } else if (trick === "turn") {
    if (n >= 5 && (n <= 9 || rank === 2)) {
      ctx.clearRect(0, 0, 112, 112)
      backView(ctx, coat, Math.min(9, n), dusty)
      return
    }
    mirror = n < 5
    if (n < 14) pose = "walking"
    else pose = "happy"
  } else if (trick === "five") {
    pose = n > 1 ? "pounce" : "normal"
  } else if (n > 2) {
    pose = trick === "pretend" && n >= 5 && !(rank === 2 && n >= 10) ? "sleeping" : "lying"
  }
  const frame = catFrame(pose, n * 100, meowTime(), rank === 1 && trick === "five" ? "sniff" : undefined)
  frame.dusty = dusty
  if (pose === "pounce") {
    frame.reach = Math.min(rank === 3 ? 39 : 14, (n - 1) * 8)
    frame.look = 2
    frame.blink = rank === 3 && n >= 6 && n <= 9
  }
  if (pose === "lying" && rank === 2 && trick === "down") frame.lookY = -2
  if (pose === "walking") frame.look = 2
  ctx.save()
  if (mirror) {
    ctx.translate(112, 0)
    ctx.scale(-1, 1)
  }
  drawCat(ctx, coat, pose, frame, undefined, look, 1, now)
  ctx.restore()
  if (rank === 1) {
    r(ink, 94, 10, 9, 3)
    r(ink, 101, 12, 3, 6)
    r(ink, 97, 17, 6, 3)
    r(ink, 97, 18, 3, 5)
    r(ink, 97, 26, 3, 3)
  } else if (pose === "sleeping") {
    for (const [x, y] of [
      [74, 29],
      [87, 15],
    ]) {
      const dy = y - (n % 5)
      r(ink, x, dy, 9, 2)
      r(ink, x, dy + 8, 9, 2)
      for (let k = 0; k < 4; k++) r(ink, x + 6 - k * 2, dy + 2 + k * 2, 3, 2)
    }
  } else if (rank === 3 && n >= 6) {
    drawHeart(pixels(ctx), trick === "five" ? 90 : 94, 11 + (n % 3), "#d84c51")
  }
}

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
  const size = paintModel ? 224 : 112
  useLayoutEffect(() => {
    // The room already drives the same cue on its own live rig.
    if (paintModel && ref.current!.closest(".home .modeled ~ .pet")) return
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(size / 112, 0, 0, size / 112, 0, 0)
    const live = !!paintModel && !ctx.canvas.closest(".pet")
    const cue: Frame | undefined = live ? catFrame("normal", 0) : undefined
    if (cue) {
      cue.dusty = dusty
      if (trick === "turn") cue.spin = { rank, ms: 0, direction }
      else cue.lesson = { trick, rank, ms: 0 }
    }
    const media = matchMedia("(prefers-reduced-motion: reduce)")
    let id = 0,
      elapsed = 0,
      last = 0,
      previous = -1
    const duration = trick === "turn" && rank < 3 ? 1050 : 1500
    function frame(now: number) {
      const still = media.matches || !g.motion
      elapsed = still ? duration : Math.min(duration, elapsed + Math.max(0, last ? now - last : 0))
      last = now
      const tick = Math.floor(elapsed / 90)
      if (cue?.spin) cue.spin.ms = elapsed
      if (cue?.lesson) cue.lesson.ms = elapsed
      const painted = cue && paintModel?.(ctx, coat, "normal", cue, look, 1, now)
      if (!painted && (live || tick !== previous || still))
        perform(ctx, coat, trick, rank, tick, still, dusty, look, live ? now : undefined)
      previous = tick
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
