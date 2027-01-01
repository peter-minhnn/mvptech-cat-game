import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { useCarry } from "./useCarry"
import { coatOf } from "./coats"
import { Pause, PawPrint } from "./icons"
import { patrons } from "./regulars"
import { Actions, CatImage, Sheet, useGame, useSets } from "./shared"
import { drawProp } from "./pixels"
import {
  bake,
  cakes,
  collectStall,
  deliver,
  flip,
  golden,
  mould,
  newCards,
  order,
  pour,
  poured,
  retryCake,
  stallPay,
} from "./stall"
import { scorched, type Stall } from "./stallState"
import { drawJug, drawStove, market } from "./stallArt"
import { drawCake, type Finish } from "./cakeArt"
import "./stall.css"

function Cake({ shape, finish = "golden" }: { shape: number; finish?: Finish }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const sets = useSets()
  useLayoutEffect(
    () => (sets?.pastry ?? drawCake)(ref.current!.getContext("2d")!, shape, finish),
    [shape, finish, sets],
  )
  return <canvas aria-hidden width={sets ? 144 : 48} height={sets ? 120 : 40} ref={ref} />
}

// Only save at changes of colour and when leaving the stove. The browser animates the gauge.
function useStove({ step, heat, served }: Stall) {
  const { update, g } = useGame()
  const [paused, pause] = useState(step === "bake")
  const start = useRef(0)
  const gauge = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    if (step !== "bake" || paused) return
    start.current = performance.now() - heat
    const save = (minimum = 0) => {
      const elapsed = Math.max(minimum, performance.now() - start.current)
      update((g) => {
        if (g.stall?.served === served) bake(g.stall, elapsed)
      })
    }
    const bar =
      g.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches
        ? gauge.current!.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
            duration: scorched,
            fill: "forwards",
          })
        : null
    if (bar) bar.currentTime = heat
    const timers = [poured, golden, scorched]
      .filter((t) => t > heat)
      .map((t) => window.setTimeout(() => save(t), t - heat))
    const stop = () => pause(true)
    const hide = () => {
      if (document.hidden) stop()
    }
    document.addEventListener("visibilitychange", hide)
    window.addEventListener("pagehide", stop)
    return () => {
      bar?.cancel()
      timers.forEach((t) => window.clearTimeout(t))
      document.removeEventListener("visibilitychange", hide)
      window.removeEventListener("pagehide", stop)
      save()
    }
    // heat is sampled on entry. Colour changes must not restart the clock.
  }, [step, paused, served, update, g.motion])
  return { paused, pause, gauge, elapsed: () => performance.now() - start.current }
}

export default function NightStall() {
  const sets = useSets()
  const scale = sets ? 2 : 1
  const { g, update, meow, notify, close } = useGame()
  const s = g.stall!,
    cat = g.cat!
  const { step, heat, served } = s
  const { paused, pause, gauge, elapsed } = useStove(s)
  const [sent, send] = useState<ReturnType<typeof order>>()
  const [hint, say] = useState("")
  const { side, shape } = sent ?? order(s)
  const guests = s.guests.map((id) => patrons[id])
  const name = guests[side].name
  const done = step === "done" && !sent
  const serving = step === "serve" && !paused
  const baking = step === "bake" && !paused
  const ready = heat >= golden
  const pouring = step === "bake" && heat < poured
  const background = useRef<HTMLCanvasElement>(null),
    stove = useRef<HTMLCanvasElement>(null),
    jug = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const scene = background.current!.getContext("2d")!
    const ctx = stove.current!.getContext("2d")!
    if (sets) {
      sets.festival(scene, true)
      sets.stove(ctx)
    } else {
      market(scene)
      ctx.save()
      ctx.translate(24, 1)
      drawStove(ctx)
      ctx.restore()
    }
    const pitcher = jug.current!.getContext("2d")!
    pitcher.setTransform(scale, 0, 0, scale, 0, 0)
    if (!drawProp(pitcher, "batter", 48, 48)) drawJug(pitcher)
  }, [scale, sets])
  useEffect(() => {
    if (!sent) return
    const timer = window.setTimeout(() => send(undefined), 950)
    return () => clearTimeout(timer)
  }, [sent])
  function act(fn: (s: Stall) => void) {
    say("")
    update((g) => {
      if (g.stall?.served === served && g.stall.step === step) fn(g.stall)
    })
  }
  function turn() {
    const time = elapsed()
    if (time < golden) return say("Chờ bánh vàng thêm chút nữa nhé!")
    act((s) => flip(s, time))
  }
  function serve(i: number) {
    if (i !== side) return say("Bánh này của " + name + " mà!")
    act((s) => deliver(s, i))
    send({ side, shape })
    meow("happy")
  }
  function cash() {
    const count = newCards(cat.regulars!, s.guests).length
    update(collectStall)
    close()
    notify(
      "+" + stallPay + " xu • " + (count ? count + " thẻ mới trong Nhật ký → Sổ bánh" : "Ca chợ đêm"),
    )
  }
  const { handlers, moved } = useCarry((x, y) => {
    if (x < 0 || x > 1 || y < 0 || y > 1) return false
    if (step === "pour" && Math.abs(x - 0.5) < 0.19 && y > 0.55) {
      act(pour)
      return true
    }
    if (serving && y < 0.62 && Math.abs(x - 0.5) > 0.12) {
      const guest = x < 0.5 ? 0 : 1
      serve(guest)
      return guest === side
    }
    return false
  })
  function instruction() {
    if (paused) return "Đã tạm nghỉ. Đổi việc sẽ bỏ ca này."
    if (sent)
      return (
        name +
        [
          " nhường " + cat.name + " chiếc đuôi cá giòn tan.",
          " giơ sao bánh lên đếm cùng sao trời.",
          " bẻ đôi trái tim, chia cho " + cat.name + " một nửa.",
        ][shape]
      )
    if (done) return "Giao đủ ba bánh! " + cat.name + " vẫn còn dính bột trên mũi."
    if (step === "burnt") return "Ôi, bánh cháy rồi! Làm lại chiếc này nhé."
    if (baking && ready) return "Vàng rồi! Lật bánh ngay nào!"
    if (hint) return hint
    if (step === "mould") return "Chọn khuôn " + cakes[shape] + " cho " + name + "."
    if (step === "pour") return "Kéo ca bột vào chảo hoặc chạm để rót."
    if (baking) return "Chờ bánh vàng rồi lật trước khi cháy."
    return "Kéo bánh tới " + name + " hoặc chạm vào bạn ấy."
  }

  const showCake = !sent && !done && step !== "mould"
  const finish =
    step === "burnt"
      ? "burnt"
      : step === "serve" || ready
        ? "golden"
        : step === "pour" || pouring
          ? "iron"
          : "raw"
  return (
    <Sheet title="Quầy bánh chợ đêm">
      <div className="stall" data-step={step}>
        <div className="stall-stage">
          <canvas ref={background} aria-hidden width={288 * scale} height={180 * scale} />
          {guests.map((guest, i) => (
            <button
              key={guest.name}
              className={"stall-guest " + (i ? "east" : "west")}
              aria-label={"Đưa bánh cho " + guest.name}
              disabled={!serving}
              onClick={() => serve(i)}
            >
              <CatImage coat={guest.coat} pose={done || sent?.side === i ? "happy" : "normal"} />
              {sent?.side === i && (
                <span className="received">
                  <Cake shape={shape} />
                </span>
              )}
              {!done && i === side && (
                <span className="order-bubble">
                  {sent ? <PawPrint size={22} /> : <Cake shape={shape} />}
                </span>
              )}
            </button>
          ))}
          <div className={"stall-cook" + (sent ? (side ? " to-east" : " to-west") : "")}>
            <CatImage
              coat={coatOf(cat)}
              animated={!paused}
              pose={
                sent
                  ? "walking"
                  : done
                    ? "happy"
                    : step === "burnt"
                      ? "sad"
                      : step === "serve"
                        ? "bat"
                        : "normal"
              }
            />
            {sent && <Cake shape={shape} />}
          </div>
          <canvas
            ref={stove}
            className="stall-stove"
            aria-hidden
            width={124 * scale}
            height={55 * scale}
          />
          <button
            className={"stall-pan " + finish}
            disabled={!baking && !serving}
            aria-label={serving ? "Kéo bánh đến khách" : "Chạm chảo để lật"}
            {...(serving ? handlers : {})}
            onClick={(e) => {
              if (baking) turn()
              else if (!e.detail || !moved.current) say("Chạm vào " + name + " để giao bánh nhé!")
            }}
          >
            {showCake && <Cake shape={shape} finish={finish} />}
          </button>
          <button
            className={"stall-jug" + (pouring && !paused ? " tipping" : "")}
            aria-label="Kéo ca bột vào chảo"
            disabled={step !== "pour" || paused}
            {...handlers}
            onClick={(e) => {
              if (!e.detail || !moved.current) act(pour)
            }}
          >
            <canvas aria-hidden ref={jug} width={48 * scale} height={48 * scale} />
          </button>
          {pouring && !paused && <span className="stall-stream" />}
        </div>
        <div className="stall-info">
          <div className="stall-score">
            <span>
              {[0, 1, 2].map((i) => (
                <PawPrint key={i} size={19} className={i < served ? "accent" : ""} />
              ))}
            </span>
            <b>{done ? "Xong ca" : name + " · Bánh " + cakes[shape]}</b>
            {!done && !paused && (
              <button
                className="plain"
                aria-label="Tạm nghỉ"
                disabled={!!sent}
                onClick={() => pause(true)}
              >
                <Pause size={20} />
              </button>
            )}
          </div>
          {step === "bake" && (
            <div
              className="stall-heat"
              aria-hidden
              style={{
                background:
                  "linear-gradient(to right,#ffe49b " +
                  (100 * golden) / scorched +
                  "%,#78be81 0 96%,#e0604c 0)",
              }}
            >
              <span ref={gauge} style={{ transform: "scaleX(" + heat / scorched + ")" }} />
            </div>
          )}
          <p role="status">{instruction()}</p>
        </div>
      </div>
      <Actions>
        {paused ? (
          <>
            <button
              className="soft"
              onClick={() =>
                update((g) => {
                  delete g.stall
                })
              }
            >
              Chọn việc khác
            </button>
            <button className="gold" onClick={() => pause(false)}>
              Tiếp tục
            </button>
          </>
        ) : sent ? (
          <button className="soft" disabled>
            Đã giao {served}/3
          </button>
        ) : done ? (
          <button className="gold" onClick={cash}>
            Nhận {stallPay} xu
          </button>
        ) : step === "mould" ? (
          cakes.map((label, i) => (
            <button
              key={i}
              className="soft"
              aria-label={"Khuôn " + label}
              onClick={() =>
                i === shape
                  ? act((s) => mould(s, i))
                  : say(name + " muốn bánh hình " + cakes[shape] + " cơ!")
              }
            >
              <Cake shape={i} />
              {label}
            </button>
          ))
        ) : step === "pour" ? (
          <button
            className="gold"
            onClick={() => {
              jug.current?.parentElement?.style.removeProperty("--release")
              act(pour)
            }}
          >
            Rót bột
          </button>
        ) : step === "burnt" ? (
          <button className="gold" onClick={() => act(retryCake)}>
            Nướng lại
          </button>
        ) : baking ? (
          <button className={ready ? "gold" : "soft"} onClick={turn}>
            Lật bánh
          </button>
        ) : (
          guests.map(({ name }, i) => (
            <button key={i} className="soft" onClick={() => serve(i)}>
              Giao cho {name}
            </button>
          ))
        )}
      </Actions>
    </Sheet>
  )
}
