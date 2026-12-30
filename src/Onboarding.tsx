import { PromiseText } from "./PromiseText"
import { useRef, useState, useEffect } from "react"
import { PawPrint, ChevronRight, Check, Dices, Heart } from "./icons"
import { Actions, CatImage, Money, Sheet, useGame } from "./shared"
import { adopt, origins, log, type Cat } from "./game"
import { coats, coatOf, defaultCoat, type Coat } from "./coats"
import { profiles, chooseKitten } from "./profiles"
import "./kittens.css"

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
function KittenPicker({ selected, choose }: { selected: Coat; choose: (coat: Coat) => void }) {
  const { meow } = useGame()
  return (
    <div className="kittens">
      <div className="kitten-preview">
        <div className="kitten-seat">
          <CatImage coat={selected} animated />
        </div>
        <div aria-live="polite">
          <h3>{profiles[selected].label}</h3>
          <p>{profiles[selected].intro}</p>
        </div>
      </div>
      <div role="group" aria-label="Chọn mèo" className="kitten-list">
        {coats.map((id) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            onClick={() => {
              choose(id)
              meow("happy")
            }}
          >
            <span>
              <CatImage coat={id} pose="portrait" />
            </span>
            {profiles[id].label}
            {selected === id && <Check size={17} />}
          </button>
        ))}
      </div>
    </div>
  )
}

function ChangeLook({ cat }: { cat: Cat }) {
  const { update, close, back } = useGame()
  const [selected, select] = useState(() => coatOf(cat))
  return (
    <Sheet title="Đổi ngoại hình">
      <KittenPicker selected={selected} choose={select} />
      <small className="center">Bé vẫn giữ tên, tính cách và mọi kỷ niệm.</small>
      <Actions>
        <button className="soft" onClick={back}>
          Hủy
        </button>
        <button
          className="gold"
          onClick={() => {
            update((s) => {
              if (s.cat) s.cat.coat = selected
            })
            close()
          }}
        >
          Áp dụng <Check size={20} />
        </button>
      </Actions>
    </Sheet>
  )
}
export default function Onboarding() {
  const { g, update, open, panel, close, meow, notify } = useGame()
  if (panel === "coat" && g.cat) return <ChangeLook cat={g.cat} />
  const choice = g.cat?.origin ?? g.draft?.origin ?? 0
  const coat = coatOf(g.cat ?? g.draft ?? { origin: choice })
  const name = g.cat?.name ?? g.draft?.name ?? origins[choice].name
  const setName = (name: string) =>
    update((s) => {
      s.draft = { ...s.draft, origin: choice, name, named: true }
    })
  const route = origins[choice],
    price = route.costs[0][1]
  const finalName = g.cat?.name || name.trim() || profiles[coat].name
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
              onClick={() => update((s) => chooseKitten(s, i))}
              className="option"
            >
              <CatImage coat={g.draft?.coat ? coat : defaultCoat(i)} />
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
          <small className="center">Trạm cứu hộ sẽ đón bé ngoài hiên vào nơi khô ấm.</small>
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
              Chọn mèo và đặt tên <ChevronRight />
            </button>
          )}
        </Actions>
      </Sheet>
    )
  if (panel === "name")
    return (
      <Sheet title="Chọn mèo và đặt tên">
        <KittenPicker selected={coat} choose={(id) => update((s) => chooseKitten(s, choice, id))} />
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
              placeholder={profiles[coat].name}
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
        <div className="sign-cat">
          <CatImage coat={coat} pose="happy" size={76} />
          {profiles[coat].label}
        </div>
        <PromiseText name={finalName} />
        <Actions>
          <Hold sign={confirm} />
        </Actions>
      </Sheet>
    )
  return null
}
