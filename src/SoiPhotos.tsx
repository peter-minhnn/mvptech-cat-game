import { useState } from "react"
import type { Cat } from "./game"
import { growth } from "./houseState"
import { ChevronLeft, ChevronRight } from "./icons"
import { PhotoTurn } from "./PhotoTurn"
import { CatImage } from "./shared"
import "./soiPhotos.css"

const scenes = ["Nắng trên mái ngói", "Hai giọt mưa đua nhau", "Đêm treo đèn"]
function Skyline({ scene }: { scene: number }) {
  const rain = scene === 1
  const night = scene === 2
  return (
    <svg viewBox="0 0 240 128" width="100%" shapeRendering="crispEdges" aria-hidden>
      <rect width="240" height="128" fill={["#ffb988", "#86b2c4", "#494776"][scene]} />
      {rain ? (
        <path
          fill="#bcd6dc"
          d="M0 19h12v-8h14V6h16v5h11v9h35v7H0zm150 19h18V25h16v-7h29v7h18v8h9v10h-90z"
        />
      ) : (
        <circle cx="175" cy="29" r="17" fill="#ffebac" />
      )}
      <path
        fill={rain ? "#638491" : night ? "#37365a" : "#c47170"}
        d="M0 66V42h18v-6h23v27h19V48h36v-9h31v13h29v10h30V46h27V31h27v70H0z"
      />
      <path
        fill="#ffdf90"
        d="M22 41h4v6h-4zm9 9h4v6h-4zm34 4h5v6h-5zm38-9h5v7h-5zm103 13h5v7h-5zm15-21h5v8h-5z"
      />
      <path fill="#553849" d="M0 70h21V59h9v18h36v-8h34v6h41V63h24v14h38v-7h37v40H0z" />
      {night && (
        <>
          <path stroke="#312743" strokeWidth="2" fill="none" d="M0 4q70 32 145-4m44 0 51 12" />
          {[18, 59, 99, 216].map((x, i) => (
            <g key={x} transform={"translate(" + x + " " + [11, 20, 17, 7][i] + ")"}>
              <path fill="#f77657" d="M-3 0h6v2h3v12H3v2h-6v-2h-3V2h3z" />
              <path fill="#ffe196" d="M-2 2h4v12h-4zm1 15h2v6h-2z" />
            </g>
          ))}
        </>
      )}
      {rain &&
        Array.from({ length: 26 }, (_, i) => (
          <path
            key={i}
            stroke="#e2f5fd"
            d={"M" + ((i * 47) % 240) + " " + ((i * 19) % 76) + "l-3 10"}
          />
        ))}
      <path fill={rain ? "#668695" : "#c25944"} d="M0 87h240v41H0z" />
      <path
        stroke={rain ? "#415c77" : "#813943"}
        strokeWidth="2"
        d="M0 104h240M0 123h240M12 87l-11 41m45-41-7 41m45-41-4 41m40-41v41m36-41 4 41m34-41 7 41m27-41 11 41"
      />
      <path stroke={rain ? "#bbd8dc" : "#ffa572"} strokeWidth="3" d="M0 88h240M0 106h240" />
      <ellipse fill="#56354b" opacity=".55" cx="120" cy="111" rx="72" ry="7" />
      {!night && (
        <path
          fill={rain ? "#374359" : "#4a7051"}
          d="M0 107V72h6v13h6V67h9v22h5V77h8v18H20v12zm240 0V82h-7V68h-9v23h-7V81h-7v18h14v8z"
        />
      )}
    </svg>
  )
}

export default function SoiPhotos({ cat }: { cat: Cat }) {
  const photos = cat.house!.knocks!.photos
  const [n, select] = useState(photos.length - 1)
  const pic = photos[n]
  return (
    <section className="soi-photos center" aria-label="Ảnh cùng Sỏi">
      <h3>{cat.name} và Sỏi</h3>
      <PhotoTurn pages={{ index: n, count: photos.length, select }}>
        <div className="soi-roof" role="img" aria-label={cat.name + " và Sỏi • " + scenes[n]}>
          <Skyline scene={n} />
          <CatImage
            coat={pic.coat}
            accessory={pic.look}
            maturity={growth(pic.day)}
            pose={n === 1 ? "bat" : "happy"}
            gaze={{ x: 2, y: 0 }}
          />
          <CatImage
            coat="blue"
            pose={n === 2 ? "content" : "normal"}
            accessory={cat.house?.bellTrail?.path.endsWith("1") ? "bow" : undefined}
            gaze={{ x: -2, y: 1 }}
          />
        </div>
      </PhotoTurn>
      <div className="soi-caption">
        {photos.length > 1 && (
          <button
            aria-label="Ảnh Sỏi trước"
            onClick={() => select((n + photos.length - 1) % photos.length)}
          >
            <ChevronLeft />
          </button>
        )}
        <span role="status">
          {scenes[n]} · Ngày {pic.day}
        </span>
        {photos.length > 1 && (
          <button aria-label="Ảnh Sỏi sau" onClick={() => select((n + 1) % photos.length)}>
            <ChevronRight />
          </button>
        )}
      </div>
    </section>
  )
}
