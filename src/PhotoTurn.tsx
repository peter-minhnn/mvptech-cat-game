import { useRef, type ReactNode } from "react"
import { usePageTurn } from "./usePageTurn"
import "./photoTurn.css"

export type Pages = { index: number; count: number; select: (index: number) => void }

export function PhotoTurn({ pages, children }: { pages?: Pages; children: ReactNode }) {
  if (!pages || pages.count < 2) return children
  return <Turnable {...pages}>{children}</Turnable>
}

function Turnable({ index, count, select, children }: Pages & { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const events = usePageTurn(ref, index + 1, count, (page) => select(page - 1))
  return (
    <div
      className="photo-turn"
      ref={ref}
      role="group"
      tabIndex={0}
      aria-label={`Ảnh ${index + 1} trên ${count}. Vuốt hoặc dùng phím trái, phải để đổi ảnh.`}
      onAnimationEnd={(e) => delete e.currentTarget.dataset.enter}
      {...events}
    >
      {children}
    </div>
  )
}
