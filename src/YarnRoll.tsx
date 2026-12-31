import { useLayoutEffect, useRef } from "react"
import type { Coat } from "./coats"
import { drawBackdrop, kitten, motif, target } from "./picture"
import { moments, steps } from "./room"
import { useGame } from "./shared"

// Each sprite is 25 pixels across on the 192 × 100 rug. Use its own box as
// the unit so rotating the phone never needs a layout read or a new path.
const at = (i: number) => target("ball", Math.min(i, steps - 1))
const position = ([x, y]: number[]) => `translate3d(${x * 4 - 50}%,${y * 4 - 50}%,0)`
const spin = ([x]: number[]) => `rotate(${(x - at(steps)[0]) / 12}rad)`

type Props = {
  coat: Coat
  step: number
  advance: () => void
  rolling: boolean
  setRolling: (rolling: boolean) => void
}

export function YarnRoll({ coat, step, advance, rolling, setRolling }: Props) {
  const { g } = useGame()
  const rug = useRef<HTMLCanvasElement>(null)
  const cat = useRef<HTMLCanvasElement>(null)
  const ball = useRef<HTMLDivElement>(null)
  const yarn = useRef<HTMLCanvasElement>(null)
  const done = step === steps
  const pose = done && !rolling ? "happy" : step === 1 || rolling ? "batLeft" : "normal"

  useLayoutEffect(() => {
    drawBackdrop(rug.current!.getContext("2d")!, "ball", 0)
    motif(yarn.current!.getContext("2d")!, "ball", 12, 12)
  }, [])

  useLayoutEffect(() => {
    const ctx = cat.current!.getContext("2d")!
    ctx.clearRect(0, 0, 86, 86)
    ctx.imageSmoothingEnabled = false
    kitten(ctx, coat, pose, 0, 0, 86, pose === "happy" ? 0 : -2)
  }, [coat, pose])

  useLayoutEffect(() => {
    if (!rolling) return
    // The final pass comes back to the same spot as the saved illustration.
    const path = done ? [at(2), at(1), at(2)] : [at(step - 1), at(step)]
    const time = done ? 690 : step === 1 ? 490 : 360
    const frames = (transform: typeof spin) =>
      path.map((p) => ({
        transform: transform(p),
        easing: "cubic-bezier(.2,.43,.55,1)",
      }))
    const travel = ball.current!.animate(frames(position), time)
    const turn = yarn.current!.animate(frames(spin), time)
    const reach = { transform: "translateX(-3%) rotate(-3deg)" }
    const sit = { transform: "none" }
    const paw = cat.current!.animate(
      done ? [sit, reach, sit] : step === 1 ? [sit, reach] : [reach, sit],
      { duration: time, easing: "ease-in-out" },
    )
    const rest = () => setRolling(false)
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    travel.onfinish = travel.oncancel = rest
    document.addEventListener("visibilitychange", rest)
    reduced.addEventListener("change", rest)
    return () => {
      document.removeEventListener("visibilitychange", rest)
      reduced.removeEventListener("change", rest)
      travel.onfinish = travel.oncancel = null
      travel.cancel()
      turn.cancel()
      paw.cancel()
    }
  }, [rolling, step, done, setRolling])

  return (
    <>
      <canvas ref={rug} className="picture" width={192} height={100} aria-hidden />
      <canvas
        ref={cat}
        className="yarn-cat"
        data-ready={step === 1}
        width={86}
        height={86}
        aria-hidden
      />
      <div ref={ball} className="yarn-roll" style={{ transform: position(at(step)) }}>
        <canvas ref={yarn} width={25} height={25} style={{ transform: spin(at(step)) }} aria-hidden />
        {!done && (
          <button
            className="find-clue"
            aria-label={moments.ball.action + " " + (step + 1) + "/" + steps}
            aria-disabled={rolling}
            onClick={() => {
              if (rolling) return
              if (
                g.motion &&
                !matchMedia("(prefers-reduced-motion: reduce)").matches &&
                ball.current?.animate
              )
                setRolling(true)
              // Commit now so leaving mid-roll resumes at the correct paw.
              advance()
            }}
          />
        )}
      </div>
    </>
  )
}
