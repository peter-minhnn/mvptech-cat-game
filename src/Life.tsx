import { coatOf } from "./coats"
import { greeting } from "./trust"
import { drawCat, ink, modelSprite, paper } from "./pixels"
import { drawRoom, pairCanvas } from "./roomArt"
import { Explore, Friend, Photos } from "./RoomPanels"
import { isPair, photos } from "./room"
import { lazy, Suspense, useState, useTransition } from "react"
import { Notes } from "./Notes"
import { canInviteMuc, flavors } from "./flavor"
import { favoriteCheek, keeps, toys } from "./houseState"
import { LunchInvite } from "./LunchInvite"
import { canSail, boatPage } from "./boatState"
import { inProgress, offerGame } from "./match"
import { Download, PawPrint, BookHeart, Heart, Gift, ChevronRight, Fish } from "./icons"
import { Sheet, useGame, Line, Actions, CatImage } from "./shared"
import { albumSelection, openAlbum, weeksAway } from "./albumPage"
import { canExplore } from "./room"
import { fairGuests } from "./guestBook"
import { startRain } from "./skills"
import { festival, finale, invitation, visits } from "./neighbors"
import { mailFor } from "./postcard"
import { plotsFor } from "./gardenGame"
import { Signed } from "./PromiseText"
import { answerStory, favouriteGame, mailPhoto, secondMonth, storyFor, windowCharm } from "./events"
import { WindowCharm, drawCharm } from "./WindowCharm"
import { furniture } from "./furniture"
import {
  interview,
  age,
  canMeet,
  catPose,
  level,
  levels,
  candidates,
  homeScore,
  rehome,
  rewards,
  treasures,
  type Cat,
  type Game,
  type Report,
} from "./game"

const loadAlbum = () => import("./Album")
const Album = lazy(loadAlbum)

// Start the visible collections alongside the album instead of waiting
// for its component to mount. Archived weeks have their own cover.
function prepareAlbum(g: Game) {
  const { memory, total } = albumSelection(g)
  const cat = memory ? (total ? undefined : memory.cat) : g.cat
  void Promise.allSettled([
    loadAlbum(),
    cat?.house?.rally?.flags.length && import("./RallyAlbum"),
    cat?.house?.knocks?.photos.length && import("./SoiPhotos"),
    cat?.house?.theatre?.cards?.length && import("./TheatrePrint"),
    cat?.regulars?.visits.some((v) => v.photo) && import("./FriendPhoto"),
  ])
}
const Journey = lazy(() => import("./Journey"))
const RegularsPanel = lazy(() => import("./RegularsPanel"))
const RecipeBook = lazy(() => import("./RecipeBook"))
const Playdate = lazy(() => import("./Playdate"))
const Outing = lazy(() => import("./Outing"))
const Fair = lazy(() => import("./Fair"))

function Journal() {
  const game = useGame()
  const [opening, startOpening] = useTransition()
  const [visiting, startVisit] = useTransition()
  const [reading, startReading] = useTransition()
  const [tracking, startTrail] = useTransition()
  const [gardening, startGarden] = useTransition()
  const [traveling, startJourney] = useTransition()
  const [openingBook, startBook] = useTransition()
  const [openingFair, startFair] = useTransition()
  const [openingRecipes, startRecipes] = useTransition()
  const { g, open } = game,
    c = g.cat!
  const cheek = favoriteCheek(c)
  const cuddles = c.house?.cuddles
  const spots = cuddles?.day === age(g) ? cuddles.zones.length : 0
  const bellStep = c.house?.bellTrail?.path.length ?? 0
  const news = g.album.find((m) => weeksAway(m, g.day) > 0)
  const trip = canSail(g) && boatPage(c)
  const customers = c.regulars?.visits ?? []
  const unread = customers.filter((v) => !v.read).length
  const outings = customers.filter((v) => v.photo && !v.trip?.day).length
  const friends = fairGuests(c.regulars).length
  const groups = c.regulars?.groups?.length ?? 0
  const cards = customers.filter((v) => v.recipe)
  const baked = cards.filter((v) => v.recipe?.step === 2).length
  const total = (friends * (friends - 1)) / 2
  const mark = ((c.stamps - 1) % 7) + 1
  const charm = windowCharm(c)
  const next = invitation(g)
  const mail = mailFor(g)
  const plots = mail?.giftDay ? plotsFor(c, age(g)) : []
  return (
    <Sheet title={"Nhật ký của " + c.name}>
      <button
        className="journey-open gold"
        disabled={traveling}
        onClick={() => startJourney(() => open("journey"))}
      >
        <PawPrint fill="currentColor" />
        {traveling ? "Đang mở…" : "Hành trình của bé"}
        <ChevronRight />
      </button>
      {canExplore(c) && (
        <Line
          title="Chiếc chuông cuối hẻm"
          note={
            bellStep === 3
              ? "Chạm chuông ở cửa sổ để chơi cùng Sỏi."
              : bellStep
                ? "Chuyện của Sỏi • Phần " + (bellStep + 1) + "/3"
                : "Ai vừa gõ ba tiếng lên cửa kính?"
          }
        >
          <button className="soft" onClick={() => game.open("bellTrail")}>
            {bellStep === 3 ? "Gặp Sỏi" : bellStep ? "Đọc tiếp" : "Hé cửa"}
          </button>
        </Line>
      )}
      <h3>Thẻ điểm danh • {c.stamps} ngày chăm tốt</h3>
      <div className="stamps">
        {rewards.map((item, i) => (
          <span className={mark > i ? "earned" : ""} key={i}>
            <PawPrint size={26} fill="currentColor" />
            <b>{i + 1}</b>
            <small>{item}</small>
          </span>
        ))}
      </div>
      <small>Lỡ một ngày, dấu chân cũ vẫn ở đây. Hết 7 dấu, bé sẽ tặng bạn một món quà.</small>
      {canExplore(c) && (
        <Line
          title={
            c.house?.key?.days.length === 4
              ? "Tiếng chuông ngoài hiên"
              : c.house?.camp?.days.length === 8
                ? "Chiếc chìa khóa thứ ba"
                : "Căn cứ bí mật"
          }
          note={
            c.house?.key?.days.length === 4
              ? "Cùng Mây • " + (c.house.chime?.days.length ?? 0) + "/5 chương"
              : c.house?.camp?.days.length === 8
                ? "Cùng Mực • " + (c.house.key?.days.length ?? 0) + "/4 chương"
                : "Cùng Mực • " + (c.house?.camp?.days.length ?? 0) + "/8 chương"
          }
        >
          <button
            className="soft"
            onClick={() => {
              game.update((s) => {
                const h = (s.cat!.house ??= {})
                h.page =
                  h.key?.days.length === 4 ? "chime" : h.camp?.days.length === 8 ? "key" : "tent"
              })
              open("house")
            }}
          >
            {c.house?.key?.days.length === 4
              ? "Nghe chuông"
              : c.house?.camp?.days.length === 8
                ? "Xem chìa khóa"
                : "Đến lều"}
          </button>
        </Line>
      )}
      {!!c.house?.rally?.flags.length && (
        <Line title="Hội chân mèo" note={c.house.rally.days + " ngày thắng · " + c.house.rally.flags.length + "/3 lá cờ"}>
          <button className="soft" data-open-album onClick={() => openAlbum(game)}>Xem cờ</button>
        </Line>
      )}
      {canExplore(c) && c.house?.theatre && (
        <Line
          title="Rạp bóng tí hon"
          note={
            c.house.va?.photo && c.house.theatre.cue === 6
              ? "Vá đang đợi sau cánh gà."
              : c.house.theatre.cue < 6
                ? "Trăng rơi xuống ao • Cảnh " + (1 + Math.floor(c.house.theatre.cue / 2)) + "/3"
                : c.house.theatre.lamp
                  ? "Đèn cá bên gối"
                  : "Đèn trăng bên gối"
          }
        >
          <button className="soft" onClick={() => open("theatre")}>
            Rạp bóng
          </button>
        </Line>
      )}
      {canExplore(c) && c.house?.chime?.choices.length === 5 && (
        <Line
          title="Một chỗ trên thảm"
          note={
            c.house.va?.photo
              ? "Tấm thảm của hai bé"
              : c.house.va
                ? "Sợi len xanh đang đợi"
                : "Ai đã đẩy bóng lần nữa?"
          }
        >
          <button
            className="soft"
            onClick={() => {
              game.update((s) => {
                s.cat!.house!.page = "va"
              })
              open("house")
            }}
          >
            {c.house.va?.photo ? "Thăm Vá" : "Gặp Vá"}
          </button>
        </Line>
      )}
      {(!!cheek || !!c.house?.toys?.length || !!cuddles?.days || !!spots) && (
        <Line
          title="Những điều bé thích"
          note={[
            cheek ? "Vuốt má bên " + (cheek < 0 ? "trái" : "phải") : "",
            cuddles?.days ? "Đạp sữa " + cuddles.days + " ngày" : "",
            spots && spots < 3 ? "Đã nựng " + spots + "/3 chỗ hôm nay" : "",
            c.house?.toys?.length ? toys[keeps(c.house)] : "",
            c.taste?.found ? flavors[c.taste.favorite] : "",
          ]
            .filter(Boolean)
            .join(" • ")}
        >
          {canExplore(c) && (
            <button className="soft" onClick={() => open("play")}>
              Vuốt ve
            </button>
          )}
        </Line>
      )}
      {c.taste && (
        <Line
          title={
            c.taste.found
              ? "Món tủ của bé • " + flavors[c.taste.favorite]
              : "Bé đã thử • " + flavors[c.taste.first]
          }
          note={
            c.taste.found
              ? "Từ ngày " + c.taste.found + ", bé cứ khều túi này mỗi khi đói."
              : "Bữa phụ tới, thử thêm vị " +
                flavors[c.taste.first === "tuna" ? "chicken" : "tuna"].toLowerCase() +
                " nhé."
          }
        >
          {c.refill && !c.refill.food && canExplore(c) && (
            <button className="soft" onClick={() => open("food")}>
              Bữa phụ
            </button>
          )}
        </Line>
      )}
      {trip && (
        <Line
          title="Thuyền giấy của Mực"
          note={
            trip === "regatta"
              ? "Mực đã gấp hai chiếc thuyền."
              : c.boat?.photo
                ? "Đã lưu ảnh đêm hoa đăng trong Album."
                : c.boat?.best
                  ? "Mực đang đợi bé thả đèn."
                  : c.boat?.read
                    ? "Vẽ một lá cờ gửi lại cho Mực."
                    : "Có một mẩu thư trong lòng thuyền."
          }
        >
          <div style={{ display: "grid", gap: 10, flexShrink: 0 }}>
            <button
              className="gold"
              disabled={opening}
              onClick={() => startOpening(() => open(trip))}
            >
              {trip === "regatta"
                ? "Đua thuyền"
                : c.boat?.photo
                  ? "Xem ảnh"
                  : c.boat?.best
                    ? "Thả đèn"
                    : c.boat
                      ? "Tiếp tục"
                      : "Thả thuyền"}
            </button>
            {c.boat?.reply && (
              <button
                className="soft"
                disabled={opening}
                onClick={() => startOpening(() => open("boat"))}
              >
                Đọc thư
              </button>
            )}
          </div>
        </Line>
      )}
      {(c.lunch || canInviteMuc(g)) && (
        <Line
          title="Bữa trưa bên cửa sổ"
          note={
            c.lunch?.day
              ? "Ngày " +
                c.lunch.day +
                (c.lunch.flavor === c.taste?.favorite
                  ? " • Hai chiếc trán chạm nhau."
                  : " • Hai đứa đổi tô cho nhau.")
              : c.lunch
                ? "Mực vẫn chờ chiếc tô xanh."
                : "Bé tha thêm một chiếc tô để mời Mực."
          }
        >
          {canMeet(g) && <LunchInvite journal />}
        </Line>
      )}
      <Line
        title="Khách quen của bé"
        note={
          customers.length
            ? [
                unread && unread + " thư mới",
                outings && outings + " lời mời",
                customers.length + "/6 dấu",
              ]
                .filter(Boolean)
                .join(" · ")
            : "Nhận lương để có dấu đầu tiên."
        }
      >
        <button
          className={unread || outings ? "gold" : "soft"}
          disabled={openingBook}
          onClick={() => startBook(() => open("regulars"))}
        >
          {openingBook ? "Đang mở…" : "Mở sổ"}
        </button>
      </Line>
      {groups > 0 && (
        <Line
          title="Sổ bánh của bé"
          note={
            cards.length
              ? cards.length + "/6 thẻ · Đã làm " + baked + " bánh"
              : "Nhận lương ở Quầy bánh chợ đêm để mở thẻ."
          }
        >
          {cards.length > 0 && (
            <button
              className={cards.length > baked ? "gold" : "soft"}
              disabled={openingRecipes}
              onClick={() => startRecipes(() => open("recipes"))}
            >
              {openingRecipes ? "Đang mở…" : "Sổ bánh"}
            </button>
          )}
        </Line>
      )}
      {friends > 0 && (
        <Line
          title="Ngày hội khu phố"
          note={
            friends < 2
              ? "Ghé thêm một nhà để mở hội nhé!"
              : !canExplore(c)
                ? "Đợi bé thức và khỏe lại nhé!"
                : c.regulars?.fair
                  ? "Dây cờ vẫn chờ bé đấy!"
                  : groups
                    ? groups + "/" + total + " ảnh nhóm"
                    : "Bạn bè mang quà đến rồi!"
          }
        >
          {friends >= 2 && canExplore(c) && (
            <button
              className={groups < total ? "gold" : "soft"}
              disabled={openingFair}
              onClick={() => startFair(() => open("fair"))}
            >
              {openingFair
                ? "Đang mở…"
                : c.regulars?.fair
                  ? "Bày tiếp"
                  : groups === total
                    ? "Xem hội"
                    : "Vào hội"}
            </button>
          )}
        </Line>
      )}
      {plots.length > 0 && (
        <Line
          title="Vườn sao bên cửa sổ"
          note={
            plots.some((p) => p.stage === "seed")
              ? "Bé nhặt được hạt sao!"
              : plots.some((p) => p.stage === "bud" || p.stage === "soil")
                ? "Cùng bé hứng sương tưới cây nhé!"
                : plots.some((p) => p.stage === "bloom" && !p.plant?.visit?.photo)
                  ? "Có khách ghé vườn! Cùng bé chụp ảnh nhé."
                  : plots.length === 1 && plots[0].stage === "bloom"
                    ? "Đã nở 1/2 loài. Thử lối khác trong giấc mơ tới nhé!"
                    : plots.filter((p) => p.stage === "bloom").length + "/2 loài đã nở"
          }
        >
          <button
            className="gold"
            disabled={gardening}
            onClick={() => startGarden(() => open("garden"))}
          >
            {gardening ? "Đang mở…" : "Vào vườn"}
          </button>
        </Line>
      )}
      {mail?.reply && (
        <Line
          title="Theo dấu chân Mực"
          note={
            mail.giftDay
              ? "Đã nhận quà • Ngày " + mail.giftDay
              : (mail.reply.ink === "red" ? "Đỏ son" : "Xanh biển") + " • " + mail.step + "/3"
          }
        >
          <button
            className={mail.giftDay ? "soft" : "gold"}
            disabled={tracking}
            onClick={() => startTrail(() => open("trail"))}
          >
            {tracking
              ? "Đang mở…"
              : mail.giftDay
                ? "Xem quà"
                : mail.step === 3
                  ? "Mở quà"
                  : mail.step
                    ? "Tìm tiếp"
                    : "Tìm quà"}
          </button>
        </Line>
      )}
      {mail && (
        <Line
          title="Bưu thiếp từ Mực"
          note={
            mail.reply
              ? "Đã hồi âm • Ngày " + mail.reply.day
              : mail.read
                ? "Đang chờ dấu chân"
                : "Thư mới • Ngày " + mail.arrived
          }
        >
          <button
            className={mail.reply ? "soft" : "gold"}
            disabled={reading}
            onClick={() => startReading(() => open("postcard"))}
          >
            {reading ? "Đang mở…" : mail.reply ? "Xem thư" : mail.read ? "Hồi âm" : "Đọc thư"}
          </button>
        </Line>
      )}
      {canMeet(g) && (
        <Line
          title="Bạn bên cửa sổ"
          note={
            next !== undefined
              ? "Có khách ghé • Lần " + (next + 1) + "/" + (finale + 1)
              : visits(c).length > finale
                ? "Đêm hội trên mái"
                : "Đã gặp hôm nay • Hẹn ngày mai"
          }
        >
          <button
            className={next === undefined ? "soft" : "gold"}
            disabled={visiting}
            onClick={() => startVisit(() => open("neighbors"))}
          >
            {visiting ? "Đang mở…" : next === undefined ? "Xem lại" : "Gặp bạn"}
          </button>
        </Line>
      )}
      {news && (
        <Line title="Tin từ nhà mới" note={news.cat.name + " · Tuần " + weeksAway(news, g.day)}>
          <button
            className="soft"
            data-open-mail
            disabled={opening}
            onClick={() => startOpening(() => openAlbum(game, news.left))}
          >
            Ảnh mới nhất
          </button>
        </Line>
      )}
      <Line
        title={"Khoảnh khắc • " + Object.keys(c.room?.photos ?? {}).length + "/" + photos.length}
        note="Chạm vào đồ vật trong phòng để tìm ảnh mới."
      >
        <button className="soft" onClick={() => open("photos")}>
          Xem ảnh
        </button>
      </Line>
      <Line
        title={
          <>
            <Gift size={18} /> Quà bé tha về • {new Set(c.gifts).size}/4
          </>
        }
        note={
          c.gifts.length
            ? [...new Set(c.gifts)].join(", ")
            : "Gom đủ bộ để mở dây cờ trang trí phòng."
        }
      />
      {c.gifts.length >= treasures.length && <p className="accent">Đã treo dây cờ trong phòng!</p>}
      {c.choices && (
        <Line
          title={"Bưu điện bên cửa sổ • " + Object.keys(c.choices).length + " chuyện"}
          note={[
            ["Hộp bên kệ", "Khăn sọc"][c.choices[1]],
            favouriteGame(c),
            ["Dấu mặt trời", "Dấu trăng khuyết"][c.choices[14]],
            ["Cá đỏ", "Lá xanh"][c.choices[32]],
            ["Kẹp sao vàng", "Kẹp trái tim"][c.choices[52]],
          ]
            .filter(Boolean)
            .join(" · ")}
        />
      )}
      {charm && (
        <div className="charm-page">
          <WindowCharm {...charm} />
          <div>
            Kỷ vật bên cửa sổ
            <small>
              {charm.shape === 0 ? "Cá vàng" : "Ngôi sao"} của {c.name} và Mực
            </small>
          </div>
        </div>
      )}
      {age(g) >= 14 && (
        <Suspense fallback={<small className="journal-loading">Đang lấy ảnh từ Mực…</small>}>
          <Friend mode="reply" cat={c} day={age(g)} />
        </Suspense>
      )}
      {canMeet(g) && (
        <Line
          title={"Ảnh đôi • " + Object.keys(c.pairPhotos ?? {}).length + "/4"}
          note="Mỗi tính cách mở một tấm ảnh."
        >
          <button className="soft" onClick={() => open("friend")}>
            Chơi cùng Mực
          </button>
        </Line>
      )}
      <Line
        title="Báo cáo 30 ngày"
        note={!c.reports.length ? "Có sau 30 ngày ở cùng nhau." : undefined}
      >
        <button className="soft" disabled={!c.reports.length} onClick={() => open("report")}>
          Xem thẻ
        </button>
      </Line>
      {c.lessons?.keepsake && (
        <Line title="Bí mật ngày mưa" note={"Ngày " + c.lessons.keepsake + " • Dấu chân trên kính"}>
          <button
            className="soft"
            disabled={!canExplore(c)}
            onClick={() => {
              game.update(startRain)
              open("rainPaw")
            }}
          >
            Xem lại
          </button>
        </Line>
      )}
      <Notes cat={c} />
      <Actions>
        <button className="soft" onClick={() => open("promise")}>
          Giấy hứa
        </button>
        <button
          className="soft"
          data-open-album
          disabled={opening}
          onClick={() => {
            prepareAlbum(g)
            startOpening(() => open("album"))
          }}
        >
          {opening ? "Đang mở…" : "Album"}
        </button>
      </Actions>
    </Sheet>
  )
}
const checklist = [
  "Hỏi ý kiến cả nhà và chủ nhà.",
  "Dự trù tiền ăn, cát và quỹ khám bệnh.",
  "Chuẩn bị nhà an toàn và người trông khi đi vắng.",
  "Sẵn sàng chăm bé suốt hơn 15 năm.",
]
async function saveCard(cat: Cat, r: Report) {
  await document.fonts.load("48px VT323", "Mèo Ơi! Ngày bên")
  const canvas = document.createElement("canvas")
  canvas.width = 1140
  canvas.height = 1300
  const ctx = canvas.getContext("2d")!
  ctx.imageSmoothingEnabled = false
  ctx.fillStyle = "#e3a095"
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  const room = document.createElement("canvas")
  room.width = 285
  room.height = 270
  const frame = cat.room?.frame
  drawRoom(room.getContext("2d")!, 285, {
    nook: cat.choices?.[1],
    stamp: cat.choices?.[14],
    coat: coatOf(cat),
    clip: cat.choices?.[52],
    photo: isPair(frame) ? await pairCanvas(coatOf(cat), frame) : frame,
    post: !!cat.items.post,
    lights: festival(cat),
  })
  ctx.drawImage(room, 0, 55, 285, 145, 0, 0, 1140, 580)
  const charm = windowCharm(cat)
  if (charm) {
    // Draw on the final pixel grid, above the title panel.
    const { win, windowY } = furniture(room.width)
    ctx.save()
    ctx.translate((win + 24) * 4 - 24, (windowY + 2 - 55) * 4)
    ctx.scale(2, 2)
    drawCharm(ctx, charm)
    ctx.restore()
  }
  const pet = document.createElement("canvas")
  pet.width = 112
  pet.height = 112
  drawCat(pet.getContext("2d")!, coatOf(cat), "happy")
  ctx.drawImage(pet, 690, 60, 448, 448)
  function block(x: number, y: number, w: number, h: number) {
    ctx.fillStyle = ink
    ctx.fillRect(x, y, w, h + 10)
    ctx.fillStyle = paper
    ctx.fillRect(x + 6, y + 6, w - 12, h - 12)
  }
  block(48, 116, 630, 230)
  block(40, 535, 1060, 720)
  ctx.textAlign = "center"
  function print(text: string, y: number, size = 48, color = ink, x = 570, width = 990) {
    ctx.fillStyle = color
    ctx.font = size + "px VT323"
    ctx.fillText(text, x, y, width)
  }
  print("Mèo Ơi!", 219, 98, ink, 363, 560)
  print(r.days + " ngày bên " + cat.name, 295, 60, "#b34f45", 363, 560)
  print("Đã dọn cát " + r.litter + " lần", 627)
  print("Đã trả " + r.paid + " xu tiền thú y", 699)
  print("Quên cho ăn " + r.unfed + " ngày", 771)
  print("Bạn đã sẵn sàng cho một bé mèo thật chưa?", 883, 52, "#ae473d")
  checklist.forEach((line, i) => print(line, 972 + i * 69, 44))
  const link = document.createElement("a")
  link.download = "meo-oi-" + r.days + "-ngay.png"
  link.href = canvas.toDataURL()
  link.click()
}
function ReportCard() {
  const { g } = useGame(),
    c = g.cat!
  const [page, setPage] = useState(0)
  const r = c.reports[page]
  return (
    <Sheet title={r.days + " ngày bên " + c.name}>
      <div className="center">
        <CatImage coat={coatOf(c)} size={94} />
      </div>
      <Line title="Số lần dọn cát">{r.litter} lần</Line>
      <Line title="Tiền thú y đã trả">{r.paid} xu</Line>
      <Line title="Quên cho ăn">{r.unfed} ngày</Line>
      <h3>Bạn đã sẵn sàng cho một bé mèo thật chưa?</h3>
      {checklist.map((line) => (
        <small key={line}>□ {line}</small>
      ))}
      <Actions>
        {c.reports.length > 1 && (
          <button className="soft" onClick={() => setPage((page + 1) % c.reports.length)}>
            Thẻ khác
          </button>
        )}
        <button className="gold" onClick={() => saveCard(c, r)}>
          <Download size={19} />
          Lưu thẻ
        </button>
      </Actions>
    </Sheet>
  )
}
function Leaving() {
  const { g, panel, update, open, close } = useGame()
  const c = g.cat!
  const count = c.interviews.length
  if (panel === "leave")
    return (
      <Sheet title="Giấy hứa">
        <Signed cat={c} />
        <small>
          Hãy tìm một mái nhà tốt cho bé. Bạn sẽ chờ 7 ngày trước khi có thể đón một bé khác.
        </small>
        <Actions>
          <button className="soft" onClick={() => open("interview")}>
            Tìm chủ mới
          </button>
          <button className="soft" onClick={() => open("shelter")}>
            Gửi trạm cứu hộ
          </button>
          <button className="gold" onClick={close}>
            Ở lại cùng bé
          </button>
        </Actions>
      </Sheet>
    )
  if (panel === "shelter")
    return (
      <Sheet title="Gửi trạm cứu hộ">
        <p>
          600 xu là tiền lo cho bé đến khi tìm được nhà mới. Bạn có thể ghé thăm {c.name} ở trạm qua
          album. Sau 7 ngày bạn mới được đón bé khác.
        </p>
        <Actions>
          <button className="soft" onClick={close}>
            Ở lại
          </button>
          <button
            className="gold"
            disabled={g.coins < 600}
            onClick={() => {
              update((s) => rehome(s, -1))
              close()
            }}
          >
            Gửi bé • 600 xu
          </button>
        </Actions>
      </Sheet>
    )
  return (
    <Sheet title="Tìm chủ mới">
      <p>
        Mỗi ngày gặp một người. Sau 3 cuộc phỏng vấn, hãy chọn nhà có điểm từ {homeScore(c)} trở lên,
        bằng hoặc hơn nhà bạn.
      </p>
      <small>Gia đình mới sẽ gửi một tấm ảnh của {c.name} vào Album mỗi tuần.</small>
      {candidates.map(([name, desc, score], i) => (
        <Line
          title={i < count ? name + " • " + score + "/100" : name}
          note={i < count ? desc : "Chưa phỏng vấn"}
          key={i}
        >
          {count === 3 && (
            <button
              className="soft"
              disabled={score < homeScore(c)}
              onClick={() => {
                update((s) => rehome(s, i))
                close()
              }}
            >
              Chọn nhà
            </button>
          )}
        </Line>
      ))}
      {count < 3 && (
        <Actions>
          <button
            className="gold"
            disabled={c.interviews.at(-1) === g.day}
            onClick={() => update(interview)}
          >
            {c.interviews.at(-1) === g.day ? "Hẹn ngày mai" : "Phỏng vấn " + candidates[count][0]}
          </button>
        </Actions>
      )}
    </Sheet>
  )
}
const SessionMeter = lazy(() =>
  import("./model/SessionMeter").catch(() => ({
    default: () => (
      <Line title="Độ mượt 3D" note="Chưa tải được công cụ đo. Hãy tải lại trang khi có mạng." />
    ),
  })),
)

function SettingsPanel() {
  const { g, update, open, toggleTrial } = useGame()
  const params = new URLSearchParams(location.search)
  const preview = params.get("3d") === "1"
  const [confirm, setConfirm] = useState(false)
  const [error, setError] = useState(false)
  const change = () => {
    setError(!toggleTrial())
    setConfirm(false)
  }
  const flags = [
    ["kids", "Chế độ trẻ em", "Khi chia tay, bé sẽ về sống ở trạm cứu hộ."],
    ["motion", "Chuyển động", "Hiệu ứng mưa và chuyển động của bé."],
  ] as const
  return (
    <Sheet title={g.quick ? "Cài đặt · Bản thử" : "Cài đặt"}>
      {confirm ? (
        <>
          <h3>Quay về bản chính?</h3>
          <p>
            Bản thử sẽ bị xóa. Xu, ảnh và ngày đã chơi thử không chuyển sang bản chính. Bản chính vẫn
            tính những ngày thực đã trôi qua.
          </p>
          <Actions>
            <button className="soft" onClick={() => setConfirm(false)}>
              Thử tiếp
            </button>
            <button className="gold" onClick={change}>
              Về bản chính
            </button>
          </Actions>
        </>
      ) : (
        <>
          {flags.map(([key, title, note]) => (
            <Line title={title} note={note} key={key}>
              <button
                role="switch"
                aria-label={title}
                aria-checked={g[key]}
                className="toggle"
                onClick={() =>
                  update((s) => {
                    s[key] = !s[key]
                  })
                }
              >
                <span />
              </button>
            </Line>
          ))}
          <Line
            title="Chơi thử nhiều ngày"
            note={
              g.quick
                ? "Đang chơi trên bản sao. Tắt để về bản chính."
                : "Tạo bản sao để chuyển ngày tùy ý. Bản chính vẫn theo lịch thật."
            }
          >
            <button
              role="switch"
              aria-label="Chơi thử nhiều ngày"
              aria-checked={g.quick}
              className="toggle"
              onClick={() => (g.quick ? setConfirm(true) : change())}
            >
              <span />
            </button>
          </Line>
          {error && (
            <p className="accent" role="alert">
              Chưa thể chuyển bản lưu. Hãy kiểm tra bộ nhớ và các thẻ đang mở game.
            </p>
          )}
          {g.quick && (
            <button className="gold" onClick={() => open("tomorrow")}>
              Sang ngày mới
            </button>
          )}
          {!params.has("kiemtra") && !g.quick && (
            <Line title="Phòng 3D" note="Bản 3D chơi trên bản sao riêng, chỉ lưu trong thẻ này.">
              <button className="soft" onClick={() => location.assign(preview ? "./" : "?3d=1")}>
                {preview ? "Về 2D" : "Thử 3D"}
              </button>
            </Line>
          )}
          {preview && modelSprite && !params.has("kiemtra") && (
            <Suspense fallback={<Line title="Độ mượt 3D" note="Đang tải công cụ đo…" />}>
              <SessionMeter />
            </Suspense>
          )}
          <Line title="Cách chơi" note="Tiến trình tự lưu trên trình duyệt này.">
            <button className="soft" onClick={() => open("help")}>
              <ChevronRight aria-label="Cách chơi" />
            </button>
          </Line>
          {g.cat?.signed && !g.cat.deadline && (
            <button className="link" onClick={() => open("leave")}>
              Không nuôi nữa
            </button>
          )}
          <Actions>
            <button
              className="soft"
              onClick={() => {
                prepareAlbum(g)
                open("album")
              }}
            >
              <BookHeart size={18} />
              Album kỷ niệm
            </button>
            {g.cat?.signed && !g.cat.deadline && (
              <button className="soft" onClick={() => open("sitter")}>
                Nhờ người trông
              </button>
            )}
          </Actions>
        </>
      )}
    </Sheet>
  )
}
function TrialDays() {
  const { step, back, g } = useGame()
  const [days, choose] = useState(1)
  const currentDay = g.cat?.signed ? age(g) : g.day
  return (
    <Sheet title="Bản thử · Chuyển ngày">
      <p>Chọn số ngày trôi qua trong bản thử. Bản chính không đổi.</p>
      <div className="trial-days" role="group" aria-label="Số ngày">
        {[1, 3, 7, 30].map((n) => (
          <button
            key={n}
            className={days === n ? "gold" : "soft"}
            aria-pressed={days === n}
            onClick={() => choose(n)}
          >
            {n} ngày
          </button>
        ))}
      </div>
      <p role="status">
        Ngày {currentDay} → ngày {currentDay + days}. Việc chưa làm sẽ tính là bỏ lỡ.{" "}
        {days >= 7 && "Nếu vắng lâu, bé có thể phải vào viện."}
      </p>
      <Actions>
        <button className="soft" onClick={back}>
          Ở lại
        </button>
        <button className="gold" onClick={() => step(days)}>
          {days === 1 ? "Sang ngày mới" : "Qua " + days + " ngày"}
        </button>
      </Actions>
    </Sheet>
  )
}
function LetterMark({ choice }: { choice?: 0 | 1 }) {
  return (
    <span className="letter-mark" aria-hidden>
      {choice === 0 ? (
        <Fish size={26} fill="#c63c39" />
      ) : choice === 1 ? (
        <svg width={26} height={26} viewBox="0 0 16 16" shapeRendering="crispEdges">
          <path fill="#437752" d="M9 2h6v5h-1v3h-2v2H9v1H5v-1H4v-1H3V7h1V5h2V3h3z" />
          <path
            fill="#9fca68"
            d="M13 3h1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v1H5v1H4v1H3v1H1v-2h2v-1h1v-1h1v-1h1V9h1V8h1V7h1V6h1V5h1V4h2z"
          />
        </svg>
      ) : (
        <PawPrint size={24} fill="#a54a43" />
      )}
    </span>
  )
}
function Story() {
  const game = useGame()
  const { g, update, close, open, meow } = game
  const chapter = storyFor(g)
  const c = g.cat!
  if (!chapter) return null
  const answer = c.choices?.[age(g)]
  const outcome = answer !== undefined ? chapter.choices[answer] : undefined
  const next = outcome?.[2]
  const charm = windowCharm(c)
  const monthTwo = secondMonth.includes(age(g))
  const photo = monthTwo ? mailPhoto(c) : undefined
  const friend = [9, 13].includes(age(g)) || monthTwo
  const showPhoto = age(g) === 14 && !outcome
  const actions = {
    fish: "Vồ cá giấy",
    food: "Giờ ăn",
    play: "Chơi cùng bé",
    brush: "Chải lông",
    sitter: "Chọn ngày",
    vet: "Đi khám",
  }
  return (
    <Sheet title={chapter.title}>
      {age(g) !== 14 && (
        <small className={monthTwo ? "post-date" : "center"}>
          {monthTwo && <LetterMark choice={c.choices?.[32]} />}
          {chapter.letter
            ? "Cá giấy đưa thư · " + chapter.letter + "/3"
            : "Bưu điện bên cửa sổ · Ngày " + age(g)}
        </small>
      )}
      {showPhoto ? (
        <Friend mode="reply" cat={c} day={age(g)} prompt={chapter.text} />
      ) : photo ? (
        <Friend mode="picture" cat={c} id={photo} />
      ) : friend || chapter.letter || (age(g) === 6 && charm) ? (
        <div className="story-pair">
          <CatImage animated coat={coatOf(c)} pose={outcome ? "happy" : catPose(g)} />
          {chapter.letter ? (
            <WindowCharm shape={0} ribbon={1} pendant={undefined} />
          ) : (
            charm && <WindowCharm {...charm} />
          )}
          {(friend || chapter.letter) && <CatImage coat="calico" pose={outcome ? "happy" : "normal"} />}
        </div>
      ) : (
        <div className="center">
          <CatImage animated size={136} coat={coatOf(c)} pose={outcome ? "happy" : catPose(g)} />
        </div>
      )}
      {outcome ? (
        <div role="status">
          <h3 className="accent">{outcome[0]}</h3>
          <p>{outcome[1]}</p>
        </div>
      ) : (
        !showPhoto && <p>{chapter.text}</p>
      )}
      <Actions>
        {outcome ? (
          <>
            <button className={next ? "soft" : "gold"} onClick={close}>
              Về với bé
            </button>
            {monthTwo && photo && (
              <button className="soft" onClick={() => openAlbum(game)}>
                Xem ảnh đôi
              </button>
            )}
            {([7, 14, 16].includes(age(g)) || (monthTwo && !photo)) && canMeet(g) && (
              <button className="soft" onClick={() => open("friend")}>
                Chơi cùng Mực
              </button>
            )}
            {next && !(next === "fish" && inProgress(c) && c.match?.mode !== "fish") && (
              <button
                className="gold"
                onClick={() => {
                  close()
                  if (next === "fish") {
                    update((s) => offerGame(s.cat!, "fish"))
                    open("games")
                  } else open(next)
                }}
              >
                {actions[next]} <ChevronRight size={18} />
              </button>
            )}
          </>
        ) : (
          chapter.choices.map(([label], i) => (
            <button
              className="soft"
              key={label}
              onClick={() => {
                update((s) => answerStory(s, i === 0 ? 0 : 1))
                meow("happy")
              }}
            >
              {label}
            </button>
          ))
        )}
      </Actions>
    </Sheet>
  )
}
export function LifePanels() {
  const { g, panel, close } = useGame()
  if (panel === "settings") return <SettingsPanel />
  if (panel === "fair" && g.cat && canExplore(g.cat) && fairGuests(g.cat.regulars).length >= 2)
    return (
      <Suspense
        fallback={
          <div className="notice" role="status">
            Đang mở hội…
          </div>
        }
      >
        <Fair />
      </Suspense>
    )
  if (
    (panel === "playdate" || panel === "outing") &&
    g.cat?.regulars?.invited !== undefined &&
    canExplore(g.cat)
  )
    return (
      <Suspense
        fallback={
          <div role="status" className="notice">
            {panel === "outing" ? "Đang sang nhà bạn…" : "Đang đón bạn…"}
          </div>
        }
      >
        {panel === "outing" ? <Outing /> : <Playdate />}
      </Suspense>
    )
  // Keep the journal visible and usable while the first photo loads.
  if (
    panel === "album" ||
    ((panel === "book" || panel === "journey" || panel === "regulars" || panel === "recipes") && g.cat)
  )
    return (
      <Suspense
        fallback={
          <div role="status" className="notice">
            {panel === "regulars" || panel === "recipes"
              ? "Đang mở sổ…"
              : panel === "journey"
                ? "Đang mở hành trình…"
                : "Đang lấy ảnh…"}
          </div>
        }
      >
        {panel === "album" ? (
          <Album />
        ) : panel === "journey" ? (
          <Journey />
        ) : panel === "regulars" ? (
          <RegularsPanel />
        ) : panel === "recipes" ? (
          <RecipeBook />
        ) : (
          <Journal />
        )}
      </Suspense>
    )
  if (panel === "help")
    return (
      <Sheet title="Mỗi ngày với bé">
        <p>
          Vào Nhật ký → Hành trình của bé để xem việc hôm nay. Chạm một mốc để chơi hoặc xem cách mở.
        </p>
        <p>
          Chạm vào Bụng, Sạch, Khỏe và Vui để chăm bé. Khi đủ bốn dấu tích, bé gắn bó với bạn thêm một
          ngày. Xu không mua được tình cảm.
        </p>
        <p>
          Sau bữa ăn, để ý xem bé thích đi đâu. Chạm vào đồ vật trong phòng và tìm ba dấu vết để lưu ảnh.
          Chạm khung ảnh trên tường để xem gợi ý và chọn ảnh treo.
        </p>
        <p>
          Chạm tên bé để xem tính cách và kỷ niệm. Mỗi ngày tự chăm đủ giúp bé tin bạn hơn. Thử chạm vào
          trái tim mới ở mốc 3, 10, 30 và 100 ngày gắn bó. Đủ 14 dấu chân, xem lại bé đã lớn thế nào.
        </p>
        <p>
          Từ ngày 7, vào Chơi → Chơi cùng Mực để mở ảnh đôi. Chạm một ảnh trong Album để treo lên tường.
          Chạm phong bì vàng ở cửa sổ để gặp mèo hàng xóm. Mỗi ngày có một lần gặp mới. Ba ngày sau đêm
          hội, chạm phong bì xanh để đọc bưu thiếp của Mực và gửi lại dấu chân. Sau đó chạm dấu chân ở
          cửa sổ để tìm quà. Nếu bí, bấm Đánh hơi để bé chỉ đường.
        </p>
        <p>
          Vào Chơi → Trò chơi để thi cùng bé trong 20 giây. Kết thúc lượt với ít nhất một điểm sẽ tính
          cho mục Vui. Đom đóm chỉ xuất hiện từ 19 giờ đến trước 6 giờ theo giờ thiết bị.
        </p>
        <p>
          Kéo ngón tay trên thảm để bé chạy theo. Khi bé tha cần câu đến, chạm vào bé để chơi. Bạn cũng
          có thể dùng các phím mũi tên để nhắm và Enter để chọn trong trò chơi.
        </p>
        <p>
          Ăn và cát tốn 30 xu mỗi ngày. Sau khi chơi bóng hoặc sau 3 giờ, bé có thể ăn uống thêm, tối đa
          3 bữa. Chỉ bữa đầu tính vào dấu chân. Thử cá ngừ và thịt gà trong hai bữa phụ để biết món tủ
          của bé. Từ ngày 7, khi đã biết món tủ, ăn xong bữa phụ có thể mời Mực. Bạn được làm tối đa 3
          ca. Đạt 5 điểm trong 30 giây là nhận xu ngay. Phòng khám cho trả dần và chừa tiền ăn, cát hôm
          nay.
        </p>
        <p>
          Vào Cửa hàng → Trang trí phòng để thử giỏ và thảm. Chạm vào tranh để chơi với bé. Mỗi mẫu chỉ
          mua một lần, sau đó đổi lại miễn phí.
        </p>
        <p>Ngày mới bắt đầu lúc nửa đêm trên thiết bị. Nếu bận, nhờ người trông trước tối đa 14 ngày.</p>
        <p>
          Chọn Chơi thử nhiều ngày trong Cài đặt để thử trên bản sao. Chạm nút Thử màu vàng rồi tắt chế
          độ này để về bản chính.
        </p>
        <p>
          Vắng 2 ngày cần dỗ bằng pate, 3–4 ngày khám 100 xu, 5–6 ngày nhập viện 250 xu. Sau 7 ngày bé
          mất một mạng. Bệnh viện chờ 7 ngày từ khi bạn trở lại, trừ khi đã hết 9 mạng.
        </p>
      </Sheet>
    )
  if (panel === "tomorrow" && g.quick) return <TrialDays />
  if (!g.cat) return null
  if (panel === "friend" && canMeet(g)) return <Friend mode="game" />
  if (panel === "explore") return <Explore />
  if (panel === "photos" || panel === "recent") return <Photos />
  if (panel === "newday") return <NewDay />
  if (panel === "report") return <ReportCard />
  if (panel === "story") return <Story />
  if (panel === "promise")
    return (
      <Sheet title="Giấy hứa">
        <Signed cat={g.cat} />
        <Actions>
          <button className="gold" onClick={close}>
            <Heart /> Về với bé
          </button>
        </Actions>
      </Sheet>
    )
  if (["interview", "leave", "shelter"].includes(panel)) return <Leaving />
  return null
}

const BeddingArt = lazy(() => import("./BeddingArt"))
function NewDay() {
  const { g, update, meow, close, open } = useGame(),
    c = g.cat!
  const hello = c.missed ? undefined : greeting(c)
  const dream = c.log.find((entry) => entry.day === age(g) && entry.dream)
  const morning = c.log.find((entry) => entry.day === age(g) && entry.rest)
  const recovery = c.log.find((entry) => entry.day === age(g) && entry.recovery)
  const warnings = [
    "",
    "Bé meo ở cửa, tô trống và chậu cát đầy. Chăm như ngày thường nhé.",
    "Bé dỗi, quay lưng lại. Nhớ dỗ bé bằng pate.",
    "Bé ốm và bỏ ăn, cần khám 100 xu.",
    "Bé cần khám 100 xu. Nếu kéo dài thêm một ngày, bé sẽ phải nhập viện.",
    "Bé cần nhập viện, chi phí 250 xu.",
    "Bé cần nhập viện 250 xu. Nếu không chăm hôm nay, bé sẽ mất một mạng.",
  ]
  return (
    <Sheet title={"Ngày " + age(g) + " bên " + c.name} lock>
      <div className="center">
        <CatImage
          animated
          coat={coatOf(c)}
          pose={hello?.pose ?? catPose(g)}
          reaction={hello}
          size={149}
        />
      </div>
      <p className="center">
        {warnings[c.missed] || recovery?.text || dream?.text || levels[level(c)][2]}
      </p>
      {morning?.rest && (
        <div className="rest-memory">
          <Suspense fallback={null}>
            <BeddingArt item={morning.rest} morning />
          </Suspense>
          <p>{morning.text}</p>
        </div>
      )}
      {c.missed > 0 && (
        <small className="center">
          Đã bỏ lỡ {c.missed} ngày. Sau 7 ngày bé sẽ mất một mạng. Phòng khám luôn cho trả dần.
        </small>
      )}
      {c.sitterUntil >= g.day && <small className="center">Đã có người trông bé hôm nay.</small>}
      <Actions>
        <button
          className="gold"
          onClick={() => {
            update((s) => {
              s.cat!.greeted = s.day
            })
            meow()
            close()
            if (storyFor(g) && c.eventDone !== g.day) open("story")
          }}
        >
          Mở cửa vào nhà
        </button>
      </Actions>
    </Sheet>
  )
}
