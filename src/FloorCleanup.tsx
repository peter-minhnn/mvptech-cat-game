import { useContext, useLayoutEffect, useRef, useState } from "react"
import { coatOf } from "./coats"
import { cleanFloor, wipePrint } from "./floor"
import { corner, drawTool, type Tool } from "./floorArt"
import { FloorMark } from "./FloorMark"
import { PawPrint } from "./icons"
import { Actions, CatImage, RoomPainter, Sheet, useGame } from "./shared"
import { useCarry } from "./useCarry"
import { drawProp, modelSprite } from "./pixels"
import "./floorCleanup.css"

function Sprite({ tool }: { tool: Tool }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const k = modelSprite ? 3 : 1
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(k, 0, 0, k, 0, 0)
    const id = { bag: "bin", scoop: "litter", loaded: "litter-full", towel: "towel" }[tool]
    if (!drawProp(ctx, id, 40, 32, 0.88)) drawTool(ctx, tool)
  }, [tool, k])
  return <canvas className="cleanup-tool" ref={ref} width={40 * k} height={32 * k} aria-hidden />
}

// Share the same scene coordinates for hit testing, the ink and the wipe.
const tracks = [
  { left: 16, top: 80 },
  { left: 37, top: 64 },
  { left: 58, top: 76 },
]

function trackStyle(index: number) {
  const { left, top } = tracks[index]
  return { left: left + "%", top: top + "%" }
}

function Footprint() {
  if (!modelSprite) return <PawPrint />
  return (
    <svg viewBox="0 0 40 36" aria-hidden>
      <path fill="currentColor" d="M6 29C6 24 14 16 20 16S34 24 34 29Q34 35 25 33Q20 31 15 33Q6 35 6 29" />
      {[6, 15, 25, 34].map((x, i) => (
        <ellipse key={x} fill="currentColor" cx={x} cy={i === 0 || i === 3 ? 15 : 8} rx="3.9" ry="5.5" />
      ))}
    </svg>
  )
}

export default function FloorCleanup() {
  const { g, open, close, update, panel } = useGame()
  const c = g.cat!,
    f = c.floor!
  const sick = c.missed >= 3,
    sulking = c.missed === 2,
    dry = f.step === "done"
  const prints = f.prints
  const trailing = dry && !!prints?.length
  const drawer = f.spot === "drawer",
    wet = f.kind === "pee",
    bag = f.step === "bag",
    fresh = f.step === "fresh"
  const tool = bag ? "loaded" : fresh && !wet ? "scoop" : "towel"
  const label = bag
    ? "Cho vào túi"
    : fresh
      ? wet
        ? "Thấm bằng khăn"
        : "Hốt phân"
      : wet
        ? "Lau khô"
        : "Lau sàn"
  function after() {
    if (sick) return "Bé vẫn mệt. Đưa bé đi khám nhé, có thể trả dần."
    if (sulking) return "Dỗ bé bằng pate rồi để bé nghỉ một lát nhé."
    if (trailing) return "Bé vừa rón rén về thảm. Kéo khăn hoặc chạm từng dấu để lau."
    if (!c.tasks.includes("litter")) return "Giờ mình dọn khay để lần sau bé có chỗ sạch nhé!"
    if (!prints) return "Bé rúc vào thảm, khẽ chớp mắt với bạn."
    return drawer
      ? "Bé giữ góc khăn, nhất quyết không cho bạn cất."
      : "Bé chìa chân ra khoe đệm thịt đã khô."
  }
  const hint = bag
    ? "Kéo xẻng tới miệng túi xanh."
    : fresh
      ? wet
        ? "Kéo khăn lên vũng tè để thấm nước."
        : "Kéo xẻng tới chỗ bé vừa đi ngoài."
      : "Kéo khăn qua vệt ẩm để lau sạch sàn."
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const target = useRef<HTMLButtonElement>(null)
  const [miss, setMiss] = useState(false)
  const [used, setUsed] = useState<Tool>()
  const [wiped, setWiped] = useState<number>()
  const painter = useContext(RoomPainter)
  useLayoutEffect(() => {
    const ctx = canvas.current!.getContext("2d")!
    if (painter?.paintRoom(ctx, drawer ? "byDrawer" : "byRug", 0, false, 0, false)) return
    const scale = ctx.canvas.width / 160
    ctx.setTransform(scale, 0, 0, scale, 0, 0)
    corner(ctx, drawer)
  }, [drawer, painter])
  function finishStep() {
    setMiss(false)
    setUsed(tool)
    update((s) => cleanFloor(s, f))
  }
  function wipe(index: number) {
    setMiss(false)
    setUsed(undefined)
    setWiped(index)
    update((s) => wipePrint(s, f.day, index))
  }
  const nearPrint = (x: number, y: number) =>
    prints?.find((i) => {
      const { left, top } = tracks[i]
      return Math.abs(100 * x - left) <= 10 && Math.abs(100 * y - top) <= 16
    })
  const { handlers, moved } = useCarry((x, y) => {
    if (dry) {
      const i = nearPrint(x, y)
      if (i === undefined) setMiss(true)
      else wipe(i)
      return i !== undefined
    }
    const area = stage.current!.getBoundingClientRect(),
      box = target.current!.getBoundingClientRect()
    const dx = x * area.width + area.left - box.left,
      dy = y * area.height + area.top - box.top
    const hit = dx >= -8 && dx <= box.width + 8 && dy >= -8 && dy <= box.height + 8
    if (hit) finishStep()
    else setMiss(true)
    return hit
  }, stage, trailing ? (x, y) => nearPrint(x, y) !== undefined : undefined)
  const count = prints ? tracks.length : wet ? 2 : 3
  const index = dry ? count - (prints?.length ?? 0) : fresh ? 0 : bag ? 1 : count - 1
  return (
    <Sheet title="Dọn sàn">
      <section className="floor-clean">
        <div className="floor-info">
          <span>{prints ? "Dấu chân của bé" : drawer ? "Cạnh chân tủ" : "Cạnh thảm"}</span>
          <span aria-label={index + " trên " + count + " bước"}>
            {Array.from({ length: count }, (_, i) => (
              <PawPrint
                key={i}
                size={20}
                color={i < index ? "#528d58" : i === index ? "#ab403c" : "#caba9d"}
              />
            ))}
          </span>
        </div>
        <div className="floor-stage" ref={stage}>
          <canvas
            className="floor-bg"
            ref={canvas}
            width={painter ? 720 : 160}
            height={painter ? 432 : 96}
            aria-hidden
          />
          <CatImage
            coat={coatOf(c)}
            own
            accessory={c.house?.look}
            gaze={trailing ? { x: (wiped ?? 0) - 2, y: 2 } : undefined}
            reaction={wiped !== undefined && !trailing && !sick && !sulking ? { gesture: "right" } : undefined}
            animated={panel === "floor"}
            pose={sick ? "sick" : sulking ? "sulking" : dry ? "happy" : "lying"}
          />
          {bag && (
            <span className="floor-stain">
              <FloorMark mark="damp" />
            </span>
          )}
          {trailing ? (
            <>
              {prints.map((i) => (
                <button
                  key={i}
                  className="floor-print"
                  data-print={i}
                  style={trackStyle(i)}
                  aria-label={"Lau dấu chân " + (i + 1)}
                  onClick={() => wipe(i)}
                >
                  <Footprint />
                </button>
              ))}
              <button
                className="floor-tool print-towel"
                aria-label="Khăn lau dấu chân"
                {...handlers}
                onClick={(e) => {
                  if (!e.detail || !moved.current) wipe(prints[0])
                }}
              >
                <Sprite tool="towel" />
              </button>
            </>
          ) : dry ? (
            <span className="floor-stain">
              <FloorMark mark="shine" />
            </span>
          ) : (
            <>
              <button
                ref={target}
                className={"floor-target " + (bag ? "floor-bag" : "floor-stain")}
                aria-label={bag ? "Túi xanh" : fresh ? (wet ? "Vũng tè" : "Chỗ cần hốt") : "Vệt ẩm"}
                onClick={finishStep}
              >
                {bag ? <Sprite tool="bag" /> : <FloorMark mark={fresh ? f.kind : "damp"} />}
              </button>
              <button
                className={"floor-tool " + (bag ? "floor-stain" : "")}
                aria-label={tool === "towel" ? "Khăn lau" : bag ? "Xẻng đã hốt" : "Xẻng"}
                {...handlers}
                onClick={(e) => {
                  if (!e.detail || !moved.current) finishStep()
                }}
              >
                <Sprite tool={tool} />
              </button>
            </>
          )}
          {wiped !== undefined && (
            <span key={wiped} className="floor-finish floor-print" style={trackStyle(wiped)} data-tool="towel">
              <Sprite tool="towel" />
            </span>
          )}
          {used && (
            <span
              key={f.step}
              className={"floor-finish " + (used === "loaded" ? "floor-bag" : "floor-stain")}
              data-tool={used}
            >
              <Sprite tool={used} />
            </span>
          )}
        </div>
        <div role="status" className="floor-hint">
          <strong>
            {dry
              ? trailing
                ? "Sàn sạch rồi! Còn " + prints.length + " dấu chân."
                : "Sàn sạch rồi!"
              : miss
                ? "Chưa tới, thử lại nhé!"
                : "Bước " + (index + 1) + "/" + count + " · " + label}
          </strong>
          <p>{trailing && miss ? "Hụt rồi! Chạm dấu chân hoặc kéo khăn tới đó." : dry ? after() : hint}</p>
        </div>
      </section>
      <Actions>
        {sick && (
          <button className={dry ? "gold" : "soft"} onClick={() => open("vet")}>
            Khám bệnh
          </button>
        )}
        {dry && !sick && !c.tasks.includes("litter") && (
          <button className="soft" onClick={() => open("clean")}>
            Dọn cát
          </button>
        )}
        {dry && sulking && (
          <button className="gold" onClick={() => open("play")}>
            Dỗ bé
          </button>
        )}
        {!dry ? (
          <button className="gold" onClick={finishStep}>
            {label}
          </button>
        ) : (
          !sulking && (
            <button className={sick ? "soft" : "gold"} onClick={close}>
              Về phòng
            </button>
          )
        )}
      </Actions>
    </Sheet>
  )
}
