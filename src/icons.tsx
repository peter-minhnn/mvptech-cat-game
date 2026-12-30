import type { SVGProps } from "react"

type Props = SVGProps<SVGSVGElement> & { size?: number }

function glyph(d: string, detail?: string) {
  return function Icon({ size = 24, fill = "currentColor", ...props }: Props) {
    return (
      <svg
        aria-hidden={!props["aria-label"]}
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        {...props}
      >
        <path fill={detail ? "currentColor" : fill} fillRule="evenodd" d={d} />
        {detail && <path fill={fill} d={detail} />}
      </svg>
    )
  }
}
export const PawPrint = glyph(
  "M1 5h3v4H1zM5 2h2v4H5zM9 2h2v4H9zM12 5h3v4h-3zM6 7h4v2h2v2h1v3H9v-1H7v1H3v-3h1V9h2z",
)
export const Bell = glyph(
  "M7 1h2v2h2v1h1v2h1v4h2v3H9v2H7v-2H1v-3h2V6h1V4h1V3h2z",
  "M6 5h4v1h1v5H5V6h1zM3 11h10v1H3z",
)
export const Volume2 = glyph(
  "M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1zM10 6h1v1h1v3h-2zM12 3h1v1h1v2h1v5h-1v1h-1v1h-1v-2h1V6h-1z",
)
export const VolumeX = glyph(
  "M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1zM10 5h2v2h1V5h2v2h-1v2h1v2h-2V9h-1v2h-2V9h1V7h-1z",
)
export const Settings = glyph(
  "M6 1h4v2h2V2h2v3h-1v1h2v4h-2v1h1v3h-2v-1h-2v2H6v-2H4v1H2v-3h1v-1H1V6h2V5H2V2h2v1h2zM7 5v1H5v4h2v1h2v-1h2V6H9V5z",
)
export const ChevronRight = glyph("M5 2h2v1h2v2h2v2h2v2h-2v2H9v2H7v1H5v-3h2V9h2V7H7V5H5z")
export const ChevronLeft = glyph("M11 2H9v1H7v2H5v2H3v2h2v2h2v2h2v1h2v-3H9V9H7V7h2V5h2z")
export const X = glyph(
  "M2 2h2v1h1v2h2v1h2V5h2V3h1V2h2v3h-1v1h-2v1h-1v2h1v1h2v1h1v3h-2v-1h-1v-2H9v-1H7v1H5v2H4v1H2v-3h1v-1h2V9h1V7H5V6H3V5H2z",
)
export const Check = glyph("M1 7h2v1h2v2h2V8h2V6h2V4h2V3h2v3h-2v2h-2v2H9v2H7v2H5v-2H3v-2H1z")
export const Heart = glyph(
  "M2 3h5v1h2V3h5v2h1v4h-2v2h-2v2H9v1H7v-1H5v-2H3V9H1V5h1z",
  "M3 5h3v1h4V5h3v3h-2v2H9v2H7v-2H5V8H3z",
)
export const MoonStar = glyph(
  "M6 1h3v2H6v5h2v2h5V8h2v3h-2v2h-2v1H5v-1H3v-2H2V5h1V3h3zM12 1h1v2h2v1h-2v2h-1V4h-2V3h2z",
)
export const CloudMoonRain = glyph(
  "M10 1h2v3h3v2h-5zM4 5h4v2h3v1h2v3H1V8h1V7h2zM3 12h2v2H3zM7 13h2v2H7zM11 12h2v2h-2z",
)
export const BriefcaseBusiness = glyph("M5 1h6v3h4v10H1V4h4zM7 3v1h2V3zM7 8v2h2V8z")
export const ShoppingBasket = glyph(
  "M5 1h2v2H6v2H5v1h6V5h-1V3H9V1h2v2h1v2h1v1h2v3h-1v5H2V9H1V6h2V5h1V3h1zM5 9v3h1V9zM8 9v3h1V9zM11 9v3h1V9z",
)
export const BookHeart = glyph("M3 1h11v14H3v-1H2V2h1zM4 12v1h8v-1zM6 4v3h1v1h2V7h1V4H9v1H7V4z")
export const Coins = glyph(
  "M5 1h6v1h2v2h1v8h-1v2h-2v1H5v-1H3v-2H2V4h1V2h2z",
  "M5 3h6v1h1v8h-1v1H5v-1H4V4h1z",
)
export const Dices = glyph("M2 1h12v1h1v12h-1v1H2v-1H1V2h1zM4 4v2h2V4zM7 7v2h2V7zM10 10v2h2v-2z")
export const Gift = glyph(
  "M3 1h3v1h1v1h2V2h1V1h3v4h2v4h-1v6H2V9H1V5h2zM5 3v2h2V3zM9 3v2h2V3zM7 7v7h2V7z",
)
export const Download = glyph("M7 1h2v5h4v2h-2v2H9v2H7v-2H5V8H3V6h4zM1 11h2v2h10v-2h2v4H1z")
export const Soup = glyph(
  "M1 7h1V5h2V4h2V3h1v1h3V3h2v2h2v2h1v5h-1v2H2v-2H1zM3 8v4h10V8zM6 9h1v2H6zM9 9h1v2H9z",
  "M4 6h8v1H4z",
)
export const Shovel = glyph(
  "M12 1h3v2h-2v2h-2v2H9v2h2v5H1V9h2V7h4V6h2V4h2V2h1zM7 10v2h1v-2zM4 10v2h1v-2z",
)
export const Brush = glyph("M7 1h3v6h3v8h-2v-4h-1v4H8v-4H7v4H5v-4H4v4H3V7h4z")
export const Wand = glyph(
  "M3 1h5v1h2v2h2v2h1v2h1v2h1v5h-3v-4h-1V8h-1V6H9V4H7V3H4v4H3zM2 7h3v2H2zM1 9h6v1h1v3H6v-2H5v4H3v-4H2v2H0v-3h1z",
)
export const Hospital = glyph("M5 1h6v4h4v6h-4v4H5v-4H1V5h4z")
export const Stethoscope = Hospital
export const Trophy = glyph(
  "M4 1h8v1h3v4h-1v2h-3v1H9v3h3v1h1v2H3v-2h1v-1h3V9H5V8H2V6H1V2h3zm0 3H3v2h1zm8 0v2h1V4z",
  "M5 2h6v4h-1v1H6V6H5zm1 11h4v1H6z",
)
export const Start = glyph("M4 1v14h2v-1h2v-2h2v-1h2V9h2V7h-2V5h-2V4H8V2H6V1z")
export const Pause = glyph("M3 2h4v12H3zm6 0h4v12H9z")
export const Droplets = glyph("M7 1h2v3h2v2h1v2h1v5h-2v2H5v-2H3V8h1V6h1V4h2zM5 9v3h2V9z")
export const Droplet = Droplets
export const Fish = glyph("M1 4h2v1h1v2h1V5h2V4h5v1h2v2h1v3h-1v1h-2v1H7v-1H5V9H4v2H3v1H1zM10 6v2h2V6z")
export const Cat = glyph(
  "M2 2h2v1h2v2h4V3h2V2h2v5h1v5h-2v2H3v-2H1V7h1zM4 8v2h2V8zM10 8v2h2V8zM7 11v1h2v-1z",
)
export const Bone = Wand
export const CircleDot = glyph("M5 2h6v1h2v2h1v6h-1v2h-2v1H5v-1H3v-2H2V5h1V3h2zM5 5v2h2V5z")
export const Bath = glyph("M2 1h3v3H3v3h12v3h-1v2h-2v2h-2v-1H6v1H4v-2H2v-2H1V2h1z")
export const Bubbles = glyph(
  "M3 1h5v2h1v4H7v2H2V7H1V3h2zM3 3v4h4V3zM10 8h4v2h1v4h-2v1H9v-2H8v-3h2zM10 10v3h3v-3z",
)
export const Coffee = glyph("M4 1h2v3H4zM8 1h2v3H8zM1 5h14v6h-4v2H9v1H4v-1H2v-2H1zM11 7v2h2V7z")
export const CupSoda = glyph("M10 1h4v2h-2v2h2v2h-1v5h-1v3H4v-3H3V7H2V5h8z")
export const Dessert = glyph("M7 1h2v4h3v2h2v7H2V7h2V5h3zM4 9v2h8V9z")
export const Camera = glyph("M5 2h6v2h4v10H1V4h4zM6 6v1H5v4h1v1h4v-1h1V7h-1V6zM7 8h2v2H7z")
export const Timer = glyph("M6 1h4v3h2v2h2v7h-2v2H4v-2H2V6h2V4h2zM7 6v5h4V9H9V6z")
export const Trash2 = glyph("M6 1h4v2h4v2H2V3h4zM3 6h10v8H3zM6 7v5h1V7zM9 7v5h1V7z")
export const Waves = glyph("M1 5h3V3h4v2h4V3h3v2h-2v2H7V5H5v2H1zM1 10h3V8h4v2h4V8h3v2h-2v2H7v-2H5v2H1z")
export const ClipboardPlus = Hospital
export const Bike = glyph("M1 6h5v2h4V4H8V2h4v4h2v2h1v5h-4v-2H6v2H1V9h1V8H1zM3 10v1h1v-1zM12 10v1h1v-1z")
