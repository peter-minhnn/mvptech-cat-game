import { useLayoutEffect, useRef } from "react"
import type { Coat } from "../coats"
import { target, drawPicture } from "../picture"
import { catFrame, paintModel, type Pose } from "../pixels"
import type { Look } from "../houseState"
import { moments, steps, type Moment } from "../room"
import { CatImage, useGame } from "../shared"
import { details, scenery } from "./memoryArt"
import { keepsake } from "./clues"
import "./moments.css"

type Props = { moment: Moment; coat: Coat; step?: number; rolling?: boolean }
const sizes: Record<Moment, number> = {
  rain: 20,
  visitor: 19,
  sock: 22,
  snack: 22,
  dream: 24,
  leaf: 19,
  scratch: 20,
  butterfly: 23,
  bird: 26,
  ball: 25,
}

function sceneContext(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!
  const scale = canvas.width / 192
  ctx.setTransform(scale, 0, 0, scale, 0, 0)
  ctx.clearRect(0, 0, 192, 100)
  return ctx
}

function photoCat(
  ctx: CanvasRenderingContext2D,
  coat: Coat,
  pose: Pose,
  x: number,
  y: number,
  w: number,
  look?: Look,
) {
  const layer = document.createElement("canvas")
  layer.width = layer.height = 224
  const pen = layer.getContext("2d")!
  pen.scale(2, 2)
  paintModel?.(pen, coat, pose, catFrame(pose, 600), look, 1)
  ctx.drawImage(layer, x, y, w, w)
}

function subject(m: Moment, step: number) {
  if (step === steps && m === "butterfly") return [122, 44]
  if (step === steps && m === "leaf") return [68, 80]
  return target(m, Math.min(step, steps - 1), true)
}

function Clue({ moment, step }: { moment: Moment; step: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const [x, y] = subject(moment, step)
  const size = sizes[moment]
  useLayoutEffect(() => {
    const image = keepsake(moment)
    if (image) ref.current!.getContext("2d")!.drawImage(image, 0, 0, 112, 112)
  }, [moment])
  return (
    <span
      className="clue-position"
      style={{
        transform: `translate3d(${(x * 100) / size - 50}%,${(y * 100) / size - 50}%,0)`,
        width: size / 1.92 + "%",
      }}
    >
      <canvas ref={ref} aria-hidden width={112} height={112} className="moment-clue" />
    </span>
  )
}

// Static photos are flattened to one canvas. During play only the cat has a
// render loop. The scene is independent of the step and the clues move in CSS.
export default function MomentStage({ coat, moment, step, rolling }: Props) {
  const { g } = useGame()
  const look = g.cat?.house?.look
  const backdrop = useRef<HTMLCanvasElement>(null)
  const front = useRef<HTMLCanvasElement>(null)
  const live = step !== undefined
  const done = (step ?? steps) === steps && !rolling
  const nap = moment === "dream" || (done && moment === "sock")
  const pose: Pose = nap
    ? "sleeping"
    : done
      ? "happy"
      : moment === "ball" && (step === 1 || rolling)
        ? "batLeft"
        : moment === "scratch"
          ? "batLeft"
          : "normal"
  const [x, y] = subject(moment, step ?? steps)
  const size = nap ? 82 : 83
  const left = nap ? 106 : 104
  const top = moment === "dream" ? 1 : nap ? 13 : 9
  useLayoutEffect(() => {
    const canvas = backdrop.current!
    const thumb = !!canvas.closest(".print,.photo-grid,.framed-moment")
    canvas.width = thumb ? 384 : 768
    canvas.height = thumb ? 200 : 400
    const ctx = sceneContext(canvas)
    scenery(ctx, moment)
    if (!paintModel) {
      drawPicture(ctx, coat, moment, steps)
      return
    }
    if (moment === "visitor") photoCat(ctx, "grey", "normal", 36, 12, 52)
    if (!live) {
      photoCat(ctx, coat, pose, left, top, size, look)
      details(ctx, moment, steps)
      const item = keepsake(moment)
      const [px, py] = subject(moment, steps)
      const s = sizes[moment]
      if (item) ctx.drawImage(item, px - s / 2, py - s / 2, s, s)
    }
  }, [coat, look, moment, live])
  useLayoutEffect(() => {
    if (front.current) details(sceneContext(front.current), moment, step ?? steps)
  }, [moment, step])
  return (
    <span
      className="picture moment-stage"
      data-scene={moment}
      role="img"
      aria-label={moments[moment].title}
    >
      <canvas ref={backdrop} aria-hidden />
      {live && (
        <>
          <span
            className="moment-pet"
            style={{ left: left / 1.92 + "%", top: top + "%", width: size / 1.92 + "%" }}
          >
            <CatImage
              animated
              coat={coat}
              pose={pose}
              accessory={look}
              gaze={nap || done ? undefined : { x: Math.max(-3, (x - 139) / 25), y: (y - 42) / 20 }}
            />
          </span>
          {["dream", "scratch", "leaf", "sock", "snack"].includes(moment) && (
            <canvas
              key={step}
              ref={front}
              className="moment-front"
              width={768}
              height={400}
              aria-hidden
            />
          )}
          {moment !== "ball" && <Clue moment={moment} step={step} />}
        </>
      )}
    </span>
  )
}
