import { useLayoutEffect, useRef } from "react"
import { coatOf, type Coat } from "./coats"
import type { Dream } from "./dream"
import { choose, names, options, pictures, story, type Target } from "./dreamGame"
import { paintSky, paintSymbol } from "./dreamArt"
import { X, MoonStar } from "./icons"
import { CatImage, useGame } from "./shared"
import TrailGift from "./TrailGift"
import "./dream.css"

function Sky({ dream }: { dream: Dream }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const { ink, step, first } = dream
  useLayoutEffect(() => {
    const canvas = ref.current!
    const draw = () => {
      if (!canvas.clientHeight) return
      canvas.width = Math.round((canvas.clientWidth * 240) / canvas.clientHeight)
      paintSky(canvas.getContext("2d")!, { ink, step, first })
    }
    draw()
    const observer = new ResizeObserver(draw)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [ink, step, first])
  return <canvas className="dream-sky" aria-hidden ref={ref} height={240} />
}

function SymbolArt({ target, coat }: { target: Target; coat: Coat }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    paintSymbol(ref.current!.getContext("2d")!, target, coat)
  }, [target, coat])
  return <canvas width={56} height={56} ref={ref} aria-hidden />
}

export default function DreamRoom({ dream }: { dream: Dream }) {
  const { g, update, close, back } = useGame()
  const coat = coatOf(g.cat!)
  const { ink, step, first } = dream
  const red = ink === "red"
  const choices = options(dream)
  const ref = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    title.current?.focus({ preventScroll: true })
    return () => dialog.close()
  }, [])
  const touch = (target: Target) => update((s) => choose(s, step, target))
  function sprite(target: Target, position: string, lit = false) {
    const active = choices.includes(target)
    return (
      <button
        type="button"
        key={target}
        className={"dream-piece mark-" + target + " " + position + (lit ? " lit" : "")}
        disabled={!active}
        aria-hidden={!active}
        aria-label={"Trên trời · " + pictures[target]}
        onClick={() => touch(target)}
      >
        <SymbolArt coat={coat} target={target} />
      </button>
    )
  }
  return (
    <dialog
      ref={ref}
      className={"dream " + ink}
      data-step={step}
      data-first={first}
      aria-labelledby="dream-title"
      onCancel={(e) => {
        e.preventDefault()
        back()
      }}
    >
      <header>
        <h2 ref={title} id="dream-title" tabIndex={-1}>
          Mơ cùng bé
        </h2>
        <button type="button" aria-label="Đóng" className="round" onClick={close}>
          <X />
        </button>
      </header>
      <div className="dream-world">
        <Sky dream={dream} />
        <div className="dream-bed" aria-hidden>
          <CatImage coat={coat} animated sleep />
          <span className="sleep-toy">
            <TrailGift coat={coat} color={ink} />
          </span>
        </div>
        {red ? (
          <>
            {sprite("pink", "left", first === 0 || step >= 2)}
            {sprite("gold", "right", first === 1 || step >= 2)}
            {step >= 2 && sprite("heart", "middle", step === 3)}
          </>
        ) : (
          <>
            {sprite("moon", "middle", step === 3)}
            {sprite("star", "left", first === 0)}
            {sprite("cloud", "right", first === 1)}
            {sprite("fish", "middle", step === 3)}
            {step === 3 &&
              [0, 1, 2].map((i) => (
                <span key={i} aria-hidden className={"dream-school fish-" + i}>
                  <SymbolArt coat={coat} target="fish" />
                </span>
              ))}
          </>
        )}
      </div>
      <footer className="box">
        <div role="status" aria-atomic="true">
          <h3>
            {red ? "Chòm sao dấu chân" : "Cá bông lên trăng"}
            <span aria-label={"Đã xong " + step + "/3 bước"}>
              {[0, 1, 2].map((i) => (
                <i key={i} className={step > i ? "on" : ""} />
              ))}
            </span>
          </h3>
          <p>{story(dream)}</p>
        </div>
        <div className="dream-actions">
          {choices.map((target) => (
            <button className="gold" key={target} onClick={() => touch(target)}>
              {names[target]}
            </button>
          ))}
          {step === 3 && (
            <button className="gold" onClick={close}>
              <MoonStar /> Ngủ ngon
            </button>
          )}
        </div>
      </footer>
    </dialog>
  )
}
