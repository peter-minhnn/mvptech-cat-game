// Canvas units are shared with the touch targets and the cat's walking routes.
export function furniture(w: number) {
  const center = Math.round(w / 2)
  const spread = Math.round(Math.min(112, w * 0.268))
  const win = Math.max(2, center - spread - 22)
  const shelf = Math.min(w - 44, center + spread - 20)
  const compact = w < 335
  const scale = Math.min(1, Math.max(0.54, w / 335))
  const drawer = Math.max(2, win - 46)
  const basket = Math.min(w - Math.round(27 * scale), shelf + 63)
  const windowY = w < 185 ? 66 : 60
  const frameX = compact ? Math.max(win + 49, center - 13) : Math.min(w - 36, shelf + 58)
  const frameY = compact ? 91 : 77
  return { win, shelf, drawer, basket, scale, windowY, frameX, frameY, compact }
}
