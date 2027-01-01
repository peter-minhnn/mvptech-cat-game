import { useState } from "react"
import type { Cat } from "./game"
import { growth } from "./houseState"
import { flagNames, Pennant } from "./Pennant"
import { CatImage } from "./shared"
import { PhotoTurn } from "./PhotoTurn"
import "./rallyAlbum.css"

const captions = [
  "Nắng vừa chạm ngưỡng cửa, bé đã mang lá cờ đầu tiên ra phơi.",
  "Gió nâng đuôi diều lên một chút. Bé cũng nhón hai chân theo.",
  "Tối nay trăng ở ngay trong nhà. Bé khép mắt dưới lá cờ cuối cùng.",
]

export default function RallyAlbum({ cat }: { cat: Cat }) {
  const flags = cat.house!.rally!.flags
  const [index, select] = useState(flags.length - 1)
  const flag = flags[index]
  return (
    <section className="rally-album center" aria-label="Cờ Hội chân mèo">
      <h3>Hội chân mèo · {cat.name}</h3>
      <PhotoTurn pages={{ index, count: flags.length, select }}>
        <div
          className="rally-picture"
          role="img"
          aria-label={cat.name + " và cờ " + flagNames[index]}
        >
          <CatImage
            coat={flag.coat}
            maturity={growth(flag.day)}
            accessory={flag.look}
            pose={index === 2 ? "sleeping" : index === 1 ? "bat" : "happy"}
            gaze={{ x: 2, y: -1 }}
          />
          <svg viewBox="0 0 82 89" shapeRendering="crispEdges" aria-hidden>
            <path fill="#754336" d="M7 6h4v76H7zM6 10h68v3H6zM2 82h22v4H2z" />
            <path fill="#ebaa62" d="M8 12h1v70H8zM11 10h62v1H11zM4 4h10v5H4z" />
            <path fill="#b76746" d="M6 2h6v2H6zm0 6h6v2H6zM2 82h22v2H2z" />
            <path fill="#f8ca71" d="M70 12h2v8h-2zM68 20h6v5h-6z" />
          </svg>
          <Pennant index={index} />
        </div>
      </PhotoTurn>
      <div className="flag-choice" role="group" aria-label="Chọn lá cờ">
        {flags.map((f, i) => (
          <button key={f.day} aria-pressed={i === index} onClick={() => select(i)}>
            <Pennant index={i} />
            {flagNames[i]}
          </button>
        ))}
      </div>
      <p aria-live="polite">
        Ngày {flag.day} · {captions[index]}
      </p>
    </section>
  )
}
