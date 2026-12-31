import { useLayoutEffect, useRef, useState, type RefObject } from "react"
import { coatOf } from "./coats"
import { canExplore } from "./game"
import { Check, ChevronRight, PawPrint, Trophy } from "./icons"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import { patrons } from "./regulars"
import { cakes } from "./stall"
import { decorate, recipes, toppings } from "./recipes"
import { bakery, garnish, plate } from "./recipeArt"
import { drawCake } from "./cakeArt"
import { useCarry } from "./useCarry"
import "./recipes.css"

type Area = RefObject<HTMLDivElement | null>

function Ingredient({
  stage,
  step,
  index,
  choose,
  miss,
}: {
  stage: Area
  step: 0 | 1
  index: number
  choose: () => boolean
  miss: () => void
}) {
  const { handlers, moved, picture } = useCarry((x, y) => {
    if (Math.abs(x - 0.5) < 0.25 && y >= 0.4 && y <= 1) return choose()
    miss()
    return false
  }, stage)
  useLayoutEffect(() => {
    const ctx = picture.current!.getContext("2d")!
    if (step === 0) drawCake(ctx, index, "golden")
    else garnish(ctx, index)
  }, [step, index, picture])
  const label = (step === 0 ? cakes : toppings)[index]
  return (
    <button
      className="soft recipe-pick"
      {...handlers}
      aria-label={step === 0 ? "Khuôn " + label : "Thêm " + label}
      onClick={(e) => {
        if (!e.detail || !moved.current) choose()
      }}
    >
      <canvas width={48} height={40} aria-hidden ref={picture} />
      {label}
    </button>
  )
}

function Counter({
  stage,
  job,
  step,
  active,
}: {
  stage: Area
  job: number
  step?: number
  active: boolean
}) {
  const cat = useGame().g.cat!
  const scene = useRef<HTMLCanvasElement>(null),
    cake = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => bakery(scene.current!.getContext("2d")!), [])
  useLayoutEffect(() => {
    if (!cake.current) return
    const { shape, topping } = recipes[job]
    plate(cake.current.getContext("2d")!, shape, step === 2 ? topping : undefined)
  }, [job, step])
  const ready = step === 2
  return (
    <div className="recipe-scene" ref={stage}>
      <canvas ref={scene} width={256} height={112} aria-hidden />
      <CatImage
        className="recipe-friend"
        coat={patrons[job].coat}
        pose={ready ? "happy" : step === undefined ? "shy" : "normal"}
      />
      <CatImage
        className="recipe-host"
        coat={coatOf(cat)}
        animated={active}
        pose={!active ? "lying" : ready ? "happy" : step === 1 ? "batLeft" : "normal"}
      />
      {step ? (
        <canvas
          className="recipe-cake"
          key={job + "-" + step}
          ref={cake}
          width={48}
          height={40}
          aria-hidden
        />
      ) : (
        <span aria-hidden className="recipe-spot">
          ?
        </span>
      )}
      {ready && (
        <div aria-hidden className="recipe-sparks" key={job}>
          <i />
          <i />
          <i />
        </div>
      )}
    </div>
  )
}

export default function RecipeBook() {
  const { g, update, meow, back, open } = useGame()
  const cat = g.cat!,
    book = cat.regulars!
  const cards = book.visits.filter((v) => v.recipe)
  const count = cards.filter((v) => v.recipe?.step === 2).length
  const [job, select] = useState(book.recipePage ?? cards[0].job)
  const [reverse, flip] = useState(false)
  const [hint, say] = useState("")
  const stage = useRef<HTMLDivElement>(null)
  const card = cards.find((v) => v.job === job)?.recipe
  const step = card?.step
  const active = canExplore(cat)
  const name = patrons[job].name
  const recipe = recipes[job]
  const hasPhoto = book.groups?.some((p) => p.guests.includes(job))
  const next =
    cards.find((v) => v.job !== job && v.recipe?.step !== 2) ??
    cards[(cards.findIndex((v) => v.job === job) + 1) % cards.length]

  function show(i: number) {
    if (i === job) return
    select(i)
    flip(false)
    say("")
    if (cards.some((v) => v.job === i))
      update((s) => {
        s.cat!.regulars!.recipePage = i
      })
  }
  function choose(i: number) {
    if (step !== 0 && step !== 1) return false
    if (i !== (step === 0 ? recipe.shape : recipe.topping)) {
      say(step === 0 ? "Chưa khớp. Thử khuôn khác nhé!" : "Thử lại theo màu bạn tả nhé!")
      return false
    }
    say("")
    update((s) => decorate(s, job, step, i))
    if (step === 1) meow("happy")
    return true
  }
  function story() {
    if (!card) {
      if (hasPhoto) return "Chọn cặp có " + name + " tại Quầy bánh chợ đêm. Nhận lương để mở thẻ này."
      if (book.visits.some((v) => v.job === job && v.trip?.day))
        return "Mời " + name + " chụp ảnh ở Ngày hội khu phố, rồi cùng bé mở quầy bánh nhé!"
      return (
        "Ghé nhà " +
        name +
        " trong Sổ khách quen. Sau chuyến đi, rủ bạn chụp ảnh ở Ngày hội khu phố nhé!"
      )
    }
    if (step === 2) return reverse ? recipe.memory : recipe.ending
    return step === 0 ? recipe.memory : recipe.wish
  }
  const canWork = active && hasPhoto && g.shifts < g.limit && !g.shift && !g.stall
  const prompt = !card
    ? "Chưa nhận thẻ"
    : step === 2
      ? "Khuôn " + cakes[recipe.shape] + "  +  " + toppings[recipe.topping]
      : !active
        ? "Chờ bé thức và khỏe để làm bánh."
        : hint || (step === 0 ? "Chọn khuôn hoặc kéo vào đĩa." : "Chọn hoặc kéo món trang trí.")
  return (
    <Sheet title="Sổ bánh của bé">
      <div className="recipes">
        <div className="recipe-index">
          <span>
            {cards.length}/{patrons.length} thẻ
          </span>
          <span className="accent">
            {count === patrons.length ? (
              <>
                <Trophy size={20} /> Đủ sáu vị!
              </>
            ) : (
              <>
                Đã làm {count}/{patrons.length} bánh
              </>
            )}
          </span>
        </div>
        <div className="recipe-tabs" role="group" aria-label="Thẻ công thức">
          {patrons.map((p, i) => {
            const saved = cards.find((v) => v.job === i)?.recipe
            return (
              <button
                key={i}
                aria-label={"Thẻ của " + p.name}
                aria-pressed={job === i}
                aria-description={
                  !saved
                    ? "Chưa mở"
                    : saved.step === 2
                      ? "Đã làm bánh"
                      : saved.step === 1
                        ? "Đã chọn khuôn"
                        : "Thẻ mới"
                }
                onClick={() => show(i)}
              >
                {saved ? (
                  <CatImage coat={p.coat} pose="portrait" />
                ) : (
                  <svg width="26" height="26" aria-hidden viewBox="0 0 16 16" fill="currentColor">
                    <path fillRule="evenodd" d="M3 7h1V4h1V2h6v2h1v3h1v7H3zM6 7h4V4H6zM7 9v3h2V9z" />
                  </svg>
                )}
                {p.name}
                {saved?.step === 2 && <Check size={15} />}
              </button>
            )
          })}
        </div>
        <div className="recipe-spread">
          <Counter stage={stage} job={job} step={step} active={active} />
          <article className="recipe-note" key={job + ":" + reverse + ":" + step}>
            <h3>{step === 2 && !reverse ? recipe.name : "Lời nhắn của " + name}</h3>
            <p>{story()}</p>
            {card && (
              <small>
                <PawPrint size={15} /> {name} · Ngày {card.day}
              </small>
            )}
          </article>
        </div>
        <div className="recipe-prompt" role="status" aria-atomic="true">
          <span className="recipe-sr">
            {name}. {story()}{" "}
          </span>
          {prompt}
        </div>
      </div>
      <Actions>
        {step === 2 ? (
          <>
            <button className="soft" onClick={() => flip(!reverse)}>
              {reverse ? "Xem bánh" : "Lật thẻ"}
            </button>
            <button className="gold" onClick={() => show(next.job)}>
              Thẻ tiếp <ChevronRight size={16} />
            </button>
          </>
        ) : step === undefined || !active ? (
          <>
            {canWork && (
              <button className="gold" onClick={() => open("work")}>
                Đi làm thêm
              </button>
            )}
            <button className="soft" onClick={back}>
              Về Nhật ký
            </button>
          </>
        ) : (
          [0, 1, 2].map((i) => (
            <Ingredient
              key={job + "-" + step + "-" + i}
              stage={stage}
              step={step}
              index={i}
              choose={() => choose(i)}
              miss={() => say("Thả vào đĩa giữa hai bé nhé!")}
            />
          ))
        )}
      </Actions>
    </Sheet>
  )
}
