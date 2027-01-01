export const flagNames = ["Nắng sớm", "Diều giấy", "Trăng non"] as const

// The small shelf indicator and the keepsake share the same stitched silhouette.
export function Pennant({ index }: { index: number }) {
  const cloth = ["#d9574d", "#358685", "#665598"][index]
  return (
    <svg
      className="pennant"
      viewBox="0 0 28 34"
      width={28}
      height={34}
      shapeRendering="crispEdges"
      aria-hidden
    >
      <path fill="#492e40" d="M1 1h26v23h-3v2h-3v2h-3v2h-3v2h-2v-2h-3v-2H7v-2H4v-2H1z" />
      <path fill={cloth} d="M3 3h22v19h-3v2h-3v2h-3v2h-4v-2H9v-2H6v-2H3z" />
      <path
        fill="#ffd478"
        d="M3 3h22v2H3zM5 6h2v1H5zm4 0h2v1H9zm4 0h2v1h-2zm4 0h2v1h-2zm4 0h2v1h-2z"
      />
      {index === 0 ? (
        <g fill="#ffe17d">
          <path d="M11 12h6v2h2v6h-2v2h-6v-2H9v-6h2zM13 8h2v3h-2zm0 15h2v2h-2zM5 16h3v2H5zm15 0h3v2h-3zM7 10h2v2H7zm12 0h2v2h-2zM7 21h2v2H7zm12 0h2v2h-2z" />
          <path fill="#fff6cd" d="M11 14h4v2h-2v2h-2z" />
        </g>
      ) : index === 1 ? (
        <>
          <path
            fill="#fff2d2"
            d="M13 9h2v2h2v2h2v2h2v2h-2v2h-2v2h-2v2h-2v-2h-2v-2H9v-2H7v-2h2v-2h2v-2h2z"
          />
          <path fill="#ff8d70" d="M13 9h2v7H7v-1h2v-2h2v-2h2zm1 7h7v1h-2v2h-2v2h-2v2h-1z" />
          <path fill="#ffde78" d="M11 23h2v2h-2zm4 0h2v2h-2z" />
        </>
      ) : (
        <>
          <path fill="#ffe387" d="M11 10h4v2h-3v6h2v2h6v2h-2v2h-7v-2H9v-2H7v-6h2v-2h2z" />
          <path fill="#fff9e5" d="M18 9h2v3h3v2h-3v3h-2v-3h-3v-2h3z" />
        </>
      )}
    </svg>
  )
}
