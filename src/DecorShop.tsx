import { useLayoutEffect, useRef, useState } from "react"
import { coatOf } from "./coats"
import { age } from "./game"
import { sky } from "./room"
import { baskets, designs, furnishings, isBasket, offer, place, rugs, type Item } from "./decor"
import { Accent, Piece } from "./DecorArt"
import { Actions, CatImage, Money, Sheet, useGame } from "./shared"
import { Check, MoonStar, PawPrint } from "./icons"
import { drawPracticeRoom } from "./trainingArt"
import "./decor.css"

function Preview({ id }: { id: Item }) {
  const { g, meow } = useGame()
  const c = g.cat!
  const room = useRef<HTMLCanvasElement>(null)
  const [replay, setReplay] = useState(0)
  const { rain } = sky(age(g), new Date().getHours())
  const design = designs[id]
  const bed = isBasket(id)
  useLayoutEffect(() => {
    drawPracticeRoom(room.current!.getContext("2d")!, rain, false, false)
  }, [rain])
  return (
    <button
      className={"decor-view " + (bed ? "bed-view" : "rug-view")}
      aria-label={"Chơi với " + c.name + " trên " + design.name.toLowerCase()}
      onClick={() => {
        setReplay((n) => n + 1)
        meow("happy")
      }}
    >
      <canvas aria-hidden ref={room} width={224} height={128} />
      <Piece id={id} className="decor-model" />
      <span key={id + replay} className="decor-pet">
        <CatImage coat={coatOf(c)} animated pose={design.pose} reaction={design.reaction} />
        <Accent id={id} />
      </span>
      {bed && <Piece id={id} front className="decor-model" />}
    </button>
  )
}

export default function Decor() {
  const { g, update, close, notify } = useGame()
  const { basket, rug, owned } = furnishings(g)
  const [id, select] = useState<Item>(basket)
  const bed = isBasket(id)
  const { name, line } = designs[id]
  const { price, placed, reserve, short } = offer(g, id)
  function apply() {
    let changed = false
    update((s) => {
      changed = place(s, id)
    })
    if (changed) {
      close()
      notify("Đã đặt " + name.toLowerCase() + "!")
    }
  }

  return (
    <Sheet title="Trang trí phòng">
      <div className="decor">
        <div className="decor-tabs" role="group" aria-label="Loại đồ">
          <button className={bed ? "gold" : "soft"} aria-pressed={bed} onClick={() => select(basket)}>
            <MoonStar size={20} /> Giỏ ngủ
          </button>
          <button className={!bed ? "gold" : "soft"} aria-pressed={!bed} onClick={() => select(rug)}>
            <PawPrint size={20} /> Thảm
          </button>
        </div>
        <Preview id={id} />
        <div className="decor-caption" role="status">
          <h3>{name}</h3>
          <span>
            {short
              ? "Thiếu " +
                short +
                " xu" +
                (reserve ? " sau khi để dành " + reserve + " xu chăm bé." : ".")
              : line}
          </span>
        </div>
        <div className="decor-options" role="group" aria-label="Xem thử">
          {(bed ? baskets : rugs).map((item) => {
            const { name, cost } = designs[item]
            const active = item === basket || item === rug
            const label = active ? "Đang dùng" : !cost || owned.includes(item) ? "Đã có" : cost + " xu"
            return (
              <button
                key={item}
                className="soft"
                title={name}
                aria-label={name + ", " + label}
                aria-pressed={id === item}
                onClick={() => select(item)}
              >
                <Piece id={item} sample />
                {active ? <Check size={18} /> : label}
              </button>
            )
          })}
        </div>
      </div>
      <Actions>
        <Money amount={g.coins} />
        <button className={placed ? "soft" : "gold"} disabled={placed || !!short} onClick={apply}>
          {placed ? "Đang dùng" : price ? "Mua & đặt · " + price + " xu" : "Đặt miễn phí"}
        </button>
      </Actions>
    </Sheet>
  )
}
