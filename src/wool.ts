import type { Coat } from "./coats"
import type { CSSProperties } from "react"

// Three strands in shadow, light and middle tones, shared by the mat and both painters.
export const woolColors: Record<Coat, readonly [string, string, string]> = {
  ginger: ["#af4829", "#ffdfa0", "#ff9041"],
  grey: ["#48526b", "#e3edef", "#94a6b8"],
  white: ["#b58183", "#fffbed", "#ffdecd"],
  calico: ["#503240", "#ffefbe", "#f38a36"],
  tuxedo: ["#2d293a", "#fff2db", "#68627a"],
  siamese: ["#694039", "#ffe9ba", "#bf815f"],
  blue: ["#34426b", "#c7eaff", "#728cc4"],
  black: ["#221d37", "#b390cc", "#514268"],
  persian: ["#bc7964", "#fff8de", "#efb777"],
}

export function woolStyle(coat: Coat) {
  const [shadow, light, mid] = woolColors[coat]
  return { "--wool-shadow": shadow, "--wool-light": light, "--wool-mid": mid } as CSSProperties
}
