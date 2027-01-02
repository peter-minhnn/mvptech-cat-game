import { canExplore } from "../game"
import { Fish, MoonStar, PawPrint } from "../icons"
import { railVisible, stations, type RailItem, type Railway } from "../railway"
import { Sheet, useGame } from "../shared"

export type Guide = RailItem | "cat"

export function objective(r: Railway) {
  switch (r.stage) {
    case "ticket": return "Vé bên thảm"
    case "carton": return "Hộp sữa ở bếp"
    case "choose": return "Huy hiệu trên giường"
    case "depart": return "Tàu bên thảm"
    case "home": return "Vuốt bé để đóng dấu"
    case "done": return "Vé đã đóng dấu"
  }
}

function passage(name: string, r?: Railway) {
  switch (r?.stage) {
    case undefined:
      return name + " vừa lôi từ dưới thảm ra một tấm vé cũ. Nơi đi ghi “Phòng khách”. Nơi đến còn trống. Ở dòng hành khách, có người đã viết “Hai đứa mình”."
    case "ticket":
      return "Chiếc vé màu kem nằm cạnh mép thảm, ngay bên trái " + name + ". Hình như còn có chữ ở mặt sau…"
    case "carton":
      return "“Ga này chưa có tàu.” " + name + " chạy đi trước, rồi quay lại nhìn bạn. Trên bàn bếp có một hộp sữa rỗng vừa đủ làm đầu máy."
    case "choose":
      return r.stamps.length ? "Đêm qua, dưới gối lại có một tấm vé. Trên chăn vẫn còn chiếc huy hiệu lần trước hai đứa để dành."
        : "Hai chiếc huy hiệu rơi ra từ nếp chăn. Gắn cá xanh lên tàu để ra biển, hoặc chọn sao vàng để lên đồi. Bạn muốn đưa " + name + " đi đâu trước?"
    case "depart":
      return "Chuyến đi " + stations[r.line!] + " sắp khởi hành. Đầu máy bằng hộp sữa đã nằm trên thảm. Chạm vào tàu để cho bánh xe lăn nhé."
    case "home":
      return (r.line === "sea" ? "Mép thảm hóa thành bờ biển. Một con cá nhảy qua mũi tàu. "
        : "Bánh tàu lăn qua một vệt sáng. Một ngôi sao rơi vào lòng bạn. ") +
        name + " chìa chân ra đòi soát vé. Vuốt bé một cái nhé."
    case "done":
      return (r.line === "sea" ? "Sáng ra, trên vé có một dấu chân bé xíu. Áp tai vào chiếc hộp, bạn nghe tiếng sóng. Hóa ra là tiếng " + name + " đang rừ rừ."
        : name + " đẩy ngôi sao cuối cùng về phía bạn. Lật mặt sau ra, bạn thấy hai chữ “Ga nhà”.") +
        (r.stamps.length === 2 ? " Hai tấm vé ghép lại vừa khít thành mái nhà của hai đứa." : " Bé để huy hiệu bên cửa sổ phòng khách.")
  }
}

export function RailChapter({ dismiss, guide }: { dismiss(): void; guide(item: Guide): void }) {
  const { g } = useGame()
  const cat = g.cat!
  const r = cat.railway
  const stage = r?.stage
  return <Sheet title="Chuyến tàu giấy" dismiss={dismiss}>
    <p>{passage(cat.name, r)}</p>
    <div className="rail-stamps" aria-label="Dấu vé">
      {(["sea", "sky"] as const).map(line => (
        <span key={line} data-stamped={r?.stamps.includes(line) || undefined}>
          {r?.stamps.includes(line) ? <><PawPrint /> Đã đến </> : line === "sea" ? <Fish /> : <MoonStar />}
          {stations[line]}
        </span>
      ))}
    </div>
    {!canExplore(cat) ? <p>Đợi bé khỏe và thức dậy rồi mình đi tiếp nhé.</p>
      : <>
        <p className="muted">Chọn đường đi, rồi chạm vào vật trong phòng hoặc ngắm và nhấn E.</p>
        <footer className="actions">
          {(!r || stage === "ticket") && <button className="gold" onClick={() => guide("ticket")}>Tìm vé</button>}
          {stage === "carton" && <button className="gold" onClick={() => guide("carton")}>Tìm hộp sữa</button>}
          {r && stage === "choose" && <>
            {railVisible(r, "fishPin") && <button className="soft" onClick={() => guide("fishPin")}><Fish /> Tìm cá xanh</button>}
            {railVisible(r, "starPin") && <button className="gold" onClick={() => guide("starPin")}><MoonStar /> Tìm sao vàng</button>}
          </>}
          {stage === "home" && <button className="gold" onClick={() => guide("cat")}>Đến bên bé</button>}
          {(stage === "depart" || stage === "done") &&
            <button className="gold" onClick={() => guide("train")}>Tới đoàn tàu</button>}
          {r && stage === "done" && r.stamps.length === 1 &&
            <button className="soft" onClick={() => guide(r.line === "sea" ? "starPin" : "fishPin")}>Đi chuyến nữa</button>}
        </footer>
      </>}
  </Sheet>
}
