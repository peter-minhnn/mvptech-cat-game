import { catFrame, drawCat, type Pose } from "./pixels"
import { meowTime, type Voice } from "./audio"
import { createContext, useContext, useRef, useEffect, type ReactNode } from "react"
import { ChevronLeft, X, PawPrint, Coins } from "./icons"
import type { Game } from "./game"

export type Panel =
  | "settings"
  | "intro"
  | "choose"
  | "name"
  | "sign"
  | "promise"
  | "work"
  | "shop"
  | "book"
  | "heart"
  | "vet"
  | "sitter"
  | "leave"
  | "interview"
  | "shelter"
  | "album"
  | "food"
  | "brush"
  | "clean"
  | "play"
  | "sleep"
  | "report"
  | "story"
  | "help"
  | "tomorrow"
  | "newday"
export type Context = {
  g: Game
  update: (fn: (s: Game) => void) => void
  notify: (text: string) => void
  open: (p: Panel) => void
  back: () => void
  close: () => void
  panel: Panel
  meow: (voice?: Voice) => void
  step: () => void
}
export const AppContext = createContext<Context>(null!)
export const useGame = () => useContext(AppContext)

export function CatImage({
  origin,
  sleep = false,
  pose,
  gift,
  size,
  className = "",
  animated = false,
}: {
  origin: number
  sleep?: boolean
  pose?: Pose
  gift?: string
  size?: number
  className?: string
  animated?: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const { g } = useGame()
  const state = sleep ? "sleeping" : (pose ?? "normal")
  useEffect(() => {
    const ctx = canvas.current!.getContext("2d")!
    const paint = (ms = 0, meow = -1) => drawCat(ctx, origin, state, catFrame(state, ms, meow), gift)
    if (!animated || !g.motion) return paint()
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    const start = performance.now()
    const animate = () => paint(performance.now() - start, meowTime())
    let id: number | undefined
    const sync = () => {
      clearInterval(id)
      if (document.hidden) return
      if (reduced.matches) return paint()
      animate()
      id = window.setInterval(animate, 100)
    }
    sync()
    reduced.addEventListener("change", sync)
    document.addEventListener("visibilitychange", sync)
    return () => {
      clearInterval(id)
      reduced.removeEventListener("change", sync)
      document.removeEventListener("visibilitychange", sync)
    }
  }, [origin, state, gift, animated, g.motion])
  return (
    <canvas
      ref={canvas}
      width={112}
      height={112}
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
  const { back, close, panel } = useGame()
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const el = ref.current!
    el.showModal()
    el.scrollTop = 0
    return () => el.close()
  }, [panel])
  return (
    <dialog
      ref={ref}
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
        <div className="sheet-title">
          {["name", "sign", "shelter", "interview"].includes(panel) && !lock ? (
            <button className="plain" aria-label="Trở lại" onClick={back}>
              <ChevronLeft />
            </button>
          ) : (
            <PawPrint className="accent" size={25} />
          )}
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
  return <div className="actions">{children}</div>
}
