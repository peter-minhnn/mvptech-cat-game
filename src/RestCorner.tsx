import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { coatOf } from "./coats"
import { furnishings } from "./decor"
import { Piece } from "./DecorArt"
import { age, settle, type Bedding } from "./game"
import { pendingFloor } from "./floor"
import { personality, sky } from "./room"
import { Actions, CatImage, Sheet, useGame, useSets } from "./shared"
import { useCarry } from "./useCarry"
import { restRoom } from "./restArt"
import BeddingArt from "./BeddingArt"
import "./rest.css"

type Phase = "placing" | "walk" | "greet" | "still"
const sniff = { gesture: "sniff" } as const
const nuzzle = { gesture: "left" } as const
const paw = { gesture: "stroke" } as const

function Linen({
  item,
  chosen,
  place,
  miss,
}: {
  item: Bedding
  chosen?: Bedding
  place: (item: Bedding) => boolean
  miss: (item: Bedding) => void
}) {
  const blanket = item === "blanket"
  const hit = (x: number, y: number) =>
    blanket
      ? x > 0.57 && x < 0.97 && y > 0.35 && y < 0.71
      : x > 0.025 && x < 0.49 && y > 0.48 && y < 0.74
  const { handlers, moved } = useCarry(
    (x, y) => {
      if (hit(x, y)) return place(item)
      miss(item)
      return false
    },
    undefined,
    hit,
  )
  return (
    <button
      className={"linen " + item}
      aria-label={blanket ? "Khăn mềm" : "Gối bông"}
      disabled={!!chosen}
      aria-hidden={!!chosen}
      {...handlers}
      onClick={(e) => {
        if (!e.detail || !moved.current) place(item)
      }}
    >
      <BeddingArt item={item} />
    </button>
  )
}

export default function RestCorner() {
  const { g, update, meow, close, open } = useGame()
  const cat = g.cat!,
    { rug, basket } = furnishings(g)
  const chosen = cat.rest === "ready" ? undefined : (cat.rest ?? cat.nap)
  const trait = personality(cat)
  const [phase, setPhase] = useState<Phase>("still")
  const [miss, setMiss] = useState<Bedding>()
  const background = useRef<HTMLCanvasElement>(null)
  const day = age(g)
  const weather = sky(day, new Date().getHours())
  const sets = useSets()
  useLayoutEffect(() => {
    const ctx = background.current!.getContext("2d")!
    if (sets) sets.rest(ctx, weather)
    else restRoom(ctx, weather)
  }, [weather.light, weather.rain, sets])

  function place(item: Bedding) {
    let ok = false
    update((s) => {
      ok = settle(s, item)
    })
    if (ok) {
      meow("happy")
      if (g.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches) setPhase("placing")
    }
    return ok
  }
  // The choice is already saved. Reopening goes straight to the resting pose.
  useEffect(() => {
    if (phase === "still") return
    const reduce = matchMedia("(prefers-reduced-motion: reduce)")
    const stop = () => setPhase("still")
    if (reduce.matches || !g.motion) return stop()
    const id = window.setTimeout(
      () => {
        setPhase(phase === "placing" ? "walk" : phase === "walk" ? "greet" : "still")
      },
      phase === "placing" ? 300 : phase === "walk" ? (trait === "timid" ? 1350 : 1050) : 1000,
    )
    reduce.addEventListener("change", stop)
    return () => {
      clearTimeout(id)
      reduce.removeEventListener("change", stop)
    }
  }, [phase, g.motion, trait])

  const walking = phase === "walk",
    greeting = phase === "greet"
  const lying = !!chosen && phase === "still"
  const reaction = greeting
    ? trait === "close"
      ? nuzzle
      : trait === "playful"
        ? paw
        : sniff
    : undefined
  const greetingText = {
    timid: "Bé khẽ khịt mũi… rồi nhích thêm một chút.",
    close: "Bé dụi má vào tay bạn, mắt lim dim.",
    playful: "Hai chân bé giẫm giẫm, thử xem đã đủ êm chưa.",
    foodie: "Bé hít hà. Hình như vẫn còn mùi pate…",
  }
  const hint = !chosen
    ? miss === "blanket"
      ? "Kéo khăn sang giỏ bên phải nhé."
      : miss === "pillow"
        ? "Gối đặt trên thảm bên trái nhé."
        : "Kéo khăn vào giỏ hoặc đặt gối lên thảm."
    : lying
      ? chosen === "blanket"
        ? "Bé rúc vào khăn, chỉ còn đôi tai khẽ động."
        : "Bé gác má lên gối, thở đều bên bạn."
      : greeting
        ? greetingText[trait]
        : cat.name + " rón rén bước lại gần…"
  return (
    <Sheet title="Góc nghỉ của bé">
      <section className="rest-corner">
        <div className="rest-room" data-choice={chosen} data-phase={phase} data-trait={trait}>
          <canvas
            ref={background}
            className="rest-wall"
            width={sets ? 576 : 192}
            height={sets ? 384 : 128}
            aria-hidden
          />
          {weather.rain && <i className="rest-rain" aria-hidden />}
          <Piece id={rug} className="rest-rug" />
          <Piece id={basket} className="rest-bed" />
          <Linen item="blanket" chosen={chosen} place={place} miss={setMiss} />
          <Linen item="pillow" chosen={chosen} place={place} miss={setMiss} />
          <div className="rest-pet">
            <CatImage
              animated
              coat={coatOf(cat)}
              accessory={cat.house?.look}
              reaction={reaction}
              pose={
                walking
                  ? "walking"
                  : lying
                    ? "sleeping"
                    : greeting && trait === "playful"
                      ? "bat"
                      : greeting && trait === "close"
                        ? "happy"
                        : "normal"
              }
            />
          </div>
          {chosen === "blanket" && <Piece id={basket} front className="rest-bed lip" />}
          <i className="rest-pointer" aria-hidden />
        </div>
        <p role="status">{hint}</p>
      </section>
      <Actions>
        {chosen ? (
          <>
            {pendingFloor(cat) && (
              <button className="gold" onClick={() => open("floor")}>
                Dọn sàn
              </button>
            )}
            <button className={pendingFloor(cat) ? "soft" : "gold"} onClick={close}>
              Về phòng
            </button>
          </>
        ) : (
          <>
            <button className="soft" onClick={() => place("blanket")}>
              Trải khăn
            </button>
            <button className="soft" onClick={() => place("pillow")}>
              Đặt gối
            </button>
          </>
        )}
      </Actions>
    </Sheet>
  )
}
