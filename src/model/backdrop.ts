import { furniture } from "../furniture"
import type { Sky } from "../room"

// This layer only changes with the room dimensions or the light outside.
// The vanishing point is above the back edge of the floor.
export function backdrop(ctx: CanvasRenderingContext2D, w: number, sky: Sky) {
  const { win, windowY, shelf } = furniture(w)
  const daylight = sky.light === "day" && !sky.rain
  const sunset = sky.light === "sunset" && !sky.rain
  const night = sky.light === "night"
  const horizon = 160,
    center = w * 0.51
  const linear = (top: number, bottom: number, from: string, to: string) => {
    const fill = ctx.createLinearGradient(0, top, 0, bottom)
    fill.addColorStop(0, from)
    fill.addColorStop(1, to)
    return fill
  }
  ctx.save()
  const unit = ctx.canvas.height / 270
  ctx.scale(unit, unit)
  ctx.fillStyle = night
    ? linear(0, 160, "#675878", "#a97180")
    : sky.rain
      ? linear(0, 160, "#c7949b", "#d58185")
      : linear(0, 160, "#f49990", "#e9827e")
  ctx.fillRect(0, 0, w + 1, 270)
  for (let x = -8; x < w; x += 15) {
    ctx.fillStyle = "#ffcdb74a"
    ctx.fillRect(x, 0, 7.5, 160)
    ctx.fillStyle = "#ffe4bf96"
    for (let y = 5; y < 160; y += 22) {
      ctx.beginPath()
      ctx.arc(x + 11, y, 0.74, 0, Math.PI * 2)
      ctx.fill()
    }
  }
  const light = ctx.createRadialGradient(win + 23, windowY + 32, 20, win + 23, windowY + 32, 155)
  light.addColorStop(0, daylight ? "#ffedbe91" : "#e7e6ff50")
  light.addColorStop(1, "#ffcdb700")
  ctx.fillStyle = light
  ctx.fillRect(0, 0, w + 1, horizon)
  ctx.fillStyle = linear(152, 160, "#fff1d4", "#e5aa8b")
  ctx.fillRect(0, 152, w + 1, 8)
  ctx.fillStyle = "#ffe8c7"
  ctx.fillRect(0, 152, w + 1, 1)
  const project = (x: number, y: number) => center + (x - center) * (1 + y / 104)
  ctx.save()
  ctx.translate(0, horizon)
  ctx.fillStyle = night
    ? linear(0, 110, "#995c58", "#c98769")
    : linear(0, 110, "#e59b68", "#ffc485")
  ctx.fillRect(0, 0, w + 1, 111)
  for (let i = 0; i <= w / 18 + 1; i++) {
    const x = i * 18
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(project(x, 111), 111)
    ctx.lineTo(project(x + 18, 111), 111)
    ctx.lineTo(x + 18, 0)
    ctx.fillStyle = i % 2 ? "#ffe5bb3b" : "#ad573a12"
    ctx.fill()
    for (let j = 0; j < 11; j++) {
      const u = x + j * 1.72
      ctx.beginPath()
      ctx.moveTo(u, 0)
      ctx.quadraticCurveTo(project(u, 50) + Math.sin(i + j) * 2, 50, project(u, 111), 111)
      ctx.strokeStyle = j ? "#ad51291c" : "#87412969"
      ctx.lineWidth = j ? 0.25 : 0.48
      ctx.stroke()
    }
    for (let y = (i * 31) % 46; y < 110; y += 60) {
      ctx.fillStyle = "#a75c3b75"
      ctx.fillRect(project(x, y), y, 18 * (1 + y / 104), 0.36)
    }
  }
  ctx.fillStyle = linear(0, 15, "#8636276b", "#8b3d2700")
  ctx.fillRect(0, 0, w + 1, 16)
  if (daylight || sunset) {
    ctx.transform(1, -0.09, sunset ? 1.15 : 0.83, sunset ? 1.8 : 1, win - 8, 9)
    ctx.fillStyle = "#fff1bc99"
    for (let i = 0; i < 2; i++)
      for (let j = 0; j < 2; j++) {
        ctx.fillRect(i * 23, j * 11, 20, 9)
      }
  }
  ctx.restore()
  // Contact shadows on the wall, cast by the projecting sill and shelf.
  ctx.shadowColor = "#752f3b70"
  ctx.shadowBlur = unit * 3
  ctx.shadowOffsetX = unit * 2
  ctx.shadowOffsetY = unit * 3
  ctx.fillStyle = "#ae6b56"
  ctx.fillRect(shelf - 3, 117, 45, 3)
  ctx.fillRect(win, windowY, 48, 56)
  ctx.shadowColor = "transparent"
  ctx.fillStyle = sky.rain
    ? linear(60, 120, "#586f9e", "#c0cfe3")
    : night
      ? linear(60, 120, "#39416f", "#958eb9")
      : sunset
        ? linear(60, 120, "#b18aba", "#ffc277")
        : linear(60, 120, "#65bfff", "#e3f7ff")
  ctx.fillRect(win, windowY, 48, 56)
  ctx.restore()
}
