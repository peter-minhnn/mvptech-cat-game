import { useLayoutEffect, useRef } from "react"
import { paintModel } from "./pixels"
import { coatOf, type Coat } from "./coats"
import { canExplore, level, levels, type Cat } from "./game"
import { Brush, Check, ChevronRight, Heart, MoonStar, PawPrint, Bell } from "./icons"
import { profiles } from "./profiles"
import { personalities, personality } from "./room"
import { Actions, CatImage, Line, Sheet, useGame } from "./shared"
import {
  beginEncounter,
  currentEncounter,
  ending,
  milestones,
  progress,
  titles,
  touchEncounter,
  unlocked,
  type Encounter,
} from "./trust"
import { makeScene } from "./bondArt"
import "./bond.css"

const symbols = { 3: PawPrint, 10: Heart, 14: Brush, 30: Bell, 100: MoonStar }

function Profile({ cat: c }: { cat: Cat }) {
  const { open, update } = useGame()
  const coat = coatOf(c)
  const [trait, about] = personalities[personality(c)]
  const [, label, description] = levels[level(c)]
  const ready = canExplore(c)
  return (
    <Sheet title="Gắn bó">
      <div className="bond-info">
        <CatImage size={80} pose={c.asleep ? "sleeping" : ready ? "content" : "normal"} coat={coat} />
        <div>
          <h3>
            {c.name} · {label}
          </h3>
          <small>
            {c.bond} ngày gắn bó · {c.lives}/9 mạng
          </small>
          <small>
            {profiles[coat].label} · {trait}
          </small>
        </div>
      </div>
      <p>{description}</p>
      <Line title="Kỷ niệm của hai đứa">
        <span className="accent">
          <Heart size={19} fill="#ff8877" /> {milestones.filter((at) => c.firsts?.[at]).length}/
          {milestones.length}
        </span>
      </Line>
      {!ready && (
        <small>
          {c.asleep ? "Bé ngủ rồi. Mai mình chơi tiếp nhé!" : "Chăm bé khỏe lại rồi mình chơi tiếp nhé!"}
        </small>
      )}
      <div className="bond-list">
        {milestones.map((at) => {
          const Icon = symbols[at]
          const available = unlocked(c, at)
          const first = c.firsts?.[at]
          const resume = c.encounter?.at === at && c.encounter.step === 1
          const badge =
            at === 14 ? "14 dấu chân" : levels.find(([n]) => n === at)![1] + " · " + at + " ngày"
          return (
            <button
              key={at}
              disabled={!available || !ready}
              className={available ? (first ? "seen" : "discovered") : ""}
              onClick={() => {
                update((s) => beginEncounter(s.cat!, at))
                open("trust")
              }}
            >
              <Icon size={23} />
              <span>
                {titles[at]}
                <small>{badge}</small>
              </span>
              {available ? (
                <b>
                  {resume ? "Tiếp" : first ? <Check aria-label={"Ngày " + first} size={16} /> : "Mới"}
                  <ChevronRight size={15} />
                </b>
              ) : (
                <small>
                  {progress(c, at)}/{at}
                </small>
              )}
            </button>
          )
        })}
      </div>
      <small>
        Chăm đủ bốn chỉ số để thêm một ngày gắn bó và một dấu chân. Bỏ bê bé có thể làm giảm gắn bó và
        mất một mạng sau 7 ngày.
      </small>
      <Line title={"Tính cách · " + trait} note={about} />
      <small>Tính cách đổi dần theo cách bạn chăm và những góc hai bạn hay khám phá.</small>
      <Actions>
        <button className="soft" onClick={() => open("coat")}>
          Đổi ngoại hình
        </button>
      </Actions>
    </Sheet>
  )
}

function sceneText(c: Cat, e: Encounter) {
  const name = c.name
  switch (e.at) {
    case 3:
      return [
        ["Đưa tay ra", name + " ngồi cách bạn đúng một viên gạch. Thử đưa một ngón tay ra nhé."],
        ["Đợi bé lại gần", "Râu bé rung rung. Cứ để tay ở đó, đợi bé tự bước tới."],
      ]
    case 10:
      return [
        ["Xoa má", name + " nghiêng đầu chờ bạn. Chạm bên trái hoặc bên phải để xoa má bé."],
        ["Gãi cằm", "Bé nhắm tít mắt, ngửa cằm lên. Còn một chỗ nữa này…"],
      ]
    case 14:
      return [
        [
          "Xem bé hôm nay",
          [
            "Ngày đầu, " + name + " lọt thỏm trong chiếc hộp ướt mưa.",
            "Hôm rời trạm, " + name + " chỉ dám hé mắt qua miệng hộp.",
            "Hôm đón về, " + name + " còn bé xíu, hai tai vừa nhô khỏi hộp.",
          ][c.origin],
        ],
        [
          "Chải lông",
          "Cùng chiếc hộp ấy, giờ chỉ vừa hai chân trước. " + name + " đứng đợi bên chiếc lược.",
        ],
      ]
    case 30:
      return [
        ["Gõ cửa", "Vừa tra chìa vào ổ, bạn nghe tiếng lục cục phía bên kia cánh cửa."],
        ["Gọi tên bé", "Cộc cộc! Hai tai vểnh lên. Có ai đang đợi bạn về đấy!"],
      ]
    case 100:
      return [
        ["Đắp chăn", "Đêm nay, " + name + " bỏ chiếc giỏ êm nhất nhà để trèo lên tay áo bạn."],
        ["Tắt đèn", "Bé cuộn tròn, kéo góc chăn về phía mình. Chỉ còn đèn đầu giường đang sáng."],
      ]
  }
}

function Picture({
  coat,
  encounter,
  act,
  label,
}: {
  coat: Coat
  encounter: Encounter
  act: (right?: boolean) => void
  label: string
}) {
  const { g } = useGame()
  const ref = useRef<HTMLCanvasElement>(null)
  const { at, step, right } = encounter
  useLayoutEffect(() => {
    const draw = makeScene(ref.current!.getContext("2d")!, coat, { at, step, right })
    const reduced = matchMedia("(prefers-reduced-motion: reduce)")
    let timer: number | undefined
    let animation = 0
    const start = performance.now()
    function sync() {
      clearInterval(timer)
      cancelAnimationFrame(animation)
      if (document.hidden) return
      if (!g.motion || reduced.matches || (at === 30 && step === 0)) return draw(1400)
      if (paintModel) {
        animation = requestAnimationFrame(function loop(now) {
          draw(Math.max(0, now - start), now)
          animation = requestAnimationFrame(loop)
        })
        return
      }
      const tick = () => draw(performance.now() - start)
      tick()
      timer = window.setInterval(tick, 100)
    }
    sync()
    document.addEventListener("visibilitychange", sync)
    reduced.addEventListener("change", sync)
    return () => {
      clearInterval(timer)
      cancelAnimationFrame(animation)
      document.removeEventListener("visibilitychange", sync)
      reduced.removeEventListener("change", sync)
    }
  }, [coat, at, step, right, g.motion])
  return (
    <div className="bond-picture">
      <canvas width={paintModel ? 672 : 224} height={paintModel ? 384 : 128} ref={ref} aria-hidden />
      {step !== 2 && (
        <button
          aria-label={"Chạm tranh · " + label}
          onClick={(event) => {
            const rect = event.currentTarget.getBoundingClientRect()
            act(event.clientX > rect.left + rect.width / 2)
          }}
        />
      )}
    </div>
  )
}

export default function Bond() {
  const { g, panel, update, close, meow, back } = useGame()
  const c = g.cat!
  const e = panel === "trust" && currentEncounter(c)
  if (!e) return <Profile cat={c} />
  const done = e.step === 2
  const [action, text] = done ? ["", ending(c, e)] : sceneText(c, e)[e.step]
  const act = (right = false) => {
    update((s) => touchEncounter(s, right))
    if (e.step === 1 && e.at !== 100) meow("happy")
  }
  return (
    <Sheet title={titles[e.at]}>
      <div className="bond-page">
        <div className="bond-caption">
          <span>
            <Heart size={19} fill="#ff897e" /> {e.at === 14 ? "14 dấu chân" : e.at + " ngày gắn bó"}
          </span>
          {done ? (
            <small>Ngày {c.firsts?.[e.at]}</small>
          ) : (
            <span className="bond-steps" aria-label={"Bước " + (e.step + 1) + " trên 2"}>
              <PawPrint size={18} />
              <PawPrint size={18} className={e.step ? "" : "later"} />
            </span>
          )}
        </div>
        <Picture coat={coatOf(c)} encounter={e} act={act} label={action} />
        <p role="status">{text}</p>
      </div>
      <Actions>
        {done ? (
          <>
            <button className="soft" onClick={() => update((s) => beginEncounter(s.cat!, e.at))}>
              Chơi lại
            </button>
            <button className="gold" onClick={close}>
              Về với bé
            </button>
          </>
        ) : e.at === 10 && !e.step ? (
          <>
            <button className="gold" onClick={() => act()}>
              Má trái
            </button>
            <button className="gold" onClick={() => act(true)}>
              Má phải
            </button>
          </>
        ) : (
          <>
            <button className="soft" onClick={back}>
              Để sau
            </button>
            <button className="gold" onClick={() => act()}>
              {action}
            </button>
          </>
        )}
      </Actions>
    </Sheet>
  )
}
