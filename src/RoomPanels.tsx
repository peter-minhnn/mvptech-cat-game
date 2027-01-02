import { coatOf, type Coat } from "./coats"
import { lazy, startTransition, useRef, useState } from "react"
import { canMeet, hungryAgain } from "./game"
import { canSail, boatPage } from "./boatState"
import { Camera, Check, PawPrint } from "./icons"
import { Actions, Sheet, useGame, useMomentStage } from "./shared"
import { target } from "./picture"
import { YarnRoll } from "./YarnRoll"
import { inProgress, offerGame } from "./match"
import {
  followClue,
  hangPhoto,
  woolEnding,
  isPair,
  moments,
  photos,
  places,
  steps,
  type Moment,
  type WallPhoto,
} from "./room"
import { gamesWithMuc, pairPhotos } from "./friend"

export const Friend = lazy(() => import("./FriendPanel"))

type PictureProps = { coat: Coat; moment: Moment; step?: number; matching?: boolean }

export function Picture({ coat, moment, step, matching }: PictureProps) {
  const MomentStage = useMomentStage()
  return <MomentStage coat={coat} moment={moment} step={step} matching={matching} />
}

const passes = [
  "Kéo bóng sang phải cho bé, hoặc chạm để lăn.",
  "Bé đỡ được rồi! Kéo sang trái hoặc chạm để bé chuyền lại.",
  "Thêm một lần sang phải nhé! Bé sẽ đẩy bóng về cho bạn.",
]

export function Explore() {
  const { g, update, meow, close, open } = useGame()
  const c = g.cat!
  const visit = c.room!.visit!
  const { step, place, moment } = visit
  const info = moments[moment]
  const [rolling, setRolling] = useState(false)
  const done = step === steps && !rolling
  // Keep the current line in place until the ball has stopped moving.
  const action = moment === "ball" ? passes[rolling ? step - 1 : step] : info.action
  const ending = moment === "ball" && c.wool === "coat" ? woolEnding : info.ending
  const MomentStage = useMomentStage()
  const point = target(moment, step)
  const swipe = useRef<{ start: number; progress: number; height: number } | null>(null)
  const advance = (count = 1) => {
    update((s) => {
      for (let i = 0; i < count; i++) followClue(s)
    })
    if (step + count >= steps) meow("happy")
  }
  return (
    <Sheet title={done ? info.title : places[place]}>
      <div className={"play-picture " + place}>
        {moment === "ball" ? (
          <YarnRoll
            coat={coatOf(c)}
            step={step}
            advance={advance}
            rolling={rolling}
            setRolling={setRolling}
          >
            <MomentStage coat={coatOf(c)} moment="ball" step={step} rolling={rolling} />
          </YarnRoll>
        ) : (
          <Picture coat={coatOf(c)} moment={moment} step={step} />
        )}
        {!done && moment !== "ball" && (
          <button
            className="find-clue"
            aria-label={info.action + " " + (step + 1) + "/" + steps}
            style={{ left: (point[0] / 192) * 100 + "%", top: point[1] + "%" }}
            onPointerDown={(e) => {
              if (place !== "scratch" || !e.isPrimary || e.button !== 0) return
              e.currentTarget.setPointerCapture(e.pointerId)
              swipe.current = {
                start: e.clientY,
                progress: 0,
                height: e.currentTarget.parentElement!.clientHeight,
              }
            }}
            onPointerMove={(e) => {
              const drag = swipe.current
              if (!drag || !e.currentTarget.hasPointerCapture(e.pointerId)) return
              const distance = drag.height * 0.18
              const delta = Math.max(0, e.clientY - drag.start)
              const progress = Math.floor(delta / distance)
              e.currentTarget.parentElement!.style.setProperty(
                "--scratch-y",
                Math.max(0, delta - Math.max(progress, drag.progress) * distance) + "px",
              )
              if (progress <= drag.progress) return
              advance(Math.min(steps - step, progress - drag.progress))
              drag.progress = progress
            }}
            onLostPointerCapture={(e) =>
              e.currentTarget.parentElement?.style.removeProperty("--scratch-y")
            }
            onPointerCancel={() => {
              swipe.current = null
            }}
            onClick={(e) => {
              if (!swipe.current?.progress || e.detail === 0) advance()
              swipe.current = null
            }}
          />
        )}
      </div>
      <div className="center" role="status">
        <h3 className="accent">
          {done ? (
            <>
              <Camera size={22} /> Đã lưu trong Khoảnh khắc
            </>
          ) : (
            Array.from({ length: steps }, (_, i) => (
              <PawPrint
                key={i}
                size={24}
                color={i < step ? "#ab403c" : "#d2bf9f"}
                data-filled={i < step || undefined}
              />
            ))
          )}
        </h3>
        <p>{done ? ending : action}</p>
      </div>
      {(done || place === "window") && (
        <Actions>
          {place === "window" && canSail(g) && (
            <button className="gold" onClick={() => startTransition(() => open(boatPage(c)))}>
              Thuyền giấy
            </button>
          )}
          {place === "window" && (
            <button className="gold" onClick={() => open("curtain")}>
              Kéo rèm
            </button>
          )}
          {place === "window" && canMeet(g) && (
            <button className="gold" onClick={() => startTransition(() => open("neighbors"))}>
              Bạn bên cửa sổ
            </button>
          )}
          {done && (
            <>
              {(place === "toy" || place === "scratch") && hungryAgain(c) && (
                <button
                  className="gold"
                  onClick={() => {
                    close()
                    open("food")
                  }}
                >
                  Bữa thứ {c.refill?.round}
                </button>
              )}
              {(place === "toy" || place === "drawer") && !inProgress(c) && (
                <button
                  className="soft"
                  onClick={() => {
                    update((s) => offerGame(s.cat!, place === "toy" ? "ball" : "hide"))
                    open("games")
                  }}
                >
                  {place === "toy" ? "Chuyền bóng" : "Trốn tìm"}
                </button>
              )}
              <button className="soft" onClick={close}>
                Về với bé
              </button>
              <button
                className="gold"
                onClick={() => {
                  close()
                  open("recent")
                }}
              >
                Xem ảnh
              </button>
            </>
          )}
        </Actions>
      )}
    </Sheet>
  )
}

export function Photos() {
  const { g, update, close, notify, panel } = useGame()
  const c = g.cat!
  const earned = c.room?.photos
  const unlocked = photos.filter((id) => earned?.[id])
  const pairs = pairPhotos(c)
  const [selected, choose] = useState<WallPhoto | undefined>(
    panel === "recent" && c.room?.visit?.step === steps
      ? c.room.visit.moment
      : (c.room?.frame ?? unlocked[0] ?? pairs[0]),
  )
  const pinned = c.room?.frame === selected
  const info = (id: WallPhoto) => (isPair(id) ? gamesWithMuc[id] : moments[id])
  const picture = (id: WallPhoto) =>
    isPair(id) ? <Friend mode="picture" id={id} cat={c} /> : (
      <Picture coat={coatOf(c)} moment={id} matching={id === "ball" && !!c.room?.woolPhoto} />
    )
  const woolDay = selected === "ball" && c.room?.woolPhoto
  const date = woolDay || (selected && (isPair(selected) ? c.pairPhotos?.[selected] : earned?.[selected]))
  const grid = (list: WallPhoto[]) => (
    <div className="photo-grid">
      {list.map((id) => (
        <button
          key={id}
          className="print"
          aria-pressed={selected === id}
          aria-label={info(id).title}
          onClick={(e) => {
            choose(id)
            if (e.detail) e.currentTarget.closest("dialog")?.scrollTo({ top: 0 })
          }}
        >
          {picture(id)}
          {c.room?.frame === id && <Check size={18} />}
        </button>
      ))}
    </div>
  )
  return (
    <Sheet title={"Khoảnh khắc • " + unlocked.length + "/" + photos.length}>
      {selected && date ? (
        <>
          {picture(selected)}
          <div className="center" role="status">
            <h3>{info(selected).title}</h3>
            <small>
              Ngày {date} bên {c.name}
              {pinned ? " · Đang treo trên tường" : ""}
            </small>
            <p>{woolDay ? woolEnding : info(selected).ending}</p>
          </div>
        </>
      ) : (
        <p>
          Chạm vào cửa sổ, tủ gỗ, chậu cây, giỏ ngủ hoặc bóng len. Tấm ảnh đầu tiên sẽ được treo lên
          tường.
        </p>
      )}
      {grid(unlocked)}
      {!!pairs.length && (
        <>
          <h3>Ảnh đôi cùng Mực · {pairs.length}/4</h3>
          {grid(pairs)}
        </>
      )}
      {unlocked.length < photos.length && (
        <>
          <h3>Ảnh chưa tìm thấy</h3>
          {photos
            .filter((id) => !earned?.[id])
            .map((id) => (
              <small key={id}>
                <PawPrint size={15} /> {moments[id].hint}
              </small>
            ))}
        </>
      )}
      <Actions>
        <button className="soft" onClick={close}>
          Về với bé
        </button>
        {selected && !pinned && (
          <button
            className="gold"
            onClick={() => {
              update((s) => hangPhoto(s.cat!, selected))
              close()
              notify("Đã treo ảnh “" + info(selected).title + "”.")
            }}
          >
            Treo lên tường
          </button>
        )}
      </Actions>
    </Sheet>
  )
}
