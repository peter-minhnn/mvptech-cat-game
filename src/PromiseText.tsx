import { PawPrint } from "./icons"
import type { Cat } from "./game"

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
