import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useTransition,
  type PointerEvent,
  type RefObject,
} from "react"
import { coatOf, type Coat } from "./coats"
import { drawPlaydateRoom, drawToy, FriendPhoto } from "./FriendPhoto"
import type { Activity } from "./guestBook"
import { Camera, Heart } from "./icons"
import { activities, finishPlaydate, preferences } from "./playdateGame"
import { patrons } from "./regulars"
import { Actions, CatImage, Sheet, useGame, useSets } from "./shared"
import { drawProp, modelSprite } from "./pixels"
import "./playdate.css"

const poses = { chase: "pounce", ball: "bat", nap: "sleeping" } as const
type Guest = RefObject<HTMLDivElement | null>
const lines = {
  chase: "Hai đứa thay phiên nhau vồ chùm lông vũ!",
  ball: "Đến lượt tớ đẩy bóng lại cho cậu!",
  nap: "Suỵt… hai chiếc đuôi vừa thôi ngoe nguẩy.",
}

function Toy({ activity }: { activity: Activity }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const size = modelSprite ? 112 : 40
  useLayoutEffect(() => {
    const ctx = ref.current!.getContext("2d")!
    ctx.setTransform(size / 40, 0, 0, size / 40, 0, 0)
    if (!drawProp(ctx, activity === "chase" ? "plume" : activity === "nap" ? "pillow" : "ball", 40, 40))
      drawToy(ctx, activity, 20, 20)
  }, [activity, size])
  return <canvas width={size} height={size} ref={ref} aria-hidden />
}

function Stage({
  coat,
  job,
  playing,
  guest,
}: {
  coat: Coat
  job: number
  playing?: Activity
  guest: Guest
}) {
  const room = useRef<HTMLCanvasElement>(null)
  const friend = patrons[job]
  const pose = playing ? poses[playing] : "normal"
  const sets = useSets()
  const { g } = useGame()
  useLayoutEffect(() => (sets?.friends ?? drawPlaydateRoom)(room.current!.getContext("2d")!), [sets])
  return (
    <div className="playdate-stage" data-activity={playing}>
      <canvas width={sets ? 720 : 240} height={sets ? 360 : 120} ref={room} aria-hidden />
      <div className="playdate-host">
        <CatImage coat={coat} accessory={g.cat?.house?.look} animated={!!playing} pose={pose} />
      </div>
      <div ref={guest} className="playdate-guest" role="img" aria-label={friend.name}>
        <CatImage coat={friend.coat} animated={!!playing} pose={pose} />
        {!playing && <span>{friend.name}</span>}
      </div>
      {playing && (
        <>
          <div className="playdate-prop">
            <Toy activity={playing} />
          </div>
          <Heart className="playdate-heart" fill="#fc8176" />
        </>
      )}
    </div>
  )
}

type Drag = {
  pointer: number
  x: number
  y: number
  icon: HTMLCanvasElement
  centerX: number
  centerY: number
  moved: boolean
}
type Gesture = PointerEvent<HTMLButtonElement>

function Choices({
  guest,
  playing,
  offer,
}: {
  guest: Guest
  playing?: Activity
  offer: (toy: Activity) => void
}) {
  const drag = useRef<Drag | null>(null)
  const skipClick = useRef(false)
  function grab(e: Gesture) {
    if (drag.current || !e.isPrimary || e.button !== 0) return
    const button = e.currentTarget
    const icon = button.querySelector("canvas")!
    const bounds = icon.getBoundingClientRect()
    button.setPointerCapture(e.pointerId)
    drag.current = {
      pointer: e.pointerId,
      x: e.clientX,
      y: e.clientY,
      icon,
      centerX: bounds.left + bounds.width / 2,
      centerY: bounds.top + bounds.height / 2,
      moved: false,
    }
    skipClick.current = false
  }

  function pull(e: Gesture) {
    const move = drag.current
    if (!move || move.pointer !== e.pointerId) return
    if (!move.moved && Math.hypot(e.clientX - move.x, e.clientY - move.y) < 6) return
    move.moved = true
    const x = e.clientX - move.centerX
    const y = e.clientY - move.centerY - (e.pointerType === "touch" ? 18 : 0)
    move.icon.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.25)`
  }

  function release(e: Gesture, toy?: Activity) {
    const move = drag.current
    if (!move || move.pointer !== e.pointerId) return
    drag.current = null
    skipClick.current = move.moved
    if (!move.moved) return
    move.icon.style.removeProperty("transform")
    if (!toy || !guest.current) return
    const { left, right, top, bottom } = guest.current.getBoundingClientRect()
    if (e.clientX >= left && e.clientX <= right && e.clientY >= top && e.clientY <= bottom) offer(toy)
  }
  return (
    <div className="playdate-options" role="group" aria-label="Chọn món cho bạn">
      {(Object.keys(activities) as Activity[]).map((toy) => (
        <button
          key={toy}
          className={playing === toy ? "gold" : "soft"}
          disabled={!!playing}
          data-toy={toy}
          onPointerDown={grab}
          onPointerMove={pull}
          onPointerUp={(e) => release(e, toy)}
          onLostPointerCapture={release}
          onPointerCancel={release}
          onClick={(e) => {
            if (e.detail === 0 || !skipClick.current) offer(toy)
          }}
        >
          <Toy activity={toy} />
          {activities[toy]}
        </button>
      ))}
    </div>
  )
}

export default function Playdate() {
  const { g, update, meow, close, open } = useGame()
  const [opening, start] = useTransition()
  const cat = g.cat!
  const book = cat.regulars!
  const job = book.invited!
  const { photo, trip } = book.visits.find((stamp) => stamp.job === job)!
  const { name } = patrons[job]
  const { favorite, hint } = preferences[job]
  const [state, show] = useState<"ready" | "playing" | "photo">(photo ? "photo" : "ready")
  const [miss, setMiss] = useState<Activity>()
  const guest = useRef<HTMLDivElement>(null)
  const playing = state === "playing" ? favorite : undefined
  useEffect(() => {
    if (!playing) return
    const id = window.setTimeout(() => show("photo"), 2300)
    return () => window.clearTimeout(id)
  }, [playing])

  function offer(toy: Activity) {
    if (toy !== favorite) return setMiss(toy)
    setMiss(undefined)
    // Persist before starting the scene, so closing or reloading never loses the photo.
    if (!photo) update((s) => finishPlaydate(s, toy))
    if (toy !== "nap") meow("happy")
    show(g.motion && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "playing" : "photo")
  }

  return (
    <Sheet title={name + " đến chơi"}>
      <div className="playdate" data-state={state}>
        {state === "photo" ? (
          <>
            <p role="status" className="accent">
              <Camera size={22} /> Đã lưu vào Album tình bạn
            </p>
            <FriendPhoto cat={cat} job={job} />
          </>
        ) : (
          <>
            <Stage coat={coatOf(cat)} job={job} playing={playing} guest={guest} />
            <div className="playdate-note" role="status">
              <p>“{hint}”</p>
              <small className={miss || playing ? "accent" : ""}>
                {playing
                  ? lines[playing]
                  : miss
                    ? name +
                      " ngửi " +
                      activities[miss].toLowerCase() +
                      " rồi lắc đầu. Thử món khác nhé!"
                    : "Kéo món đến chỗ " + name + " hoặc chạm để chọn."}
              </small>
            </div>
          </>
        )}
      </div>
      <Actions>
        {state !== "photo" ? (
          <Choices guest={guest} playing={playing} offer={offer} />
        ) : (
          <>
            <button className="soft" onClick={() => show("ready")}>
              Chơi lại
            </button>
            <button className="gold" disabled={opening} onClick={() => start(() => open("outing"))}>
              {opening ? "Đang mở…" : trip?.day ? "Chuyến đi" : trip ? "Tìm tiếp" : "Thư mời"}
            </button>
            <button className="soft" onClick={close}>
              Về phòng
            </button>
          </>
        )}
      </Actions>
    </Sheet>
  )
}
