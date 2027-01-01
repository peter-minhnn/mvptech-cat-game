import { useContext, useLayoutEffect, useRef, useState } from "react"
import { coatOf } from "./coats"
import { cleanFloor } from "./floor"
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

export default function FloorCleanup() {
  const { g, open, close, update, panel } = useGame()
  const c = g.cat!,
    f = c.floor!
  const sick = c.missed >= 3,
    sulking = c.missed === 2,
    dry = f.step === "done"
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
  const after = sick
    ? "Bé vẫn mệt. Đưa bé đi khám nhé, có thể trả dần."
    : sulking
      ? c.tasks.includes("litter")
        ? "Khay sạch rồi. Dỗ bé bằng pate rồi cho bé chút yên tĩnh."
        : "Kiểm tra khay, dỗ bé rồi để bé nghỉ một lát."
      : !c.tasks.includes("litter")
        ? "Giờ mình dọn khay để lần sau bé có chỗ sạch nhé!"
        : "Bé rúc vào thảm, khẽ chớp mắt với bạn."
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
  const { handlers, moved } = useCarry((x, y) => {
    const area = stage.current!.getBoundingClientRect(),
      box = target.current!.getBoundingClientRect()
    const dx = x * area.width + area.left - box.left,
      dy = y * area.height + area.top - box.top
    const hit = dx >= -8 && dx <= box.width + 8 && dy >= -8 && dy <= box.height + 8
    if (hit) finishStep()
    else setMiss(true)
    return hit
  }, stage)
  const count = wet ? 2 : 3
  const index = dry ? count : fresh ? 0 : bag ? 1 : count - 1
  return (
    <Sheet title="Dọn sàn">
      <section className="floor-clean">
        <div className="floor-info">
          <span>{drawer ? "Cạnh chân tủ" : "Cạnh thảm"}</span>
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
            animated={panel === "floor"}
            pose={sick ? "sick" : sulking ? "sulking" : dry ? "happy" : "lying"}
          />
          {bag && (
            <span className="floor-stain">
              <FloorMark mark="damp" />
            </span>
          )}
          {dry ? (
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
              ? "Sàn sạch rồi!"
              : miss
                ? "Chưa tới, thử lại nhé!"
                : "Bước " + (index + 1) + "/" + count + " · " + label}
          </strong>
          <p>{dry ? after : hint}</p>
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
