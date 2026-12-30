import { Scene } from "./scenes"
import { useRef, useState, useEffect } from "react"
import { PawPrint, CloudMoonRain, ChevronRight, Check, Dices, Heart } from "./icons"
import { Actions, CatImage, Money, Sheet, useGame } from "./shared"
import { adopt, origins, log, type Cat } from "./game"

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
const drops = Array.from({ length: 105 }, (_, i) => ({
  left: ((i * 37) % 105) * (100 / 105) + "%",
  animationDuration: 0.8 + (i % 13) * 0.07 + "s",
  animationDelay: -i * 0.187 + "s",
  opacity: 0.13 + (i % 6) * 0.07,
}))
export function Opening() {
  const { open, meow, g } = useGame()
  const approach = () => {
    meow()
    open("choose")
  }
  const [line, setLine] = useState(0)
  return (
    <main className="opening">
      <div className="scenery">
        <Scene outside />
        <div className="rain" aria-hidden>
          {drops.map((style, i) => (
            <i key={i} style={style} />
          ))}
        </div>

        <button className="kitten-hit" aria-label="Đến gần bé mèo" onClick={approach}>
          <CatImage origin={0} pose="wet" animated />
        </button>
        <button
          className="call"
          onClick={() => {
            meow()
            setLine((line + 1) % 3)
          }}
          aria-label="Nghe bé mèo kêu"
        >
          <span>{["Meo...", "Meo?", "Méo!"][line]}</span>
        </button>
      </div>
      <Logo />
      <section className="speech box">
        <div className="chapter box">
          <CloudMoonRain size={25} />
          Một tối mưa
        </div>
        <p>
          Một tiếng “meo” khe khẽ vang lên giữa màn mưa. <br />
          Trước cửa nhà bạn là một bé mèo ướt sũng…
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
export function PromiseText({ name }: { name: string }) {
  return (
    <div className="oath">
      <p>
        Hôm nay tôi đón <strong>{name}</strong> về nhà.
      </p>
      <p>
        Tôi biết một bé mèo có thể sống hơn 15 năm. Sẽ có hôm bé gạt vỡ ly, nôn lên thảm, gọi tôi dậy lúc
        3 giờ sáng.
      </p>
      <p>Những hôm đó, tôi vẫn cho bé ăn, dọn cát và đưa bé đi khám.</p>
      <p>Nếu có ngày không nuôi được nữa, tôi sẽ tìm cho bé một mái nhà tốt bằng hoặc hơn nhà tôi.</p>
      <em>Kitties are forever, not just a hobby.</em>
    </div>
  )
}
export function Signed({ cat }: { cat: Cat }) {
  return (
    <>
      <PromiseText name={cat.name} />
      <div className="signature">
        Đã hứa cùng {cat.name} <PawPrint size={40} fill="currentColor" />
      </div>
    </>
  )
}
function Hold({ sign }: { sign: () => void }) {
  const [holding, setHolding] = useState(false)
  const [signed, setSigned] = useState(false)
  const callback = useRef(sign)
  callback.current = sign
  useEffect(() => {
    if (!holding && !signed) return
    const timer = setTimeout(() => (signed ? callback.current() : setSigned(true)), signed ? 850 : 1000)
    return () => clearTimeout(timer)
  }, [holding, signed])
  if (signed)
    return (
      <div className="signature sealed">
        Mình hứa! <PawPrint fill="currentColor" size={46} />
      </div>
    )
  return (
    <button
      className={"gold hold " + (holding ? "holding" : "")}
      onContextMenu={(e) => e.preventDefault()}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId)
        setHolding(true)
      }}
      onLostPointerCapture={() => setHolding(false)}
      onPointerCancel={() => setHolding(false)}
      onKeyDown={(e) => {
        if (["Enter", " "].includes(e.key)) setHolding(true)
      }}
      onKeyUp={() => setHolding(false)}
      onBlur={() => setHolding(false)}
    >
      <PawPrint size={22} />
      Giữ 1 giây để ký
    </button>
  )
}
const suggestions = ["Mít", "Bơ", "Mây", "Xoài", "Mochi", "Sữa", "Cốm", "Tép"]
export function Onboarding() {
  const { g, update, open, panel, close, meow, notify } = useGame()
  const [choice, choose] = useState(g.cat?.origin ?? 0)
  const [name, setName] = useState(g.cat?.name ?? "Bắp")
  const route = origins[choice],
    price = route.costs[0][1]
  const finalName = g.cat?.name || name.trim() || route.name
  const confirm = () => {
    update((s) => {
      if (s.cat) {
        s.cat.signed = true
        s.cat.arrival = s.day
        s.cat.greeted = s.day
        s.cat.name = finalName
        log(s, "Đón " + finalName + " về nhà và cùng ký giấy hứa.")
      } else adopt(s, choice, finalName)
    })
    meow()
    notify(
      choice === 2 && !g.cat
        ? "Đã đặt chỗ cho " + finalName + "!"
        : "Chào mừng " + finalName + " về nhà!",
    )
    close()
  }
  if (panel === "choose")
    return (
      <Sheet title="Bạn muốn đón bé thế nào?" wide>
        <p className="center">
          Mỗi cách đều cần 600 xu. Bạn đang có <Money amount={g.coins} />
        </p>
        <div className="origins">
          {origins.map((o, i) => (
            <button
              key={o.title}
              aria-pressed={choice === i}
              onClick={() => {
                choose(i)
                setName(o.name)
              }}
              className="option"
            >
              <CatImage origin={i} />
              <div>
                <h3>{o.title}</h3>
                <small>{o.desc}</small>
              </div>
              <b>{i === 2 ? "Ngày 5" : "Hôm nay"}</b>
              {i === choice && <Check className="chosen" size={22} />}
            </button>
          ))}
        </div>
        {choice !== 0 && (
          <small className="center">Trạm cứu hộ sẽ đón bé mướp cam vào nơi khô ấm.</small>
        )}
        <div className="invoice">
          {route.costs.map(([item, amount]) => (
            <span key={item}>
              {item} <b>{amount} xu</b>
            </span>
          ))}
        </div>
        <p className="center">
          {choice !== 0 && g.coins < price
            ? "Bạn cần thêm " + (price - g.coins) + " xu để đón bé."
            : "Trả trước " + Math.min(g.coins, price) + " xu. Phần còn lại trả dần ở phòng khám."}
        </p>
        <Actions>
          {choice !== 0 && g.coins < price ? (
            <button className="gold" onClick={() => open("work")}>
              Làm thêm
            </button>
          ) : (
            <button className="gold" onClick={() => open("name")}>
              Đặt tên cho bé <ChevronRight />
            </button>
          )}
        </Actions>
      </Sheet>
    )
  if (panel === "name")
    return (
      <Sheet title="Đặt tên cho bé">
        <div className="center">
          <CatImage origin={choice} size={155} />
          <h3>{route.short}</h3>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            if (choice === 2) confirm()
            else open("sign")
          }}
        >
          <div className="name-field">
            <input
              maxLength={18}
              aria-label="Tên bé"
              value={name}
              placeholder={route.name}
              onChange={(e) => setName(e.target.value)}
            />
            <button
              type="button"
              aria-label="Gợi ý tên"
              className="soft"
              onClick={() => setName(suggestions[(suggestions.indexOf(name) + 1) % suggestions.length])}
            >
              <Dices />
            </button>
          </div>
          <Actions>
            <button className="gold">
              {choice === 2 ? "Đặt chỗ • 450 xu" : "Viết giấy hứa"} <Heart size={19} />
            </button>
          </Actions>
        </form>
      </Sheet>
    )
  if (panel === "sign")
    return (
      <Sheet title="Giấy hứa" lock={!!g.cat}>
        <PromiseText name={finalName} />
        <Actions>
          <Hold sign={confirm} />
        </Actions>
      </Sheet>
    )
  return null
}
