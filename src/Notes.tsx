import type { Cat } from "./game"

export function Notes({ cat }: { cat: Cat }) {
  return (
    <div className="notes">
      {cat.log.map((entry, i) => (
        <p key={i}>
          <b>Ngày {entry.day}</b> {entry.text}
        </p>
      ))}
    </div>
  )
}
