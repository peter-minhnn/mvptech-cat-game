import { useRef, useState, type ReactNode } from "react"
import { Actions, Sheet, CatImage, useGame, useSets } from "./shared"
import { age, type Game } from "./game"
import { coatOf } from "./coats"
import { season } from "./house"
import { freshCloth, growth } from "./houseState"
import { colors, sew, source, visit, wage, type Change } from "./weave"
import { ClothBackdrop, PieceArt, saveRug, type Setting } from "./RugArt"
import RugHands, { type Move } from "./RugHands"
import { ringBell } from "./audio"
import "./house.css"
import "./weave.css"

const begins = {
  home: "Bé đang ôm đuôi ngủ mà bóng vẫn lăn ra từ dưới thảm. Ai vừa đẩy thế nhỉ?",
  fishery: "Muối nghiêng chiếc giỏ ướt. Quả bóng lăn ra, rồi lại lăn ngược vào giỏ!",
  may: "Mây rung chuông hai lần. Sau tiếng thứ hai, một quả bóng nảy lên đáp lại.",
}
type Props = { paid?: boolean; leave?: () => void }
export default function Weave({ paid = false, leave }: Props) {
  const { g, update, back, meow, notify, open } = useGame()
  const sets = useSets()
  const c = g.cat!,
    h = c.house ?? {},
    v = h.va,
    pic = paid ? undefined : v?.photo,
    branch = source(h)
  const s = paid ? 6 : (v?.step ?? 0)
  const cloth = paid ? h.mend : (v?.cloth ?? freshCloth(0))
  const [choice, choose] = useState<0 | 1>(0)
  // Carry completed turns locally so rotating past 270° keeps moving clockwise.
  const [turns, setTurns] = useState(0)
  const trigger = useRef<() => void>(null)
  const tired = !!(c.missed || c.recovering || growth(age(g)) === 2)
  if ((!paid && !branch) || !cloth)
    return (
      <Sheet title="Một chỗ trên thảm">
        <p>Gặp Mây trong Tiếng chuông ngoài hiên trước nhé.</p>
        <Actions>
          <button className="gold" onClick={leave ?? back}>
            Quay lại
          </button>
        </Actions>
      </Sheet>
    )
  const { turn, stitch, color } = cloth
  function apply(fn: (state: Game) => boolean, voice = true) {
    let ok = false
    update((state) => {
      ok = fn(state)
    })
    if (ok && voice) meow("happy")
    return ok
  }
  function change(action: Change, value?: number) {
    return apply(
      (state) => sew(state, paid, stitch, action, value),
      !["color", "turn", "collect"].includes(action),
    )
  }
  function complete() {
    if (s < 6) {
      if (apply((state) => visit(state, s, s === 2 || s === 3 ? choice : undefined))) choose(0)
    } else change(stitch === 0 ? "fit" : stitch === 1 ? "sew" : "smooth")
  }
  let place: Setting = "porch",
    heading = "",
    line = "",
    note = "",
    move: Move | undefined,
    extra: ReactNode,
    buttons: ReactNode
  const options = (a: string, b: string) => (
    <div className="house-choices">
      <button aria-pressed={choice === 0} onClick={() => choose(0)}>
        {a}
      </button>
      <button aria-pressed={choice === 1} onClick={() => choose(1)}>
        {b}
      </button>
    </div>
  )
  if (s === 0) {
    place = branch!
    heading = "Cú đẩy thứ hai"
    line = begins[branch!]
    note = "Lăn bóng theo sợi len xanh."
    move = {
      label: "Lăn bóng",
      item: "ball",
      target: branch === "fishery" ? "basket" : branch === "may" ? "bell" : "mat",
      from: 35,
      to: 200,
      cord: true,
    }
  } else if (s === 1) {
    heading = "Đôi tai sau giỏ"
    line = "Một chiếc tai màu kem ló ra. Chào Vá! Sợi len xanh trên chân em ướt sũng."
    note = "Kéo khăn qua vệt nước ở bậc cửa."
    move = { label: "Lau nước", item: "towel", target: "puddle", from: 37, to: 182 }
  } else if (s === 2) {
    heading = "Chỗ khô bên cửa"
    line = "Vá lùi một bước mỗi khi bạn tới gần. Mình trải khăn rồi lùi lại nhé."
    extra = options("Góc kín", "Cạnh bé")
    move = { label: "Trải khăn", item: "towel", target: "mat", from: 36, to: choice ? 143 : 185 }
  } else if (s === 3) {
    heading = "Bữa ăn cách một viên gạch"
    line = tired
      ? "Thấy " + c.name + " nằm nghỉ, Vá đẩy khăn sang rồi ngồi chờ bên cạnh."
      : v?.corner
        ? "Vá đã chọn chỗ cạnh " + c.name + ". Hai đứa cứ ngó sang bát của nhau."
        : "Từ góc khăn quen, Vá nhích mũi ngửi từng hạt."
    note = "Bát của Vá là quà của Muối."
    extra = options("Cách một ô", "Đặt gần")
    move = { label: "Đặt bát", item: "bowl", target: "mat", from: 205, to: choice ? 108 : 151 }
  } else if (s === 4) {
    heading = "Hai đầu sợi len"
    line = v?.distance
      ? "Hai chiếc đuôi lắc cùng nhịp. Ăn xong, Vá khều cuộn len lại gần."
      : "Nghe bé nhai, Vá cũng ăn hết phần rồi tha len ra rủ chơi."
    note = "Đẩy len về phía Vá để sợi dây chùng xuống."
    move = { label: "Nới dây", item: "yarn", target: "paw", from: 35, to: 172, cord: true }
  } else if (s === 5) {
    heading = "Có gì trong cuộn len?"
    line = "Vá bám lấy đầu dây. Kéo cuộn len về phía " + c.name + " rồi thả cho bé chặn lại."
    move = { label: "Chặn cuộn", item: "yarn", target: "paw", from: 172, to: 65, cord: true }
  } else if (pic) {
    place = pic.spot ? "porch" : "home"
    heading = pic.spot ? "Hiên đón khách" : "Một chỗ trên thảm"
    line = pic.spot
      ? "Vá và Mây thay nhau nghe ngóng. Hễ có tiếng chân là cả hai nhích sang chừa một chỗ."
      : "Vá gối đầu lên đuôi " + c.name + ". Tấm thảm vừa khít cho hai đứa."
    note = "Ngày " + pic.day + " • " + colors[pic.color] + " • Đã lưu vào Album"
    buttons = (
      <>
        <button className="soft" onClick={() => saveRug(c, sets)}>
          Lưu ảnh
        </button>
        <button className="gold" onClick={() => open("theatre")}>
          Rạp bóng
        </button>
      </>
    )
  } else {
    place = "studio"
    heading = (paid ? "Ca vá thảm" : "Hai mảnh thảm") + " • " + stitch + "/3"
    if (stitch === 0) {
      line = paid
        ? "Khách muốn vá ô ở giữa. Bé đang giữ mép vải giúp bạn."
        : "Trong cuộn len có một mảnh thảm rách. Nửa còn lại nằm dưới chân Vá!"
      note = turn ? "Xoay miếng vá cho mái nhà hướng lên." : "Kéo miếng vá vào giữa thảm."
      extra = (
        <div className="house-choices">
          {colors.map((n, i) => (
            <button key={n} aria-pressed={i === color} onClick={() => change("color", i)}>
              {n}
            </button>
          ))}
        </div>
      )
      buttons = (
        <button
          className="soft"
          onClick={() => {
            if (change("turn") && turn === 3) setTurns((n) => n + 1)
          }}
        >
          Xoay
        </button>
      )
      move = { label: "Ghép vải", item: "patch", target: "patch", from: 32, to: 120, y: 109 }
    } else if (stitch === 1) {
      line = "Bé ghì mép thảm. Kéo cây kim qua khoen chỉ bên phải."
      move = { label: "Luồn chỉ", item: "needle", target: "loop", from: 41, to: 155, y: 114, cord: true }
    } else if (stitch === 2) {
      line = "Mũi khâu đã chắc. Vuốt bàn chải từ trái sang phải để làm phẳng nếp gấp."
      move = { label: "Vuốt phẳng", item: "brush", target: "paw", from: 50, to: 188, y: 109 }
    } else if (paid) {
      heading = "Thảm đã vá xong"
      line = "Khách lật tấm thảm lên. Mặt sau có cả dấu chân bé!"
      buttons = (
        <button
          className="gold"
          onClick={() => {
            if (change("collect")) {
              if (!g.mute) void ringBell()
              notify("Xưởng vá thảm • +" + wage + " xu")
              back()
            }
          }}
        >
          Nhận {wage} xu
        </button>
      )
    } else {
      heading = "Một chỗ trên thảm"
      line = "Vá vẫn nắm đầu dây xanh. Mình đặt thảm ở đâu để lần sau em biết đường trở lại?"
      buttons = (
        <>
          <button className="gold" onClick={() => change("place", 0)}>
            Trong nhà
          </button>
          <button className="soft" onClick={() => change("place", 1)}>
            Ngoài hiên
          </button>
        </>
      )
    }
  }
  const studio = place === "studio"
  const heroPose = pic
    ? pic.spot
      ? "happy"
      : "sleeping"
    : s === 0
      ? "sleeping"
      : s === 3 && tired
        ? "lying"
        : studio || s === 5
          ? "bat"
          : s === 4
            ? "happy"
            : "normal"
  return (
    <Sheet title={paid ? "Xưởng vá thảm" : "Một chỗ trên thảm"}>
      <section className="dayhouse weave">
        <div className="panorama">
          <div className="room-frame">
            <div className={"house-scene weave-scene scene-" + place} data-step={s}>
              <ClothBackdrop
                season={pic ? Math.floor((pic.day - 1) / 7) % 4 : season(g)}
                place={place}
                step={s}
                color={color}
                stitch={pic ? 3 : studio ? stitch : undefined}
                corner={v?.corner}
                distance={v?.distance}
              />
              <CatImage
                animated
                own
                coat={pic?.coat ?? coatOf(c)}
                accessory={pic ? pic.look : h.look}
                maturity={pic ? growth(pic.day) : undefined}
                pose={heroPose}
                className="weave-hero"
              />
              {s === 3 && tired && (
                <div className="va-towel">
                  <PieceArt id="towel" />
                </div>
              )}
              {!paid && s > 0 && (
                <div className={"va-guest" + (v?.corner ? " beside" : "")}>
                  <CatImage
                    animated
                    coat="blue"
                    maturity={0}
                    accessory="va"
                    pose={
                      pic
                        ? pic.spot
                          ? "happy"
                          : "sleeping"
                        : s === 3
                          ? "lying"
                          : s === 4
                            ? "batLeft"
                            : s >= 5
                              ? "happy"
                              : "normal"
                    }
                  />
                </div>
              )}
              {((s === 0 && branch === "may") || pic?.spot === 1) && (
                <CatImage coat="grey" animated pose="happy" className="weave-may" />
              )}
              {move && (
                <RugHands
                  key={s + "-" + stitch + "-" + choice}
                  trigger={trigger}
                  move={move}
                  color={color}
                  turn={move.item === "patch" ? turn + 4 * turns : 0}
                  blocked={studio && stitch === 0 && turn !== 0}
                  done={complete}
                />
              )}
            </div>
          </div>
        </div>
        <div className="house-info">
          <h3>{heading}</h3>
          <p role="status">{line}</p>
          {extra}
          {note && <small>{note}</small>}
        </div>
      </section>
      <Actions>
        <button className="soft" onClick={paid ? back : leave}>
          {paid ? "Tạm nghỉ" : "Ra hiên"}
        </button>
        {buttons}
        {move && (
          <button className="gold" onClick={() => trigger.current?.()}>
            {move.label}
          </button>
        )}
      </Actions>
    </Sheet>
  )
}
