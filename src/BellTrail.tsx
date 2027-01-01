import { useState } from "react"
import { coatOf } from "./coats"
import { answerBell, bellScene } from "./bellStory"
import { Sheet, Actions, useGame, CatImage } from "./shared"
import { ringBell } from "./audio"
import "./bellTrail.css"

export default function BellTrail() {
  const { g, back, update, meow, open } = useGame()
  const cat = g.cat!
  const path = cat.house?.bellTrail?.path ?? ""
  const [page, read] = useState(path.length)
  const scene = bellScene(path.slice(0, page), cat.name)
  const roof = page > 0 && path[0] === "0"
  const end = page === 3
  function choose(i: number) {
    let ok = false
    update((s) => {
      ok = answerBell(s, path, i)
    })
    if (!ok) return
    if (page === 1 && !g.mute) void ringBell()
    else meow("happy")
    read(page + 1)
  }
  return (
    <Sheet title="Chiếc chuông cuối hẻm">
      <div className="bell-alley" aria-hidden>
        <svg viewBox="0 0 240 112" width="100%" shapeRendering="crispEdges">
          <rect width="240" height="112" fill={end ? "#ffc797" : "#878ac3"} />
          <circle cx="177" cy="23" r="12" fill="#ffedac" />
          <path
            fill="#62638a"
            d="M0 70V42h23V28h26v16h28V24h23v13h42V27h21v22h28V38h26V20h23v60z"
          />
          <path
            fill="#ffe192"
            d="M30 34h5v8h-5zm56-4h6v7h-6zm46 18h6v9h-6zm65-4h6v8h-6zm26-17h6v7h-6z"
          />
          <path fill="#65435b" d="M0 81h240v31H0z" />
          <path fill="#e89069" d="M0 84h240v28H0z" />
          {roof ? (
            <path
              stroke="#ad5146"
              strokeWidth="3"
              d="M0 93h240M0 106h240M20 83l-3 29m45-29-2 29m46-29-1 29m46-29 1 29m46-29 3 29"
            />
          ) : (
            <path fill="#3f7466" d="M0 87V44h11v8h9v21h14v14zm240 0V50h-12v9h-9v14h-12v14z" />
          )}
          <path stroke="#ffc48d" strokeWidth="2" d="M0 83h240" />
        </svg>
        <CatImage
          animated
          own
          accessory={cat.house?.look}
          coat={coatOf(cat)}
          pose={end ? "happy" : page === 1 ? "bat" : "normal"}
          gaze={{ x: 2, y: 1 }}
        />
        <CatImage
          animated
          coat="blue"
          accessory={end && path[2] === "1" ? "bow" : undefined}
          pose={end ? "happy" : page < 2 ? "peeking" : "normal"}
          gaze={{ x: -2, y: 1 }}
        />
        <svg className="bell-treasure" viewBox="0 0 22 32" data-ring={page >= 2}>
          <path stroke="#823f44" strokeWidth="2" fill="none" d="M11 9V0" />
          <path
            fill="#ffca48"
            stroke="#733e47"
            strokeWidth="2"
            d="M2 24v-3l3-4v-5a6 6 0 0 1 12 0v5l3 4v3z"
          />
          <path fill="#fff5b8" d="M7 11h3v6H7z" />
          {page >= 2 && <circle cx="11" cy="27" r="3" fill="#c6484b" />}
        </svg>
      </div>
      <p aria-live="polite" className="bell-text">
        {scene.text}
      </p>
      <Actions>
        {page < path.length ? (
          <button className="gold" onClick={() => read(page + 1)}>
            Tiếp theo
          </button>
        ) : end ? (
          <>
            <button className="soft" onClick={() => read(0)}>
              Xem lại
            </button>
            <button className="gold" data-open-knocks onClick={() => open("knocks")}>
              Mật hiệu cửa sổ
            </button>
            <button className="soft" onClick={back}>
              Nhật ký
            </button>
          </>
        ) : (
          scene.options.map((option, i) => (
            <button key={option} className={i ? "soft" : "gold"} onClick={() => choose(i)}>
              {option}
            </button>
          ))
        )}
      </Actions>
    </Sheet>
  )
}
