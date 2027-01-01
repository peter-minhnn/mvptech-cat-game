import type { Coat } from "./coats"
import type { Look } from "./houseState"
import { catFrame, drawCat, paintModel, sameFrame, type Gesture, type Pose } from "./pixels"
import { dirtyCoat } from "./careFace"
import { meowTime, type Voice } from "./audio"
import { createContext, useContext, useRef, useEffect, type ReactNode, type RefObject } from "react"
import { ChevronLeft, X, PawPrint, Coins } from "./icons"
import { age, type Game } from "./game"
import { growth } from "./houseState"

import type { Panel } from "./save"
export type { Panel } from "./save"
export type Context = {
  g: Game
  checkAction?: ReactNode
  update: (fn: (s: Game) => void) => void
  notify: (text: string) => void
  open: (p: Panel) => void
  back: () => void
  close: () => void
  panel: Panel
  preparing: boolean
  meow: (voice?: Voice) => void
  step: (days?: number) => void
  toggleTrial: () => boolean
}
export const AppContext = createContext<Context>(null!)
export const useGame = () => useContext(AppContext)
export const PropPainter = createContext<((name: string) => string | undefined) | undefined>(
  undefined,
)
type Painter = typeof import("./model/portraits").roomPainter & {
  Home: typeof import("./Home").Home
  Panels: typeof import("./Home").Panels
  ModelLayer: typeof import("./model/ModelLayer").default
  Contact: typeof import("./model/Contact").default
  FloorYarn: typeof import("./model/FloorYarn").default
  yarnRoute: typeof import("./model/curiosity").yarnRoute
  sets: typeof import("./model/sets")
  MomentStage: typeof import("./model/MomentStage").default
}
export const RoomPainter = createContext<Painter | undefined>(undefined)
export function useSets() {
  const painter = useContext(RoomPainter)
  return paintModel && painter?.sets
}
export function useMomentStage() {
  const painter = useContext(RoomPainter)
  return paintModel && painter?.MomentStage
}

export function CatImage({
  coat,
  accessory,
  sleep = false,
  pose,
  gift,
  size,
  className = "",
  animated = false,
  signs,
  reaction,
  follow,
  gaze,
  stage,
  own,
  maturity,
}: {
  coat: Coat
  accessory?: Look | "muc" | "va"
  sleep?: boolean
  pose?: Pose
  gift?: string
  size?: number
  className?: string
  animated?: boolean
  signs?: import("./careFace").FaceSigns
  reaction?: { gesture: Gesture }
  follow?: { current: { look: number; walkingUntil: number } }
  gaze?: { x: number; y: number }
  stage?: RefObject<HTMLCanvasElement | null>
  own?: boolean
  maturity?: number
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const { g } = useGame()
  const years = maturity ?? (own ? growth(age(g)) : 1)
  const dusty = !!(own && g.cat && dirtyCoat(g.cat))
  const state = sleep ? "sleeping" : (pose ?? "normal")
  useEffect(() => {
    // While playing, the round clock drives this very same canvas.
    if (stage) return
    const ctx = canvas.current!.getContext("2d")!
    const density = ctx.canvas.width / 112
    ctx.setTransform(density, 0, 0, density, 0, 0)
    let previous: ReturnType<typeof catFrame> | undefined
    let lastPose: Pose | undefined
    const paint = (
      ms = reaction?.gesture === "tray" ? 2800 : reaction ? 400 : 0,
      meow = -1,
      now?: number,
    ) => {
      const tracking = follow?.current
      const pose = tracking && tracking.walkingUntil > performance.now() ? "walking" : state
      const frame = catFrame(pose, ms, meow, reaction?.gesture, signs)
      frame.dusty ||= dusty
      if (tracking?.look && pose !== "walking") frame.look = tracking.look
      if (gaze) {
        frame.look = gaze.x
        frame.lookY = gaze.y
      }
      if (now === undefined && lastPose === pose && sameFrame(previous, frame)) return
      if (lastPose !== pose)
        ctx.canvas.classList.toggle("chasing", !!tracking && pose === "walking")
      lastPose = pose
      previous = frame
      drawCat(ctx, coat, pose, frame, gift, accessory, years, now)
    }
    if (!animated || !g.motion) return paint()
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const start = performance.now()
    let id = 0,
      timer = 0
    const animate = (now: number): void => {
      if (!paintModel) return sync()
      paint(Math.max(0, now - start), meowTime(), now)
      id = requestAnimationFrame(animate)
    }
    const stop = () => {
      clearInterval(timer)
      cancelAnimationFrame(id)
    }
    const sync = () => {
      stop()
      if (document.hidden) return
      if (reduced.matches) return paint()
      if (paintModel && ctx.canvas.closest("dialog")) return animate(performance.now())
      const tick = () => paint(performance.now() - start, meowTime())
      tick()
      timer = window.setInterval(tick, 100)
    }
    sync()
    reduced.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      stop()
      reduced.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [
    coat,
    state,
    gift,
    animated,
    g.motion,
    follow,
    gaze?.x,
    gaze?.y,
    stage,
    reaction,
    accessory,
    years,
    dusty,
    signs?.dusty,
    signs?.tired,
    signs?.concern,
    signs?.full,
  ])
  return (
    <canvas
      ref={stage ?? canvas}
      width={paintModel ? 224 : 112}
      height={paintModel ? 224 : 112}
      aria-hidden
      className={"cat-art " + state + " " + className}
      style={{ width: size }}
    />
  )
}
export function Money({ amount }: { amount: number }) {
  return (
    <span className="money">
      <Coins size={21} fill="#ffcc54" />
      {amount} xu
    </span>
  )
}
export function Sheet({
  title,
  children,
  wide = false,
  lock = false,
}: {
  title: string
  children: ReactNode
  wide?: boolean
  lock?: boolean
}) {
  const { back, close, panel, checkAction } = useGame()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    el.scrollTop = 0
    // Mobile keyboards can shrink only the visual viewport, leaving dvh unchanged.
    const viewport = window.visualViewport
    const fit = () => {
      const inset =
        viewport && viewport.scale === 1
          ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
          : 0
      el.style.setProperty("--keyboard", inset + "px")
    }
    fit()
    viewport?.addEventListener("resize", fit)
    viewport?.addEventListener("scroll", fit)
    return () => {
      viewport?.removeEventListener("resize", fit)
      viewport?.removeEventListener("scroll", fit)
      el.close()
    }
  }, [panel])
  return (
    <dialog
      ref={ref}
      data-panel={panel}
      aria-label={title}
      className={"sheet" + (wide ? " wide" : "")}
      onCancel={(e) => {
        e.preventDefault()
        if (!lock) back()
      }}
      onClick={(e) => {
        if (e.target === ref.current && !lock) back()
      }}
    >
      <div className="paper">
        {/* Give showModal a neutral first focus target without adding a Tab stop. */}
        <div className="sheet-title" tabIndex={-1}>
          {[
            "name",
            "sign",
            "coat",
            "shelter",
            "interview",
            "training",
            "rainPaw",
            "decor",
            "neighbors",
            "journey",
            "regulars",
            "recipes",
            "playdate",
            "outing",
            "fair",
            "postcard",
          ].includes(panel) && !lock ? (
            <button className="plain" aria-label="Trở lại" onClick={back}>
              <ChevronLeft />
            </button>
          ) : checkAction ? null : (
            <PawPrint className="accent" size={25} />
          )}
          {checkAction}
          <h2>{title}</h2>
          {!lock ? (
            <button className="plain" aria-label="Đóng" onClick={close}>
              <X />
            </button>
          ) : (
            <span />
          )}
        </div>
        {children}
      </div>
    </dialog>
  )
}
export function Line({
  title,
  note,
  children,
}: {
  title: ReactNode
  note?: ReactNode
  children?: ReactNode
}) {
  return (
    <div className="line">
      <div>
        <b>{title}</b>
        {note && <small>{note}</small>}
      </div>
      {children}
    </div>
  )
}
export function Actions({ children }: { children: ReactNode }) {
  return <footer className="actions">{children}</footer>
}
