import { useContext, useState, useRef, useEffect } from "react"
import { PawPrint, CloudMoonRain, ChevronRight } from "./icons"
import { StreetBackdrop, CatImage, useGame } from "./shared"
import { coatOf } from "./coats"

function Logo() {
  return (
    <h1 className="logo" aria-label="Mèo Ơi!">
      <span>Mèo Ơi!</span>
      <PawPrint className="logopaw" fill="currentColor" />
      <i />
      <i />
    </h1>
  )
}
// Each sheet repeats once, shifted by the wind. The compositor moves three
// layers instead of starting an animation for every individual raindrop.
function Rain() {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      if (!width || !height) return
      const rows = 416,
        wind = 50
      const columns = Math.round((rows * width) / height) + 2 * wind
      let seed = 27
      const random = (n: number) => Math.floor(((seed = (seed * 16807) % 2147483647) / 2147483647) * n)
      ref.current?.querySelectorAll("canvas").forEach((layer, index) => {
        layer.width = columns
        layer.height = 2 * rows
        const ctx = layer.getContext("2d")!
        ctx.fillStyle = "#bad8ff"
        const count = Math.ceil((35 * columns) / (columns - wind))
        for (let i = 0; i < count; i++) {
          const x = Math.floor(((i + random(100) / 100) * columns) / count),
            y = random(rows - 16)
          ctx.globalAlpha = 0.14 + random(6) * 0.065
          for (let j = 0; j < 2; j++) {
            ctx.fillRect(x - j * wind, y + j * rows, 1, 9 + index)
            ctx.fillRect(x - j * wind - 1, y + j * rows + 4, 1, 8 + index)
          }
        }
      })
    })
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={ref} className="rain" aria-hidden>
      <canvas />
      <canvas />
      <canvas />
    </div>
  )
}
const replies = [
  {
    sound: "Meo...",
    text: ["Một tiếng “meo” khe khẽ vang lên giữa màn mưa.", "Trước cửa nhà bạn là một bé mèo ướt sũng…"],
    reaction: undefined,
  },
  {
    sound: "Meo?",
    text: ["Một bên tai bé khẽ vểnh lên.", "Hình như bé nghe thấy bạn rồi."],
    reaction: { gesture: "bell" },
  },
  {
    sound: "Miu…",
    text: ["Bạn chớp mắt thật chậm.", "Bé nhìn bạn rồi chớp mắt theo."],
    reaction: { gesture: "slowBlink" },
  },
  {
    sound: "Méo!",
    text: ["Một bàn chân nhỏ xíu đưa về phía bạn.", "Mình vào nhà cho ấm nhé?"],
    reaction: { gesture: "reachOut" },
  },
] as const

export function Opening() {
  const { open, meow, g, panel } = useGame()
  const Backdrop = useContext(StreetBackdrop)
  const approach = () => {
    meow()
    open("choose")
  }
  const [line, setLine] = useState(0)
  const reply = replies[line]
  return (
    <main className="opening">
      <div className="scenery">
        <Backdrop />
        {g.motion && <Rain />}

        <button className="kitten-hit" aria-label="Đến gần bé mèo" onClick={approach}>
          <CatImage
            coat={g.draft?.origin === 0 ? coatOf(g.draft) : "ginger"}
            pose="wet"
            animated={panel === "intro"}
            reaction={reply.reaction}
          />
        </button>
        <button
          className="call"
          onClick={() => {
            meow()
            setLine((i) => (i === replies.length - 1 ? 1 : i + 1))
          }}
          aria-label="Nghe bé mèo kêu"
        >
          <span>{reply.sound}</span>
        </button>
      </div>
      <Logo />
      <section className="speech box">
        <div className="chapter box">
          <CloudMoonRain size={25} />
          Một tối mưa
        </div>
        <p aria-live="polite" aria-atomic="true">
          {reply.text[0]} <br />
          {reply.text[1]}
        </p>
        <button className="gold approach" onClick={approach}>
          Lại gần <ChevronRight strokeWidth={3.25} />
        </button>
      </section>
      {g.album.length > 0 && (
        <button className="album-button soft" onClick={() => open("album")}>
          Album kỷ niệm
        </button>
      )}
    </main>
  )
}
