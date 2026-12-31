import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react"
import { coatOf, type Coat } from "./coats"
import type { Trip } from "./guestBook"
import { Camera, Check, Heart, PawPrint } from "./icons"
import PackGift, { GiftArt } from "./PackGift"
import { patrons } from "./regulars"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import { drawCurtain, drawVisit } from "./visitArt"
import { discover, giftNames, packGift, thanks, visits } from "./visitGame"
import VisitPrint from "./VisitPrint"
import "./outing.css"

type HuntProps = { job: number; coat: Coat; trip: Trip; replay: boolean; onPrint: () => void }

function Curtains({ active }: { active: boolean }) {
  const rail = useRef<HTMLSpanElement>(null)
  const pull = useRef<{ id: number; start: number; travel: number } | null>(null)
  useLayoutEffect(() => {
    for (const part of rail.current!.querySelectorAll("canvas")) drawCurtain(part.getContext("2d")!)
  }, [])

  function release(e: PointerEvent<HTMLSpanElement>) {
    const drag = pull.current
    if (!drag || drag.id !== e.pointerId) return
    pull.current = null
    const el = e.currentTarget
    el.removeAttribute("data-held")
    el.style.removeProperty("--pull")
    // Touch browsers can suppress the click after a swipe.
    if (e.type === "pointerup" && Math.abs(e.clientX - drag.start) >= drag.travel * 0.55)
      el.closest("button")!.click()
  }

  return (
    <span
      className="outing-curtains"
      ref={rail}
      aria-hidden
      data-active={active}
      onPointerDown={(e) => {
        if (!active || !e.isPrimary || e.button !== 0) return
        const el = e.currentTarget
        el.setPointerCapture(e.pointerId)
        el.setAttribute("data-held", "")
        pull.current = { id: e.pointerId, start: e.clientX, travel: el.clientWidth * 0.25 }
      }}
      onPointerMove={(e) => {
        const drag = pull.current
        if (!drag || drag.id !== e.pointerId) return
        const fraction = Math.min(1, Math.abs(e.clientX - drag.start) / drag.travel)
        e.currentTarget.style.setProperty("--pull", ((fraction * 12) / 28) * 100 + "%")
      }}
      onPointerUp={release}
      onPointerCancel={release}
      onLostPointerCapture={release}
    >
      <canvas width={28} height={46} />
      <canvas width={28} height={46} />
    </span>
  )
}

function Hunt({ job, coat, trip, replay, onPrint }: HuntProps) {
  const { g, update, meow, close } = useGame()
  const { spots, clues, ending } = visits[job]
  const [practice, setPractice] = useState(0)
  const step = replay ? practice : trip.step
  const [miss, setMiss] = useState<number>()
  const [hint, setHint] = useState(false)
  const [walking, setWalking] = useState<"left" | "right" | "hop">()
  const room = useRef<HTMLCanvasElement>(null)
  const done = step === clues.length
  const spot = step ? clues[step - 1][0] : 1
  const next = clues[step]?.[0]
  const host = patrons[job]

  useLayoutEffect(() => {
    drawVisit(room.current!.getContext("2d")!, job, step, true)
  }, [job, step])

  // Only swap the paw poses during a short walk. CSS moves both cats as a pair.
  useEffect(() => {
    if (!walking) return
    const settle = () => setWalking(undefined)
    const id = window.setTimeout(settle, 410)
    document.addEventListener("visibilitychange", settle)
    return () => {
      window.clearTimeout(id)
      document.removeEventListener("visibilitychange", settle)
    }
  }, [step, walking])

  function search(index: number) {
    if (index !== next) {
      setMiss(index)
      return
    }
    setMiss(undefined)
    setHint(false)
    if (g.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      setWalking(index < spot ? "left" : index > spot ? "right" : "hop")
    if (replay) setPractice(step + 1)
    else update((s) => discover(s, index))
    if (step + 1 === clues.length) meow("happy")
  }

  const moving = walking && walking !== "hop"
  const pose = moving ? "walking" : done ? "happy" : walking ? "pounce" : "normal"
  return (
    <>
      <div className="outing" data-step={step}>
        <div className="outing-stage">
          <canvas ref={room} aria-hidden width={240} height={144} />
          <div className="outing-pair" data-position={spot} data-walk={walking} aria-hidden>
            <CatImage coat={coat} pose={pose} animated={!!moving} />
            <CatImage coat={host.coat} pose={pose} animated={!!moving} />
            {step === 0 && (
              <span data-offer={trip.gift}>
                <GiftArt gift={trip.gift} />
              </span>
            )}
            {done && <Heart fill="#e45650" />}
          </div>
          <div className="outing-spots" role="group" aria-label="Tìm trong phòng">
            {spots.map((name, index) => {
              const found = clues.slice(0, step).some(([i]) => i === index)
              return (
                <button
                  key={name}
                  aria-label={name}
                  disabled={found}
                  data-point={hint && index === next ? "" : undefined}
                  data-miss={miss === index ? "" : undefined}
                  onClick={() => search(index)}
                >
                  {job === 3 && index === 0 && <Curtains active={step === 1} />}
                  {found && <Check />}
                </button>
              )
            })}
          </div>
        </div>
        <div className="outing-notes">
          <div className="outing-progress">
            <span>
              <GiftArt gift={trip.gift} /> {giftNames[trip.gift]}
            </span>
            <span aria-label={step + "/3 manh mối"}>
              {clues.map((_, i) => (
                <PawPrint key={i} size={21} color={i < step ? "#ab403c" : "#ccb997"} />
              ))}
              {step}/3
            </span>
          </div>
          <div role="status" className="outing-clue">
            {done ? (
              <p>{ending}</p>
            ) : (
              <>
                <p>{clues[step][1]}</p>
                <small className={miss !== undefined || hint ? "accent" : ""}>
                  {hint
                    ? "Chạm vào " + spots[next].toLowerCase() + " nhé!"
                    : miss !== undefined
                      ? "Chưa thấy ở đây. Thử chỗ khác nhé!"
                      : step === 0
                        ? host.name + " " + thanks[trip.gift]
                        : "Hai bé đã tìm thấy " + spots[spot].toLowerCase() + "."}
                </small>
              </>
            )}
          </div>
        </div>
      </div>
      <Actions>
        <button className="soft" onClick={close}>
          Về phòng
        </button>
        {done ? (
          <button className="gold" onClick={onPrint}>
            <Camera size={20} /> Xem ảnh
          </button>
        ) : (
          <button className="gold" aria-pressed={hint} onClick={() => setHint(!hint)}>
            {hint ? "Ẩn gợi ý" : "Gợi ý"}
          </button>
        )}
      </Actions>
    </>
  )
}

export default function Outing() {
  const { g, update, close } = useGame()
  const cat = g.cat!
  const book = cat.regulars!
  const job = book.invited!
  const { trip } = book.visits.find((v) => v.job === job)!
  const name = patrons[job].name
  const [view, change] = useState<"play" | "photo" | "replay">(trip?.day ? "photo" : "play")

  return (
    <Sheet title={trip ? "Nhà của " + name : "Thư của " + name}>
      {!trip ? (
        <PackGift
          job={job}
          letter={visits[job].letter}
          onPack={(gift) => update((s) => packGift(s, gift))}
        />
      ) : view === "photo" ? (
        <>
          <VisitPrint cat={cat} job={job} />
          <Actions>
            <button className="soft" onClick={() => change("replay")}>
              Chơi lại
            </button>
            <button className="gold" onClick={close}>
              Về phòng
            </button>
          </Actions>
        </>
      ) : (
        <Hunt
          job={job}
          coat={trip.coat ?? coatOf(cat)}
          trip={trip}
          replay={view === "replay"}
          onPrint={() => change("photo")}
        />
      )}
    </Sheet>
  )
}
