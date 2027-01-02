import {
  lazy,
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { festival } from "./neighbors"
import { coatOf } from "./coats"
import { age, type Cat, type Memory } from "./game"
import { postcardFor } from "./postcard"
import { plotsFor, flowers } from "./gardenGame"
import { albumSelection, selectPage } from "./albumPage"
import { homePhoto, type HomePhoto } from "./homeMail"
import { drawHomePhoto } from "./homePhotoArt"
import { usePageTurn } from "./usePageTurn"
import { BookHeart, Camera, ChevronLeft, ChevronRight, Download, Heart, PawPrint } from "./icons"
import { Notes } from "./Notes"
import { ink, paper, modelSprite } from "./pixels"
import { Signed } from "./PromiseText"
import { personalities, photos } from "./room"
import { Friend, Picture } from "./RoomPanels"
import { Actions, CatImage, Sheet, useGame } from "./shared"
import "./album.css"
const SoiPhotos = lazy(() => import("./SoiPhotos"))
const RallyAlbum = lazy(() => import("./RallyAlbum"))
const FestivalPrint = lazy(() => import("./PorchArt"))
const GardenPlant = lazy(() => import("./GardenPlant"))
const GardenPhoto = lazy(() => import("./GardenPhoto"))
const FriendAlbum = lazy(() => import("./FriendPhoto"))
const BoatPhoto = lazy(() => import("./BoatPhoto"))
const FairPhoto = lazy(() => import("./FairPhoto"))
const GardenFriends = lazy(() => import("./GardenPhoto").then((m) => ({ default: m.GardenFriends })))
const RugPicture = lazy(() => import("./RugArt").then((m) => ({ default: m.RugPicture })))
const StagePictures = lazy(() => import("./TheatrePrint").then((m) => ({ default: m.StagePictures })))
const KeepsakePhotos = lazy(() => import("./StreetArt").then((m) => ({ default: m.KeepsakePhotos })))
const GiftMemory = lazy(() => import("./TrailGift").then((m) => ({ default: m.GiftMemory })))
const MailCard = lazy(() => import("./PostcardPanel").then((m) => ({ default: m.MailCard })))

function Festival({ cat, day }: { cat: Cat; day: number }) {
  const mail = postcardFor(cat, day)
  const blooms = mail?.giftDay ? plotsFor(cat, day).filter((p) => p.stage === "bloom") : []
  const photos = blooms.filter((p) => p.plant?.visit?.photo)
  return (
    <>
      {photos.length === 2 && <GardenFriends cat={cat} photos={photos} />}
      <FestivalPrint cat={cat} />
      {mail?.reply && (
        <section className="festival-print center" aria-label="Bưu thiếp từ Mực">
          <h3>
            <BookHeart size={20} /> Bưu thiếp từ Mực
          </h3>
          <MailCard card={mail} cat={cat} inAlbum />
          {mail.giftDay && <GiftMemory cat={cat} color={mail.reply.ink} day={mail.giftDay} />}
          {blooms.length > 0 && (
            <section className="garden-album" aria-label="Vườn sao bên cửa sổ">
              {blooms.map((plot) => (
                <div key={plot.flower}>
                  <GardenPlant plot={plot} />
                  <h3>{flowers[plot.flower].name}</h3>
                  <small>Nở ngày {plot.plant!.bloom}</small>
                </div>
              ))}
            </section>
          )}
          {photos.map((plot) => (
            <GardenPhoto key={plot.flower} plot={plot} name={cat.name} />
          ))}
        </section>
      )}
    </>
  )
}

async function downloadPhoto(photo: HomePhoto, image: HTMLCanvasElement) {
  const card = document.createElement("canvas")
  card.width = 1024
  card.height = 880
  const ctx = card.getContext("2d")!
  ctx.fillStyle = ink
  ctx.fillRect(0, 0, 1024, 880)
  ctx.fillStyle = paper
  ctx.fillRect(8, 8, 1008, 864)
  ctx.imageSmoothingEnabled = !!modelSprite
  ctx.drawImage(image, 32, 32, 960, 544)
  await document.fonts.load("48px VT323", "Tuần nhà mới")
  ctx.fillStyle = "#ad413e"
  ctx.font = "54px VT323"
  ctx.fillText(photo.name + " · " + photo.title, 36, 638, 940)
  ctx.font = "44px VT323"
  ctx.fillStyle = ink
  let row = "",
    y = 692
  for (const word of photo.text.split(" ")) {
    const line = row ? row + " " + word : word
    if (ctx.measureText(line).width > 940) {
      ctx.fillText(row, 36, y)
      row = word
      y += 44
    } else row = line
  }
  ctx.fillText(row, 36, y)
  ctx.fillStyle = "#704657"
  ctx.font = "39px VT323"
  ctx.fillText("Mèo Ơi!   •   " + photo.from + "   •   Tuần " + photo.week, 36, 841, 940)
  const link = document.createElement("a")
  link.download =
    "meo-oi-" + photo.name.replace(/[^\p{L}\p{N}-]+/gu, "-") + "-tuan-" + photo.week + ".png"
  link.href = card.toDataURL()
  link.click()
}

function Weekly({
  photo,
  total,
  turn,
  children,
}: {
  photo: HomePhoto
  total: number
  turn: (week: number) => void
  children: ReactNode
}) {
  const [back, flip] = useState(false)
  const [error, showError] = useState(false)
  const print = useRef<HTMLButtonElement>(null)
  const front = useRef<HTMLSpanElement>(null)
  // Weekly is keyed by the archived cat. Its weeks are immutable, even
  // though saving the current page clones the whole game.
  const pages = useRef(new Map<number, HTMLCanvasElement>())
  const { week } = photo
  useLayoutEffect(() => {
    const cache = pages.current
    let image = cache.get(week)
    if (!image) {
      // Recycle the oldest surface. At most three 720 × 408 prints per open album.
      if (cache.size === 3) {
        const oldest = cache.keys().next().value!
        image = cache.get(oldest)!
        cache.delete(oldest)
      } else {
        image = document.createElement("canvas")
        image.className = "picture"
        image.width = modelSprite ? 720 : 240
        image.height = modelSprite ? 408 : 136
      }
      drawHomePhoto(image.getContext("2d")!, photo)
    }
    cache.delete(week)
    cache.set(week, image)
    if (front.current!.firstChild !== image) front.current!.replaceChildren(image)
  }, [photo])
  function changeWeek(next: number) {
    flip(false)
    showError(false)
    const sheet = print.current?.closest("dialog")
    if (sheet) sheet.scrollTop = 0
    turn(next)
  }
  const gestures = usePageTurn(print, week, total, changeWeek)
  return (
    <>
      <section className="new-mail" aria-label={"Ảnh từ nhà mới của " + photo.name}>
        <div className="mail-head">
          <span>
            <Camera size={19} /> {photo.from}
          </span>
          <span>
            Tuần {week} / {total}
          </span>
        </div>
        <button
          ref={print}
          {...gestures}
          className="mail-print"
          aria-expanded={back}
          aria-label={back ? "Xem mặt trước" : "Lật ảnh xem kỷ vật"}
          aria-describedby={back ? "mail-keepsakes" : "mail-title"}
          onClick={() => flip(!back)}
        >
          <span ref={front} hidden={back} className="mail-front" />
          {back && (
            <span className="mail-back" id="mail-keepsakes">
              <b>
                <PawPrint size={20} /> {photo.name} · {personalities[photo.trait][0]}
              </b>
              {photo.details.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </span>
          )}
          <span className="mail-title">
            <b id="mail-title">{photo.title}</b>
            <small>
              {back ? "Mặt trước" : "Lật ảnh"} <ChevronRight size={13} />
            </small>
          </span>
        </button>
        <p aria-live="polite">{photo.text}</p>
        {error && <small role="alert">Chưa lưu được ảnh. Bạn thử lại nhé.</small>}
      </section>
      {children}
      <Actions>
        <button
          className="soft"
          disabled={week === 1}
          aria-label="Tuần trước"
          onClick={() => changeWeek(week - 1)}
        >
          <ChevronLeft size={17} />
          Trước
        </button>
        <button
          className="gold"
          onClick={() =>
            void downloadPhoto(photo, pages.current.get(week)!).catch(() => showError(true))
          }
        >
          <Download size={19} /> Lưu ảnh
        </button>
        <button
          className="soft"
          disabled={week === total}
          aria-label="Tuần sau"
          onClick={() => changeWeek(week + 1)}
        >
          Sau
          <ChevronRight size={17} />
        </button>
      </Actions>
    </>
  )
}

function Archive({ memory }: { memory: Memory }) {
  const c = memory.cat
  const day = memory.left - c.arrival + 1
  return (
    <div className="archive">
      {c.room && (
        <div className="photo-grid">
          {photos
            .filter((id) => c.room?.photos[id])
            .map((id) => (
              <Picture key={id} coat={coatOf(c)} moment={id} matching={id === "ball" && !!c.room?.woolPhoto} />
            ))}
        </div>
      )}
      <Suspense fallback={<small>Đang lấy ảnh…</small>}>
        {!!c.house?.rally?.flags.length && <RallyAlbum key={"flags-" + memory.left} cat={c} />}
        {!!c.house?.knocks?.photos.length && <SoiPhotos key={"soi-" + memory.left} cat={c} />}
        {!!c.house?.theatre?.cards?.length && <StagePictures key={memory.left} cat={c} />}
        {c.house?.va?.photo && <RugPicture cat={c} />}
        {!!c.house?.parties?.length && <KeepsakePhotos key={memory.left} cat={c} />}
        {c.boat?.reply && <BoatPhoto cat={c} />}
        {!!c.regulars?.groups?.length && <FairPhoto cat={c} album />}
        {c.regulars?.visits.some((v) => v.photo) && <FriendAlbum cat={c} />}
        {festival(c) !== undefined && <Festival cat={c} day={day} />}
        {c.pairPhotos && <Friend mode="album" cat={c} />}
        {day >= 14 && <Friend mode="reply" cat={c} day={day} />}
      </Suspense>
      <Signed cat={c} />
      <Notes cat={c} />
    </div>
  )
}

function PastCat({ m }: { m: Memory }) {
  const { g, meow } = useGame()
  const [visit, show] = useState(false)
  const remaining = Math.max(1, 7 - (g.day - m.left))
  return (
    <>
      <div className="center">
        <CatImage
          coat={coatOf(m.cat)}
          size={155}
          sleep={m.reason === "farewell"}
          pose={visit ? "happy" : undefined}
        />
        <p>
          {m.reason === "home"
            ? (m.owner || "Chủ mới") +
              " sẽ gửi ảnh đầu tiên của " +
              m.cat.name +
              " sau " +
              remaining +
              " ngày nữa."
            : m.reason === "shelter"
              ? "Bé đang ở trạm cứu hộ."
              : "Cảm ơn những ngày bên nhau."}
        </p>
      </div>
      {m.reason === "shelter" && (
        <button
          className="soft"
          onClick={() => {
            show(true)
            meow("happy")
          }}
        >
          {visit ? "Bé nhận ra bạn rồi!" : "Ghé thăm bé"}
        </button>
      )}
    </>
  )
}

export default function Album() {
  const { g, update } = useGame()
  const { current, memory: m, total, week } = albumSelection(g)
  const photo = useMemo(() => m && homePhoto(m, g.day, week), [m, g.day, week])
  const [more, expand] = useState(false)
  const tabs = useRef<HTMLDivElement>(null)
  useEffect(() => {
    tabs.current
      ?.querySelector('[aria-pressed="true"]')
      ?.scrollIntoView({ block: "nearest", inline: "nearest" })
  }, [m?.left])
  const multiple = g.album.length + Number(current) > 1
  const names = new Set(current ? [g.cat!.name] : [])
  const repeated = new Set<string>()
  for (const { cat } of g.album) {
    if (names.has(cat.name)) repeated.add(cat.name)
    names.add(cat.name)
  }
  function choose(left?: number, week?: number) {
    expand(false)
    update((s) => selectPage(s, left, week))
  }
  return (
    <Sheet title={photo && !multiple ? "Ảnh của " + photo.name : "Album kỷ niệm"}>
      {multiple && (
        <div ref={tabs} className="album-tabs" role="group" aria-label="Chọn bé">
          {current && (
            <button className={!m ? "gold" : "soft"} aria-pressed={!m} onClick={() => choose()}>
              <Heart size={17} fill="#f77e70" /> {g.cat!.name}
            </button>
          )}
          {g.album.map((item) => (
            <button
              key={item.left}
              className={item === m ? "gold" : "soft"}
              aria-pressed={item === m}
              onClick={() => choose(item.left)}
            >
              {item.cat.name}
              {repeated.has(item.cat.name) && " · Ngày " + item.left}
            </button>
          ))}
        </div>
      )}
      {!m &&
        (current ? (
          <>
            {!!g.cat!.house?.rally?.flags.length && <RallyAlbum cat={g.cat!} />}
            {!!g.cat!.house?.knocks?.photos.length && <SoiPhotos cat={g.cat!} />}
            {!!g.cat!.house?.theatre?.cards?.length && <StagePictures cat={g.cat!} />}
            {g.cat!.house?.va?.photo && <RugPicture cat={g.cat!} />}
            {!!g.cat!.house?.parties?.length && <KeepsakePhotos cat={g.cat!} />}
            {g.cat!.boat?.reply && <BoatPhoto cat={g.cat!} />}
            {!!g.cat!.regulars?.groups?.length && <FairPhoto cat={g.cat!} album />}
            {g.cat!.regulars?.visits.some((v) => v.photo) && <FriendAlbum cat={g.cat!} />}
            {festival(g.cat!) !== undefined && <Festival cat={g.cat!} day={age(g)} />}
            {g.cat!.pairPhotos && <Friend mode="album" cat={g.cat!} />}
          </>
        ) : (
          <p>Ảnh, giấy hứa và nhật ký của những bé từng sống cùng bạn sẽ ở đây.</p>
        ))}
      {m &&
        (photo ? (
          <Weekly key={m.left} photo={photo} total={total} turn={(n) => choose(m.left, n)}>
            <button className="album-archive" aria-expanded={more} onClick={() => expand(!more)}>
              <BookHeart size={21} />
              Những ngày bên {m.cat.name}
              <ChevronRight size={18} />
            </button>
            {more && <Archive memory={m} />}
          </Weekly>
        ) : (
          <>
            <PastCat key={m.left} m={m} />
            <Archive memory={m} />
          </>
        ))}
    </Sheet>
  )
}
