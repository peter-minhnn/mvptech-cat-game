import { useCallback, useEffect, useMemo, useRef, useState, type RefObject } from "react"
import { coatOf } from "./coats"
import { Gift, PawPrint, Heart, X } from "./icons"
import { useGame } from "./shared"
import type { Mail, PawInk } from "./postcard"
import { clues, colors, findPrint, gifts, printInk, routes, spots, unwrap, type Hideout } from "./trail"
import { trailLayout } from "./trailPath"
import { useTrailCat, type Journey } from "./useTrailCat"
import TrailGift from "./TrailGift"
import "./trail.css"

type Props = { stage: RefObject<HTMLCanvasElement | null>; width: number; mail: Mail; ink: PawInk }
export default function TrailRoom({ stage, width, mail, ink }: Props) {
  const { g, meow, close, back, update } = useGame()
  const cat = g.cat!
  const coat = coatOf(cat)
  const area = useRef<HTMLElement>(null)
  const [journey, walk] = useState<Journey>()
  const [hint, showHint] = useState(false)
  const [miss, setMiss] = useState<Hideout>()
  // Replay follows the prints backwards. It never changes the original gift or journal.
  const [replay, practice] = useState<number>()
  const route = replay === undefined ? routes[ink] : [...routes[ink]].reverse()
  const step = replay ?? mail.step
  const opened = replay === undefined && !!mail.giftDay
  const packed = step === 3 && !journey
  const target = route[step]
  const rest = step < 3 ? route[step - 1] : undefined
  const { home, targets, at } = trailLayout(width)
  const arrived = useCallback(() => walk(undefined), [])
  const action = useMemo(
    () => ({ visit: journey, sniff: hint ? target : undefined, celebrate: opened }),
    [journey, hint, target, opened],
  )
  useTrailCat(stage, coat, width, g.motion, rest, action, arrived)
  useEffect(() => {
    area.current?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && !e.repeat) {
        e.preventDefault()
        back()
      }
    }
    window.addEventListener("keydown", escape)
    return () => window.removeEventListener("keydown", escape)
  }, [back])

  function choose(place: Hideout) {
    if (journey || packed) return
    if (place !== target) {
      showHint(!!miss || hint)
      setMiss(place)
      meow("normal")
      return
    }
    if (replay === undefined) {
      let ok = false
      update((s) => {
        ok = findPrint(s, step, place)
      })
      if (!ok) return
    } else practice(step + 1)
    setMiss(undefined)
    showHint(false)
    walk({ from: rest, to: place, parcel: step === 2 ? ink : undefined })
    meow("happy")
  }
  function openGift() {
    if (!packed || opened) return
    if (replay === undefined) update(unwrap)
    else practice(undefined)
    meow("happy")
  }
  const gift = gifts[ink]
  const note = journey
    ? clues[journey.to].found
    : opened
      ? gift.note
      : packed
        ? "Bé tha về một gói nhỏ có nơ vàng!"
        : hint
          ? "Bé đánh hơi thấy mùi của Mực ở " + clues[target].label.toLowerCase() + "!"
          : miss
            ? printInk(miss, route, step, ink) !== ink
              ? "Khác màu rồi. Thử dấu " + colors[ink].toLowerCase() + " nhé!"
              : "Đúng màu rồi! Thử dấu còn lại nhé."
            : clues[target].riddle
  return (
    <section
      ref={area}
      tabIndex={-1}
      aria-label="Theo dấu chân Mực"
      className={"trail-stage " + ink}
      data-step={step}
      aria-busy={!!journey}
    >
      <button type="button" className="round trail-exit" onClick={close} aria-label="Đóng">
        <X />
      </button>
      <div className="box trail-top">
        <h2>Theo dấu chân Mực</h2>
        <div className="trail-chain" aria-label={"Đã tìm " + step + "/3 dấu chân"}>
          {[0, 1, 2].map((i) => (
            <PawPrint key={i} className={step > i ? "marked" : ""} />
          ))}
          <Gift fill={packed ? "#ffce49" : "#e9dac7"} />
        </div>
      </div>
      {!journey && !packed && (
        <>
          {hint && (
            <div aria-hidden className="scent">
              {[1, 2, 3, 4, 5].map((i) => {
                const from = at(rest),
                  to = targets[target].pin
                const f = i / 6
                const dx = to.x - from.x,
                  dy = to.y - from.y
                return (
                  <PawPrint
                    key={i}
                    style={{
                      left: ((from.x + dx * f) / width) * 100 + "%",
                      top: ((from.y - 8 + (dy + 8) * f - 12 * Math.sin(f * Math.PI)) / 270) * 100 + "%",
                      rotate: Math.atan2(dx, -dy) + "rad",
                      animationDelay: i * 80 + "ms",
                    }}
                  />
                )
              })}
            </div>
          )}
          {spots
            .filter((place) => !route.slice(0, step).includes(place))
            .map((place) => {
              const color = printInk(place, route, step, ink)
              const { pin } = targets[place]
              const label = clues[place].label + " · " + colors[color]
              return (
                <button
                  type="button"
                  className={
                    "print-spot " +
                    color +
                    (hint && place === target ? " pointed" : "") +
                    (miss === place ? " missed" : "")
                  }
                  key={place}
                  aria-label={label}
                  title={label}
                  onClick={() => choose(place)}
                  style={{ left: (pin.x / width) * 100 + "%", top: (pin.y / 270) * 100 + "%" }}
                >
                  <span>
                    <PawPrint />
                  </span>
                </button>
              )
            })}
        </>
      )}
      {packed && (
        <div
          className={"trail-gift" + (opened ? " opened" : "")}
          style={{
            width: (home.size / 2 / width) * 100 + "%",
            bottom: ((270 - home.y + home.size * 0.03) / 270) * 100 + "%",
          }}
        >
          {opened ? (
            <>
              <TrailGift color={ink} coat={coat} />
              <Heart fill="#ee5e65" />
              <Heart fill="#ee5e65" />
            </>
          ) : (
            <button aria-label="Gỡ nơ vàng" onClick={openGift}>
              <TrailGift color={ink} coat={coat} wrapped />
            </button>
          )}
        </div>
      )}
      <footer className="trail-footer box">
        <div role="status" aria-live="polite" aria-atomic="true">
          <b>
            {packed ? (
              opened ? (
                gift.name
              ) : (
                "Quà của Mực"
              )
            ) : (
              <>
                <PawPrint size={18} /> {colors[ink]} · Dấu {journey ? step : step + 1}/3
              </>
            )}
          </b>
          <p>{note}</p>
        </div>
        {opened ? (
          <div className="actions">
            <button className="soft" onClick={() => practice(0)}>
              Tìm lại
            </button>
            <button className="gold" onClick={close}>
              Về với bé
            </button>
          </div>
        ) : packed ? (
          <button className="gold" onClick={openGift}>
            <Gift /> Mở quà
          </button>
        ) : (
          <button
            className="gold"
            disabled={!!journey}
            aria-pressed={hint}
            onClick={() => {
              showHint(!hint)
              setMiss(undefined)
              if (!hint) meow("normal")
            }}
          >
            {hint ? "Xem câu đố" : "Đánh hơi"}
          </button>
        )}
      </footer>
    </section>
  )
}
