import { useId, useLayoutEffect, useRef, useState } from "react"
import { coatOf } from "./coats"
import type { Cat } from "./game"
import { ChevronRight, Download, PawPrint } from "./icons"
import { mailFor, type Mail, type PawInk } from "./postcard"
import { lightNames, messageFor, readPostcard, stampPostcard } from "./postcardStory"
import { downloadCard, drawStreet, pawColors } from "./postcardArt"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import "./postcard.css"

export default function PostcardPanel() {
  const { g } = useGame()
  const card = mailFor(g)
  if (!card || !g.cat) return null
  return (
    <Sheet title="Bưu thiếp từ khu phố">
      <MailCard card={card} cat={g.cat} />
    </Sheet>
  )
}

export function MailCard({ card, cat, inAlbum = false }: { card: Mail; cat: Cat; inAlbum?: boolean }) {
  const { update, meow, close, notify } = useGame()
  const { read, reply, light, arrived } = card
  const [back, showBack] = useState(!!read && !reply)
  const [sent, setSent] = useState(false)
  const canvas = useRef<HTMLCanvasElement>(null)
  const description = useId()
  const coat = coatOf(cat)
  useLayoutEffect(() => {
    const ctx = canvas.current!.getContext("2d")!
    ctx.setTransform(2, 0, 0, 2, 0, 0)
    drawStreet(ctx, coat, card)
  }, [coat, card])
  function flip() {
    if (!inAlbum && !read) update(readPostcard)
    showBack(!back)
  }
  function send(ink: PawInk) {
    let ok = false
    update((g) => {
      ok = stampPostcard(g, ink)
    })
    if (ok) {
      setSent(true)
      meow("happy")
    }
  }
  function save() {
    try {
      downloadCard(canvas.current!, cat.name, card)
    } catch {
      notify("Chưa lưu được bưu thiếp. Bạn thử lại nhé.")
    }
  }
  const message = messageFor(card).join(" ")
  const flipLabel = back ? "Xem tranh" : "Lật bưu thiếp"
  const controls = (
    <>
      {reply ? (
        <>
          {!inAlbum && (
            <button className="soft" onClick={close}>
              Về với bé
            </button>
          )}
          <button className={inAlbum ? "soft" : "gold"} onClick={save}>
            <Download size={18} /> Lưu bưu thiếp
          </button>
        </>
      ) : back ? (
        <>
          <button className="soft" onClick={() => send("red")}>
            <PawPrint color={pawColors.red} /> Đỏ son
          </button>
          <button className="soft" onClick={() => send("blue")}>
            <PawPrint color={pawColors.blue} /> Xanh biển
          </button>
        </>
      ) : (
        <button className="gold" onClick={flip}>
          Đọc lời nhắn <ChevronRight size={18} />
        </button>
      )}
    </>
  )
  return (
    <>
      <div className="muc-mail">
        <button
          type="button"
          className="airmail"
          onClick={flip}
          aria-label={flipLabel}
          aria-pressed={back}
          aria-describedby={description}
        >
          <span className="mail-face" aria-hidden={back}>
            <canvas width={480} height={272} ref={canvas} className="picture" aria-hidden />
          </span>
          <span className="mail-note" aria-hidden={!back}>
            <span className="mail-words">
              <b>Gửi {cat.name},</b>
              <span>{message}</span>
              <b>Thương, Mực</b>
            </span>
            <span className="mail-margin" aria-hidden>
              <span className="cat-stamp">
                <CatImage coat="calico" pose="happy" />
              </span>
              {reply ? (
                <span
                  className={"return-paw" + (sent ? " stamped" : "")}
                  style={{ color: pawColors[reply.ink] }}
                >
                  <PawPrint />
                </span>
              ) : (
                <span className="paw-space">
                  <PawPrint />
                </span>
              )}
            </span>
          </span>
        </button>
        <div className="mail-caption" role="status">
          <h3>
            {reply
              ? "Đã gửi dấu chân " + (reply.ink === "red" ? "đỏ son" : "xanh biển")
              : back
                ? "Hồi âm cho Mực"
                : "Mực gửi " + cat.name}
          </h3>
          <p>
            {reply
              ? reply.ink === "red"
                ? "Mực áp chân lên dấu son. Vừa khít!"
                : "Mực chấm thêm hai vây. Dấu chân hóa thành cá!"
              : back
                ? "Chọn màu để bé in dấu chân gửi lại nhé."
                : "Từ mái nhà bên kia, Mực vẫn thấy đèn nhà mình."}
          </p>
          <small>
            {sent && !inAlbum ? (
              "Về phòng, chạm dấu chân ở cửa sổ để tìm quà."
            ) : (
              <>
                Ngày {reply?.day ?? arrived} · {lightNames[light]}
                {(back || reply) && " · Chạm để lật"}
              </>
            )}
          </small>
          <span className="mail-alt" id={description}>
            {back
              ? "Gửi " + cat.name + ". " + message + " Thương, Mực"
              : "Mực đeo nơ đỏ bên bức thư, phía xa là " +
                cat.name +
                " dưới ánh đèn " +
                lightNames[light]}
          </span>
        </div>
      </div>
      {inAlbum ? <div className="actions">{controls}</div> : <Actions>{controls}</Actions>}
    </>
  )
}
