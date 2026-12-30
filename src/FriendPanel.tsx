import { useLayoutEffect, useRef, useState, type ReactNode } from "react"
import { coatOf, type Coat } from "./coats"
import { replyFromMuc } from "./events"
import { gamesWithMuc, pairPhotos, pairRound, pairSteps, playWithMuc } from "./friend"
import { drawPostcard, type Scene } from "./friendArt"
import type { Cat, Trait } from "./game"
import { Camera, PawPrint } from "./icons"
import { motif } from "./picture"
import { hangPhoto, personalities } from "./room"
import { Actions, Sheet, useGame } from "./shared"
import { openAlbum } from "./albumPage"
import "./friend.css"

function Postcard({
  coat,
  scene,
  step,
  label,
  children,
}: {
  coat: Coat
  scene: Scene
  label: string
  step?: number
  children?: ReactNode
}) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    drawPostcard(ref.current!.getContext("2d")!, coat, scene, step)
  }, [coat, scene, step])
  return (
    <div className="play-picture postcard">
      <canvas className="picture" ref={ref} role="img" aria-label={label} width={216} height={120} />
      {children}
    </div>
  )
}

function Reply({ cat, day, prompt }: { cat: Cat; day: number; prompt?: string }) {
  const photo = replyFromMuc(cat, day)
  if (!photo) return null
  return (
    <figure className="letter-photo">
      <Postcard coat="calico" scene={photo.scene} label={photo.text} />
      <figcaption>
        <b className="accent">Ảnh từ Mực · Ngày 14</b>
        <p>{photo.text}</p>
        {prompt && <p className="letter-question">{prompt}</p>}
      </figcaption>
    </figure>
  )
}

function PairAlbum({ cat }: { cat: Cat }) {
  const { g, update, close, notify } = useGame()
  const current = g.cat === cat
  const photos = pairPhotos(cat)
  if (!photos.length) return null
  return (
    <>
      <h3>
        <Camera size={20} /> {cat.name} và Mực · {photos.length}/4
      </h3>
      {current && <small>Chạm ảnh để treo lên tường.</small>}
      <div className="pair-album">
        {photos.map((id) => {
          const picture = <Postcard coat={coatOf(cat)} scene={id} label={gamesWithMuc[id].ending} />
          const pinned = cat.room?.frame === id
          return (
            <figure key={id}>
              {current ? (
                <button
                  className="pair-print"
                  aria-label={"Treo ảnh " + gamesWithMuc[id].title}
                  aria-pressed={pinned}
                  onClick={() => {
                    update((s) => hangPhoto(s.cat!, id))
                    close()
                    notify("Đã treo ảnh “" + gamesWithMuc[id].title + "”.")
                  }}
                >
                  {picture}
                </button>
              ) : (
                picture
              )}
              <figcaption>
                {gamesWithMuc[id].title}
                <small>
                  {current && pinned ? "Đang treo · " : ""}Ngày {cat.pairPhotos![id]}
                </small>
              </figcaption>
            </figure>
          )
        })}
      </div>
    </>
  )
}

const positions = ["Bên trái", "Ở giữa", "Bên phải"]
function clue(trait: Trait, step: number, slot: number) {
  const found = gamesWithMuc[trait].slots[step] === slot
  if (trait === "foodie") {
    const order = gamesWithMuc.foodie.slots.findIndex((i) => i === slot)
    return order < step ? "Đĩa trống" : order + 1 + " bánh cá"
  }
  if (trait === "timid") return found ? "Hộp có tai mèo" : "Hộp trống"
  if (trait === "playful") return found ? "Cuộn len" : "Thảm"
  return ["Bé", "Giữa thảm", "Mực"][slot] + (found ? " có trái tim" : "")
}

function Yarn({ slot }: { slot: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    motif(ref.current!.getContext("2d")!, "ball", 15, 15)
  }, [])
  return (
    <canvas
      ref={ref}
      className="pair-yarn"
      aria-hidden
      width={30}
      height={30}
      style={{ transform: "translateX(" + (slot - 1) * 220 + "%) rotate(" + (slot - 1) * 180 + "deg)" }}
    />
  )
}

function PairGame() {
  const game = useGame()
  const { g, update, back, meow } = game
  const c = g.cat!
  const { trait, step } = pairRound(c)
  const info = gamesWithMuc[trait]
  const done = step === pairSteps
  const [miss, setMiss] = useState(false)
  const play = (slot: number) => {
    if (slot !== info.slots[step]) return setMiss(true)
    setMiss(false)
    update((s) => playWithMuc(s, slot))
    if (step + 1 === pairSteps) meow("happy")
  }
  return (
    <Sheet title="Chơi cùng Mực">
      <div className="pair-play">
        <Postcard coat={coatOf(c)} scene={trait} step={step} label={done ? info.ending : info.title}>
          {!done && trait === "playful" && <Yarn slot={info.slots[step]} />}
          {!done &&
            positions.map((place, i) => (
              <button
                key={place}
                className="pair-zone"
                aria-label={place + " · " + clue(trait, step, i)}
                style={{ left: (i * 100) / 3 + "%" }}
                onClick={() => play(i)}
              />
            ))}
        </Postcard>
        <div className="center" role="status">
          <small>
            {personalities[trait][0]} · {info.title}
          </small>
          <h3 className="accent">
            {done ? (
              <>
                <Camera size={20} /> Đã lưu ảnh đôi
              </>
            ) : (
              positions.map((place, i) => (
                <PawPrint key={place} size={20} color={i < step ? "#ab403c" : "#d2bf9f"} />
              ))
            )}
          </h3>
          <p>
            {done ? (
              info.ending
            ) : (
              <>
                {miss && <span className="accent">Thử lại nhé! </span>}
                {info.prompts[step]}
              </>
            )}
          </p>
        </div>
      </div>
      <Actions>
        {done ? (
          <>
            <button
              className="soft"
              onClick={() =>
                update((s) => {
                  delete s.cat!.pairGame
                })
              }
            >
              Chơi lại
            </button>
            <button className="gold" onClick={() => openAlbum(game)}>
              <Camera size={19} /> Album
            </button>
          </>
        ) : (
          <button className="soft" onClick={back}>
            Để lần sau
          </button>
        )}
      </Actions>
    </Sheet>
  )
}

type PanelProps =
  | { mode: "game" }
  | { mode: "picture"; cat: Cat; id: Trait }
  | { mode: "album"; cat: Cat }
  | { mode: "reply"; cat: Cat; day: number; prompt?: string }
export default function FriendPanel(props: PanelProps) {
  if (props.mode === "picture")
    return <Postcard coat={coatOf(props.cat)} scene={props.id} label={gamesWithMuc[props.id].title} />
  if (props.mode === "album") return <PairAlbum cat={props.cat} />
  if (props.mode === "reply") return <Reply {...props} />
  return <PairGame />
}
