import type { Coat } from "./coats"
import { faceAt, trayLook, trayPaw, type FaceSigns } from "./careFace.ts"
import type { Look } from "./houseState"

// All drawing is done on a low-resolution integer grid, then scaled by the browser.
export type Point = [number, number]
export const ink = "#2c1e30",
  paper = "#fff7de"

export function pixels(ctx: CanvasRenderingContext2D) {
  function rect(color: string, x: number, y: number, w = 1, h = 1) {
    ctx.fillStyle = color
    ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h))
  }
  function ellipse(color: string, x: number, y: number, rx: number, ry: number) {
    ctx.fillStyle = color
    for (let j = -ry; j <= ry; j++) {
      const dx = Math.round(rx * Math.sqrt(1 - (j / (ry + 0.35)) ** 2))
      ctx.fillRect(Math.round(x) - dx, Math.round(y + j), dx * 2 + 1, 1)
    }
  }
  function poly(color: string, pts: Point[]) {
    const ys = pts.map((p) => p[1])
    ctx.fillStyle = color
    for (let y = Math.min(...ys); y < Math.max(...ys); y++) {
      const cuts: number[] = []
      pts.forEach(([x1, y1], i) => {
        const [x2, y2] = pts[(i + 1) % pts.length]
        if ((y1 <= y && y < y2) || (y2 <= y && y < y1))
          cuts.push(Math.round(x1 + ((y - y1 + 0.5) * (x2 - x1)) / (y2 - y1)))
      })
      cuts.sort((a, b) => a - b)
      for (let n = 0; n < cuts.length; n += 2)
        ctx.fillRect(cuts[n], Math.round(y), cuts[n + 1] - cuts[n], 1)
    }
  }
  return { rect, ellipse, poly }
}

export type Pose =
  | "portrait"
  | "normal"
  | "happy"
  | "sad"
  | "sleeping"
  | "lying"
  | "wet"
  | "shy"
  | "hungry"
  | "thirsty"
  | "sulking"
  | "sick"
  | "content"
  | "walking"
  | "pounce"
  | "bat"
  | "batLeft"
  | "knead"
  | "peeking"
  | "belly"
  | "nibble"
// Base, highlight, shadow, markings, inner ear and eye colour.
export const palettes: Record<Coat, [string, string, string, string, string, string]> = {
  ginger: ["#ef9849", "#ffe0a0", "#d97837", "#ad512c", "#e98e73", "#c5894a"],
  grey: ["#aaa3ac", "#e5dedb", "#857c8b", "#554a62", "#ec9b99", "#c5894a"],
  white: ["#fff5d8", "#fffef0", "#ecc99b", "#ba896e", "#f6ad98", "#c5894a"],
  calico: ["#fff2d8", "#fff9e8", "#efcfad", "#4f4350", "#ef9992", "#6bb986"],
  tuxedo: ["#444052", "#70687c", "#363345", "#444052", "#e89697", "#9cce80"],
  siamese: ["#f3cfaa", "#ffe5c2", "#d5a689", "#735058", "#de8b82", "#6acfff"],
  blue: ["#8291ad", "#bacce0", "#657394", "#637399", "#edada1", "#ffb735"],
  black: ["#3e354e", "#6c637e", "#332d42", "#3e354e", "#c27a96", "#b0e66c"],
  persian: ["#f4c6a1", "#fff0d4", "#de967a", "#d78365", "#e98984", "#5ac9b1"],
}

export type Gesture =
  | "bell"
  | "slowBlink"
  | "reachOut"
  | "stroke"
  | "earLeft"
  | "earRight"
  | "chin"
  | "knead"
  | "left"
  | "right"
  | "sniff"
  | "ask"
  | "point"
  | "push"
  | "tray"
  | "sip"
  | "eat"
  | "wash"
  | "yawn"
  | "sneeze"
  | "startle"
  | "stretch"
  | "avoid"
  | "peek"
  | "enough"

// Reuse the same tracks across the room and animated portraits.
const earFlick = [2, 4, 2, 1]
const yawnHeight = [0, 1, 2, 4, 6, 8, 9, 9, 9, 8, 7, 5, 4, 2, 1]
const sniffLift = [0, 1, 3, 1, 0, 1, 3, 1, 0, 0]
const petLean = [1, 3, 5, 6, 6, 6, 5, 4, 2, 1]
const earScratch = [1, 4, 6, 4, 2, 4, 6, 3, 1, 0]
const earListen = [2, 5, 6, 4, 5, 6, 5, 4, 3, 1]
const blinkFrames = [32, 33, 58, 60, 97, 98]
const waveHeight = [1, 3, 5, 3, 1, 3, 5, 3, 1]
const shiverSteps = [1, -1, 1, -1]
const pushReach = [0, 3, 7, 10, 12, 9, 4, 1]
const trayReach = [2, 6, 9, 6, 2, 6, 9, 6, 2, 6, 9, 6, 2]
const batReach = [2, 5, 9, 10, 9, 5, 2]
const askReach = [1, 3, 5, 5, 3, 1]
const duckDepth = [2, 5, 8, 9, 9, 8, 6, 4, 3, 2, 1]

function glance(tick: number) {
  return Math.max(0, Math.min(2, tick, 14 - tick))
}

// Independent rhythms, sampled at ten frames per second on the pixel grid.
export function catFrame(pose: Pose, ms: number, meow = -1, gesture?: Gesture, signs?: FaceSigns) {
  const dusty = !!signs?.dusty
  const tired = !!signs?.tired
  const nap = pose === "sleeping"
  const quiet = pose === "sad" || pose === "wet" || pose === "shy" || pose === "sick"
  const tick = Math.floor(ms / 100)
  const pointing = gesture === "point"
  const face =
    signs &&
    !nap &&
    pose !== "walking" &&
    (!gesture || gesture === "tray" || gesture === "ask" || pointing)
      ? faceAt(signs.concern, !!signs.full, ms / 1000, dusty)
      : undefined
  const urgent = face === "urge" || face === "blocked"
  const idle =
    !gesture &&
    !nap &&
    pose !== "walking" &&
    pose !== "sick" &&
    pose !== "sulking" &&
    pose !== "shy"
  const droop = idle && tired
  const cycle = tick % 87
  const yawning = droop && !urgent && cycle >= 10 && cycle < 25
  const groom = idle && dusty && !urgent && cycle >= 48 && cycle < 63
  const gaze = tick % 113
  const breath = Math.round(1 - Math.cos((ms * 2 * Math.PI) / (nap ? 3900 : 2600)))
  const flick = earFlick[(tick % 49) - 12] ?? 0
  const listening = gesture === "bell" && tick < 10
  const greeting = pose === "wet" && (
    (gesture === "slowBlink" && ms >= 200 && ms < 760) ||
    (gesture === "reachOut" && ms >= 120 && ms < 920)
  )
  const sniff = gesture === "sniff" && tick < 10
  const tray = gesture === "tray"
  const meal = gesture === "sip" || gesture === "eat"
  const tasting = meal && tick >= 3 && tick < 13
  const bite = tasting && (tick - 3) % 3 < 2
  const scratch = gesture === "earLeft" ? -1 : gesture === "earRight" ? 1 : 0
  const chin = gesture === "chin" && tick < 10
  const stroking =
    (gesture === "stroke" || gesture === "left" || gesture === "right" || !!scratch || chin) &&
    tick < 10
  const washing = (gesture === "wash" && tick < 30) || groom
  const yawn = gesture === "yawn" || yawning ? (yawnHeight[yawning ? cycle - 10 : tick] ?? 0) : 0
  const sneeze = gesture === "sneeze" && tick >= 4 && tick <= 7
  const startled = gesture === "startle" && tick < 15
  const stretch =
    gesture === "stretch" && tick < 21 ? Math.round(Math.sin((tick * Math.PI) / 21) * 10) : 0
  const lean = gesture === "left" ? -1 : gesture === "right" ? 1 : scratch
  // Glance down at the dish, then lift the chin towards the player.
  const asking = gesture === "ask" || pointing
  const down = pointing
    ? Math.round(4 * trayLook(ms / 1000))
    : asking
      ? Math.max(0, Math.min(4, 10 - (tick % 24), (tick % 24) + 1))
      : 0
  const pushing = gesture === "push"
  let look = listening ? 2 : glance(gaze - 16) - glance(gaze - 68)
  if (asking) look = 1 - down
  else if (pushing) look = Math.min(3, Math.max(-3, 7 - tick, tick - 35))
  else if (tray || (gesture === "avoid" && tick > 3 && tick < 14)) look = -3
  else if (urgent) look = tick % 27 < 10 ? -2 : tick % 27 < 19 ? 2 : 0
  else if (face === "accident") look = -2
  else if (nap || pose === "sick") look = 0
  else if (pose === "hungry") look = -2 + glance(gaze - 16)
  else if (pose === "thirsty") look = 2 - glance(gaze - 16)
  return {
    gesture: tasting || stroking || listening || greeting || gesture === "knead" ? gesture : undefined,
    asking,
    face,
    askFromBox: !!signs && pose === "shy" && (!face || face === "hungry"),
    dusty,
    droop,
    peek: gesture === "peek" && tick < 9,
    enough: gesture === "enough" && tick < 12,
    washing: washing ? 1 + (tick % 5) : 0,
    stretch,
    sneeze,
    sip: bite && gesture === "sip",
    lickLips: meal && ms >= 1060 && ms < 1320 ? Math.sin(((ms - 1060) / 260) * Math.PI) : 0,
    breath: sniff ? breath + sniffLift[tick] : breath,
    approach: tray && tick < (pose === "sick" ? 18 : 12),
    stride: tray ? Math.floor(tick / 2) % 6 : pose === "walking" ? tick % 6 : 0,
    look,
    lookY: asking ? down - 2 : pushing ? 2 : listening || chin ? -2 : sniff || tasting ? 2 : 0,
    lean: asking
      ? 2 - down
      : washing
        ? -(tick % 5)
        : sneeze
          ? 5
          : gesture === "avoid" && tick < 14
            ? Math.min(tick * 2, 9)
            : tasting
              ? (gesture === "sip" ? 1 : -1) * (bite ? 9 : 5)
              : stroking && lean
                ? lean * petLean[tick]
                : 0,
    ear:
      scratch && stroking
        ? scratch * earScratch[tick]
        : listening
          ? earListen[tick]
          : Math.floor(tick / 49) % 2
            ? -flick
            : flick,
    blink:
      sneeze ||
      yawn > 1 ||
      washing ||
      stretch > 4 ||
      (stroking && tick < 6) ||
      gesture === "knead" ||
      blinkFrames.includes(tick % 119) ||
      (pose === "content" && tick % 65 >= 60),
    tail: Math.round(
      (droop ? 2 : quiet ? 3 : 5) * Math.sin((ms * 2 * Math.PI) / (quiet || droop ? 3400 : 2200)),
    ),
    wave: pose === "happy" && !face ? (waveHeight[(tick % 40) - 4] ?? 0) : 0,
    shiver: startled
      ? tick % 2
        ? 1
        : -1
      : pose === "wet" || pose === "shy"
        ? (shiverSteps[(tick % 57) - 6] ?? 0)
        : 0,
    reach: pointing
      ? Math.round(9 * trayPaw(ms / 1000))
      : pose === "knead"
        ? Math.round(5 * Math.sin(ms / 105))
        : pushing
          ? (pushReach[tick] ?? 0)
          : tray && pose === "sulking"
            ? (trayReach[tick - 14] ?? 0)
            : gesture && (pose === "bat" || pose === "pounce")
              ? (batReach[tick % 18] ?? 0)
              : pose === "hungry"
                ? (askReach[(tick % 34) - 7] ?? 0)
                : 0,
    duck:
      pose === "peeking"
        ? Math.round(6 + 6 * Math.sin(ms / 420))
        : pose === "shy"
          ? (duckDepth[(tick % 73) - 36] ?? 0)
          : 0,
    mouth:
      yawn ||
      (sneeze ? 6 : washing && tick % 5 < 3 ? 4 : 0) ||
      (tasting
        ? bite
          ? gesture === "sip"
            ? 5
            : 3
          : 0
        : nap || meow < 0.1 || meow >= 1.2
          ? 0
          : meow < 0.45 || meow > 0.95
            ? 5
            : 3),
  }
}

export type Frame = ReturnType<typeof catFrame> & {
  spin?: { rank: number; ms: number; direction: number }
  lesson?: { trick: import("./skills").Trick; rank: number; ms: number }
  play?: { direction: number; air: number; crouch: number; speed: number }
}
// Game3D installs the shared renderer before mounting the game.
type Painter = (
  ctx: CanvasRenderingContext2D,
  coat: Coat,
  pose: Pose,
  frame: Frame,
  look: Look | "muc" | "va" | undefined,
  maturity: number,
  now?: number,
) => boolean
export let paintModel: Painter | undefined
export let modelSprite: ((name: string) => HTMLCanvasElement | undefined) | undefined

// Preserve the logical dimensions used by the interface and hit targets.
export function drawProp(ctx: CanvasRenderingContext2D, name: string, w: number, h: number, scale = 1) {
  const image = modelSprite?.(name)
  if (!image) return false
  ctx.clearRect(0, 0, w, h)
  const side = w * scale
  ctx.drawImage(image, (w - side) / 2, (h - side) / 2, side, side)
  return true
}
export function setModelPainter(painter?: Painter, sprite?: typeof modelSprite) {
  paintModel = painter
  modelSprite = sprite
}
// The sprite is quantized to pixels. Adjacent ticks often share the same image.
export function sameFrame(a: Frame | undefined, b: Frame) {
  if (!a) return false
  for (const key in b) if (a[key as keyof Frame] !== b[key as keyof Frame]) return false
  return true
}

export function drawCat(
  ctx: CanvasRenderingContext2D,
  coat: Coat,
  pose: Pose,
  frame: Frame = catFrame(pose, 0),
  gift?: string,
  accessory?: Look | "muc" | "va",
  maturity = 1,
  now?: number,
) {
  if (!paintModel?.(ctx, coat, pose, frame, accessory, maturity, now) || pose !== "content") return
  const brush = pixels(ctx)
  ctx.save()
  ctx.translate(49, 0)
  drawHeart(brush, 45, 20 - frame.breath, "#ce514c")
  if (gift) drawTreasure(brush, gift)
  ctx.restore()
}

type Brush = ReturnType<typeof pixels>
export function drawHeart({ rect: r }: Brush, x: number, y: number, color: string) {
  r(color, x - 5, y, 4, 2)
  r(color, x + 2, y, 4, 2)
  r(color, x - 6, y + 2, 13, 4)
  for (let i = 0; i < 6; i++) r(color, x - 5 + i, y + 6 + i, 11 - 2 * i)
}

// The reward rests on the rug beside the left paw.
export function drawTreasure({ rect: r, ellipse: e, poly: p }: Brush, gift: string, rug = "#6484c5") {
  e("#40233877", -32, 105, 11, 2)
  if (gift === "Nút áo") {
    e(ink, -32, 98, 8, 8)
    e("#ee7e70", -32, 98, 7, 7)
    e("#b44e52", -32, 98, 5, 5)
    for (const x of [-35, -31]) for (const y of [95, 99]) r(paper, x, y, 2, 2)
  } else if (gift === "Chiếc lá") {
    p(ink, [
      [-42, 89],
      [-30, 91],
      [-24, 97],
      [-25, 104],
      [-36, 102],
      [-41, 97],
    ])
    p("#75ae5d", [
      [-41, 90],
      [-31, 92],
      [-25, 97],
      [-26, 103],
      [-36, 101],
      [-40, 97],
    ])
    for (let i = 0; i < 8; i++) r("#395743", -37 + i * 2, 94 + Math.round(i * 1.5), 3, 2)
  } else if (gift === "Sợi thun") {
    for (const x of [-36, -29]) {
      e(ink, x, 100, 7, 6)
      e("#f89aab", x, 100, 6, 5)
      e(ink, x, 100, 4, 3)
      e(rug, x, 100, 3, 2)
    }
  } else if (gift === "Chiếc tất lạc") {
    r(ink, -34, 87, 12, 19)
    e(ink, -35, 101, 8, 5)
    r("#de5f62", -33, 88, 10, 17)
    e("#de5f62", -35, 101, 7, 4)
    r(paper, -33, 88, 10, 4)
    r(paper, -33, 94, 10, 2)
    r(paper, -41, 99, 4, 5)
  }
}
