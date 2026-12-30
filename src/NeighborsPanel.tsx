import { useState } from "react"
import { age } from "./game"
import { coatOf } from "./coats"
import { ringBell } from "./audio"
import { finale, invitation, neighbors, visits, type Answer } from "./neighbors"
import { chapter, answerVisit } from "./neighborStories"
import { Porch, Charm } from "./PorchArt"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import { Camera, ChevronLeft, ChevronRight, PawPrint } from "./icons"
import { openAlbum } from "./albumPage"
import "./neighbors.css"

export default function NeighborsPanel() {
  const game = useGame()
  const { g, update, close, meow } = game
  const cat = g.cat!
  const past = visits(cat)
  const latest = invitation(g) ?? past.length - 1
  const [review, setReview] = useState<number>()
  const page = Math.min(review ?? latest, latest)
  const [peek, setPeek] = useState(false)
  const story = chapter(cat, page, past)
  const guest = neighbors[Math.floor(page / 2)]
  const visit = past[page]
  const chosen = visit && story.choices[visit.answer]
  const who = guest?.name ?? "cả nhóm"
  function turn(i: number) {
    setReview(i)
    setPeek(false)
  }
  function choose(answer: Answer) {
    let applied = false
    update((s) => {
      applied = answerVisit(s, page, answer)
    })
    if (!applied) return
    setPeek(false)
    if (story.choices[answer][1] === "bell" && !g.mute) void ringBell()
    else meow("happy")
  }
  return (
    <Sheet title="Bạn bên cửa sổ">
      <div className="neighbors">
        <div className="visit-nav">
          <button
            className="plain"
            disabled={!page}
            aria-label="Lần trước"
            onClick={() => turn(page - 1)}
          >
            <ChevronLeft />
          </button>
          <span>
            {guest ? guest.name : "Cả nhóm"} · {page + 1}/{finale + 1} · Ngày&nbsp;{visit?.day ?? age(g)}
          </span>
          <button
            className="plain"
            disabled={page === latest}
            aria-label="Lần sau"
            onClick={() => turn(page + 1)}
          >
            <ChevronRight />
          </button>
        </div>
        <button
          className="porch play-picture"
          aria-label={chosen ? "Xem lại lời chào" : "Gọi " + who}
          aria-pressed={peek}
          onClick={() => {
            setPeek(!peek)
            if (!peek) meow("happy")
          }}
        >
          <Porch cat={cat} page={page} />
          {guest && (
            <>
              <CatImage
                key={"pet" + page}
                animated
                coat={coatOf(cat)}
                className="at-home"
                pose={peek ? "happy" : chosen ? (visit.answer === 0 ? "content" : "happy") : "normal"}
              />
              <CatImage
                key={"friend" + page}
                animated
                coat={guest.coat}
                className="visiting"
                pose={
                  peek
                    ? "happy"
                    : (chosen?.[3] ??
                      (["peeking", "normal", "bat", "normal", "normal", "lying"] as const)[page])
                }
              />
            </>
          )}
          {chosen && guest && !peek && (
            <span key={page} className="porch-gift">
              <Charm id={chosen[1]} />
            </span>
          )}
          {peek && <span className="porch-call">Meo!</span>}
        </button>
        <div className="visit-story" role="status" aria-live="polite" aria-atomic="true">
          <h3>{story.title}</h3>
          <p>{chosen ? (peek ? story.text : chosen[2]) : peek ? story.hint : story.text}</p>
          <small>
            {peek ? (
              "Chạm lần nữa để quay lại."
            ) : chosen ? (
              <>
                <PawPrint size={16} /> {chosen[0]} ·{" "}
                {page === finale
                  ? "Đã lưu ảnh vào album"
                  : page < latest
                    ? "Đã ghi vào nhật ký"
                    : "Hẹn gặp lại ngày mai"}
              </>
            ) : (
              "Chạm vào tranh để gọi " + who + "."
            )}
          </small>
        </div>
      </div>
      <Actions>
        {chosen ? (
          <>
            <button className="soft" onClick={close}>
              Về với bé
            </button>
            {page < latest ? (
              <button className="gold" onClick={() => turn(page + 1)}>
                Tiếp theo <ChevronRight size={18} />
              </button>
            ) : (
              page === finale && (
                <button className="gold" onClick={() => openAlbum(game)}>
                  <Camera size={19} /> Album
                </button>
              )
            )}
          </>
        ) : (
          story.choices.map(([text, icon], i) => (
            <button
              key={text}
              className={i === 0 ? "gold" : "soft"}
              onClick={() => choose(i === 0 ? 0 : 1)}
            >
              <Charm id={icon} />
              {text}
            </button>
          ))
        )}
      </Actions>
    </Sheet>
  )
}
