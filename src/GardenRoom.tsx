import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, useTransition } from "react"
import { coatOf } from "./coats"
import type { Pot, Sill } from "./garden"
import {
  beads,
  countDrops,
  currentPlot,
  displayPlant,
  flowers,
  gardenFor,
  plantSeed,
  pots,
  sillFor,
  water,
  type Bead,
  type Plot,
} from "./gardenGame"
import { drawGarden } from "./gardenArt"
import GardenPlant from "./GardenPlant"
import GardenGuest from "./GardenGuest"
import SillCharm from "./SillCharm"
import { Check, Droplets, X } from "./icons"
import { Scene } from "./scenes"
import { CatImage, useGame } from "./shared"
import "./garden.css"

const GardenLetter = lazy(() => import("./GardenLetter"))

function Dew() {
  return (
    <svg aria-hidden viewBox="0 0 32 36" shapeRendering="crispEdges">
      <path fill="#254f68" d="M14 0h4v5h2v4h3v4h3v4h2v11h-2v3h-3v2H9v-2H6v-3H4V17h2v-4h3V9h3V5h2z" />
      <path fill="#3089cd" d="M15 5h2v3h2v4h3v4h2v3h2v8h-2v2h-3v2H11v-2H8v-2H6v-8h2v-3h2v-4h3V8h2z" />
      <path fill="#58dbf3" d="M15 6h2v4h2v4h3v5h2v6h-3v2H10v-2H8v-7h3v-4h2v-4h2z" />
      <path fill="#fff" d="M13 14h3v4h-2v4h-4v-4h3zM17 24h4v2h-4zM26 3h2v3h3v2h-3v3h-2V8h-3V6h3z" />
    </svg>
  )
}

const potIds = Object.keys(pots) as Pot[]
const positions = ["bên trái", "ở giữa", "bên phải"]
const sniff = { gesture: "sniff" } as const

function Bed({ plot, sill }: { plot: Plot; sill?: Sill }) {
  const { g, update, meow, close } = useGame()
  const { stage, plant, flower } = plot
  const kind = flowers[flower]
  const [pot, setPot] = useState<Pot>("peach")
  const [reaction, react] = useState<{ drop?: Bead }>()
  useEffect(() => {
    if (!reaction) return
    const id = window.setTimeout(() => react(undefined), 1250)
    return () => window.clearTimeout(id)
  }, [reaction])
  const mask = plant?.drops ?? 0
  const thirsty = stage === "soil" || stage === "bud"
  const next = beads.find((b) => !(mask & b))
  function tend(drop?: Bead) {
    if (stage === "seed") {
      update((s) => plantSeed(s, flower, pot))
      react({})
      meow("normal")
    } else if (drop && thirsty) {
      update((s) => water(s, flower, stage, drop))
      react({ drop })
      if (countDrops(mask) === 2) meow("happy")
    } else {
      react({})
      meow("happy")
    }
  }
  const title = {
    seed: "Hạt sao · " + kind.source,
    soil: "Hạt vừa gieo",
    sprout: "Mầm đầu tiên",
    bud: "Nụ hoa thức giấc",
    bloom: kind.name,
  }[stage]
  const note = {
    seed: "Bé nhặt được hạt sao trên bậu cửa. Chọn chậu để gieo nhé!",
    soil: "Chạm ba giọt sương trên lá để cùng bé tưới hạt.",
    sprout: "Bé canh mầm nhỏ rồi. Từ ngày mai, mình tưới cho nụ nở nhé!",
    bud: "Nụ hoa đang hé. Hứng thêm ba giọt sương cho hoa nở nào!",
    bloom: kind.note,
  }[stage]

  return (
    <>
      <div className="garden-world" data-stage={stage}>
        <Scene draw={drawGarden} />
        {sill && <SillCharm item={sill} />}
        {thirsty &&
          beads.map(
            (drop, i) =>
              !(mask & drop) && (
                <button
                  className={"dew bead-" + drop}
                  key={drop}
                  aria-label={"Giọt sương " + positions[i]}
                  onClick={() => tend(drop)}
                >
                  <Dew />
                </button>
              ),
          )}
        {reaction?.drop && (
          <span key={reaction.drop} aria-hidden className={"dew pouring bead-" + reaction.drop}>
            <Dew />
          </span>
        )}
        <button
          className="garden-cat"
          aria-label={"Vuốt ve " + g.cat!.name}
          onClick={() => {
            react({})
            meow("happy")
          }}
        >
          <CatImage
            animated
            coat={coatOf(g.cat!)}
            pose={reaction?.drop && thirsty ? "bat" : reaction ? "happy" : "normal"}
            reaction={reaction && !reaction.drop ? sniff : undefined}
          />
        </button>
        <button
          key={stage}
          className="garden-plant"
          aria-label={stage === "seed" ? "Gieo vào chậu" : thirsty ? "Tưới cây" : "Cùng bé ngắm cây"}
          onClick={() => tend(thirsty ? next : undefined)}
        >
          <GardenPlant plot={plot} preview={pot} />
          {stage === "seed" && (
            <span aria-hidden className="pollen">
              <i />
              <i />
              <i />
            </span>
          )}
        </button>
      </div>
      <footer className="box">
        <div role="status" aria-atomic="true">
          <h3>
            {title}
            {thirsty && (
              <span className="dew-meter" aria-label={countDrops(mask) + "/3 giọt sương"}>
                {beads.map((drop, i) => (
                  <Droplets key={drop} size={19} className={i < countDrops(mask) ? "filled" : ""} />
                ))}
              </span>
            )}
          </h3>
          <p>{note}</p>
        </div>
        {stage === "seed" && (
          <div className="pot-list" role="group" aria-label="Chọn chậu">
            {potIds.map((id) => (
              <button
                key={id}
                className={"soft pot-" + id}
                aria-label={"Chậu " + pots[id]}
                aria-pressed={pot === id}
                onClick={() => setPot(id)}
              >
                <i>{pot === id && <Check size={15} />}</i>
                {pots[id]}
              </button>
            ))}
          </div>
        )}
        {stage === "seed" ? (
          <button className="gold" onClick={() => tend()}>
            Gieo hạt
          </button>
        ) : thirsty ? (
          <button className="gold" onClick={() => tend(next)}>
            <Droplets /> Hứng sương · {countDrops(mask)}/3
          </button>
        ) : (
          <button className="gold" onClick={close}>
            Về với bé
          </button>
        )}
      </footer>
    </>
  )
}

export default function GardenRoom() {
  const { g, update, close, back } = useGame()
  const plots = gardenFor(g)
  const hasPhoto = plots.some((p) => p.plant?.visit?.photo)
  const sill = sillFor(g.cat!, plots)
  const [reading, read] = useState(false)
  const [opening, start] = useTransition()
  const plot =
    plots.find((p) => p.stage === "seed" && p.flower === g.cat?.garden?.preview) ??
    currentPlot(g.cat!, plots)
  const ref = useRef<HTMLDialogElement>(null)
  const title = useRef<HTMLHeadingElement>(null)
  useLayoutEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    title.current?.focus({ preventScroll: true })
    return () => dialog.close()
  }, [])
  return (
    <dialog
      ref={ref}
      className="garden"
      aria-labelledby="garden-title"
      onCancel={(e) => {
        e.preventDefault()
        back()
      }}
    >
      <header>
        {hasPhoto && (
          <button
            className={"garden-envelope round " + (sill ? "" : "gold")}
            aria-label="Thư mời từ khu vườn"
            title="Thư mời từ khu vườn"
            disabled={opening}
            onClick={() => start(() => read(true))}
          >
            <svg aria-hidden width="28" height="24" viewBox="0 0 28 24" shapeRendering="crispEdges">
              <path fill="currentColor" d="M2 3h24v18H2z" />
              <path fill="#fffdf0" d="M4 5h20v14H4z" />
              <path fill="#b4774a" d="M4 6h3v2h3v2h8V8h3V6h3v2h-2v2h-3v2H9v-2H6V8H4z" />
              <path fill="#d74952" d="M9 10h4v2h2v-2h4v4h-2v2h-2v2h-2v-2h-2v-2H9z" />
            </svg>
          </button>
        )}
        <h2 id="garden-title" tabIndex={-1} ref={title}>
          Vườn sao bên cửa sổ
        </h2>
        <button className="round" aria-label="Đóng" onClick={close}>
          <X />
        </button>
        {plots.length > 1 && (
          <div className="garden-plots" role="group" aria-label="Chọn giấc mơ">
            {plots.map((p) => (
              <button
                className={p.flower === plot.flower ? "gold" : "soft"}
                key={p.flower}
                aria-pressed={p.flower === plot.flower}
                onClick={() => update((s) => displayPlant(s, p.flower, true))}
              >
                {flowers[p.flower].source}
                {p.stage === "seed" && <span aria-hidden>✦</span>}
              </button>
            ))}
          </div>
        )}
      </header>
      {plot.stage === "bloom" ? (
        <GardenGuest key={plot.flower} plot={plot} sill={sill} />
      ) : (
        <Bed key={plot.flower} plot={plot} sill={sill} />
      )}
      <Suspense fallback={null}>
        {reading && hasPhoto && <GardenLetter plots={plots} sill={sill} dismiss={() => read(false)} />}
      </Suspense>
    </dialog>
  )
}
