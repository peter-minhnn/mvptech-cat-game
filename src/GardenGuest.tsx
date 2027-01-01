import { useEffect, useLayoutEffect, useRef, useState } from "react"
import { coatOf } from "./coats"
import type { Perch, Sill } from "./garden"
import { flowers, type Plot } from "./gardenGame"
import { greetGuest, guestFor, takePhoto } from "./gardenVisit"
import { drawGuest } from "./guestArt"
import { drawGarden } from "./gardenArt"
import GardenPlant from "./GardenPlant"
import SillCharm from "./SillCharm"
import { Camera, Download } from "./icons"
import { Scene } from "./scenes"
import { CatImage, useGame, useSets } from "./shared"
import "./guest.css"

const listening = { gesture: "bell" } as const
const watching = { current: { look: 2, walkingUntil: 0 } }

export default function GardenGuest({ plot, sill }: { plot: Plot; sill?: Sill }) {
  const { g, update, close, meow, notify } = useGame()
  const { flower, plant } = plot
  const kind = flowers[flower]
  const guest = guestFor(flower)
  const { visit } = plant!
  const photo = visit?.photo
  const [choosing, choose] = useState(false)
  const perch = choosing ? undefined : visit?.perch
  const [pat, pet] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const sets = useSets()
  useLayoutEffect(() => {
    const brush = canvas.current!.getContext("2d")!
    if (sets) return sets.gardenVisitor(brush, guest.kind === "butterfly")
    brush.clearRect(0, 0, 96, 40)
    drawGuest(brush, flower)
    brush.save()
    brush.translate(48, 0)
    drawGuest(brush, flower, true)
    brush.restore()
  }, [flower, guest.kind, sets])
  useEffect(() => {
    if (!pat) return
    const timer = window.setTimeout(() => pet(false), 950)
    return () => window.clearTimeout(timer)
  }, [pat])
  function greet(spot: Perch) {
    update((s) => greetGuest(s, flower, spot))
    choose(false)
    pet(false)
    meow("happy")
  }
  function snap() {
    if (!perch || photo) return
    update((s) => takePhoto(s, flower, perch))
    meow("happy")
  }
  function interact() {
    if (photo) {
      pet(true)
      meow("happy")
    } else choose(true)
  }
  async function download() {
    try {
      const { downloadGardenPhoto } = await import("./GardenPhoto")
      downloadGardenPhoto(plot, g.cat!.name, sets)
    } catch {
      notify("Chưa lưu được ảnh. Bạn thử lại nhé.")
    }
  }
  const title = photo
    ? "Đã lưu vào Album"
    : perch || choosing
      ? guest.name + " ghé vườn"
      : kind.name + " · " + guest.name
  const note = perch ? guest[perch] : choosing ? guest.prompt : kind.note
  return (
    <>
      <div className="garden-world" data-stage="bloom" data-perch={perch ?? "sky"}>
        <Scene draw={drawGarden} />
        {sill && <SillCharm item={sill} />}
        <button
          className="garden-cat"
          aria-label={choosing ? "Mời đậu trên đầu bé" : "Vuốt ve " + g.cat!.name}
          onClick={() => {
            if (choosing) greet("head")
            else {
              pet(true)
              meow("happy")
            }
          }}
        >
          <CatImage
            animated
            coat={coatOf(g.cat!)}
            pose={pat || perch === "head" ? "happy" : "normal"}
            follow={perch === "head" ? undefined : watching}
            reaction={listening}
          />
        </button>
        <button
          className="garden-plant"
          aria-label={choosing ? "Mời đậu trên hoa" : "Cùng bé ngắm cây"}
          onClick={() => (choosing ? greet("flower") : interact())}
        >
          <GardenPlant plot={plot} />
          <span aria-hidden className="pollen">
            <i />
            <i />
            <i />
          </span>
        </button>
        <button className={"garden-guest " + guest.kind} aria-label={guest.name} onClick={interact}>
          <span className="guest-flight">
            <span>
              <canvas aria-hidden ref={canvas} width={sets ? 144 : 96} height={sets ? 120 : 40} />
            </span>
          </span>
        </button>
        {photo && <span aria-hidden className="snap-corners" />}
      </div>
      <footer className="box">
        <div role="status" aria-atomic="true">
          <h3>
            {photo && <Camera size={21} />} {title}
          </h3>
          <p>{note}</p>
        </div>
        <div className="guest-actions">
          {choosing ? (
            <>
              <button className="soft" onClick={() => greet("head")}>
                Trên đầu bé
              </button>
              <button className="gold" onClick={() => greet("flower")}>
                Trên hoa
              </button>
            </>
          ) : perch && !photo ? (
            <>
              <button className="soft" onClick={() => choose(true)}>
                Đổi chỗ
              </button>
              <button className="gold" onClick={snap}>
                <Camera size={19} />
                Chụp ảnh
              </button>
            </>
          ) : (
            <>
              <button className="soft" onClick={close}>
                Về với bé
              </button>
              {photo ? (
                <button className="gold" onClick={() => void download()}>
                  <Download size={17} />
                  Lưu ảnh
                </button>
              ) : (
                <button className="gold" onClick={interact}>
                  Làm quen
                </button>
              )}
            </>
          )}
        </div>
      </footer>
    </>
  )
}
