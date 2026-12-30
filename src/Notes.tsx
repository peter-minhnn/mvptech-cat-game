import { useState } from "react"
import type { Cat } from "./game"

const pageSize = 30

export function Notes({ cat }: { cat: Cat }) {
  const [limit, setLimit] = useState(pageSize)
  return (
    <div className="notes">
      {cat.log.slice(0, limit).map((entry, i) => (
        <p key={i}>
          <b>Ngày {entry.day}</b> {entry.text}
        </p>
      ))}
      {limit < cat.log.length && (
        <div className="notes-more">
          <button className="soft" onClick={() => setLimit(limit + pageSize)}>
            Đọc thêm
          </button>
          {limit + pageSize < cat.log.length && (
            <button className="soft" onClick={() => setLimit(cat.log.length)}>
              Xem tất cả
            </button>
          )}
        </div>
      )}
    </div>
  )
}
