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
    gesture: tasting || stroking || listening || gesture === "knead" ? gesture : undefined,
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
// The opt-in room provides its own painter. Pixel-only sessions load no WebGL code.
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

// Preserve the logical dimensions used by the pixel fallback and hit targets.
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
  const brush = pixels(ctx)
  if (paintModel?.(ctx, coat, pose, frame, accessory, maturity, now)) {
    if (pose === "content") {
      ctx.save()
      ctx.translate(49, 0)
      drawHeart(brush, 45, 20 - frame.breath, "#ce514c")
      if (gift) drawTreasure(brush, gift)
      ctx.restore()
    }
    return
  }
  const { rect: r, ellipse: e, poly: p } = brush
  const [fur, light, shade, stripe, ear, iris] = palettes[coat]
  const tabby = coat === "ginger" || coat === "grey" || coat === "white"
  const dark = coat === "tuxedo" || coat === "black"
  const fluffy = coat === "persian"
  const points = coat === "siamese"
  const calico = coat === "calico"
  const round = coat === "blue"
  const tailFur = points || calico ? stripe : fur
  const { blink, tail, breath, look, wave, shiver, mouth, face } = frame
  const tense = face === "urge" || face === "blocked"
  const grimace = face === "full" || face === "dust" || face === "blocked"
  const pleading = face === "hungry" || face === "accident"
  const shy = pose === "shy" || pose === "peeking",
    walking = pose === "walking" || frame.approach,
    sick = pose === "sick",
    sulking = pose === "sulking",
    hungry = pose === "hungry",
    nap = pose === "sleeping",
    lying = pose === "lying",
    sad = pose === "sad" || pose === "wet" || pose === "shy" || sick,
    belly = pose === "belly",
    happy = (pose === "happy" && !frame.droop && !face) || belly
  const cream = coat === "white" ? "#fffdf0" : "#fff4da"
  ctx.clearRect(0, 0, 112, 112)
  ctx.save()
  if (frame.approach) {
    ctx.translate(112, 0)
    ctx.scale(-1, 1)
  }
  ctx.translate(shy ? 56 : walking ? 67 : 49, 0)
  ctx.save()
  // Tail curls up to the right, with a cream tip.
  if (!walking && !nap && !lying && !sick && !shy && !sulking && pose !== "portrait") {
    const arc: Point[] = [
      [14, 91],
      [31, 90],
      [39, 84],
      [42 + tail, 74],
      [40 + tail, 64],
    ]
    const sweep = (c: string, w: number) => {
      arc.slice(1).forEach(([x, y], i) => {
        const [u, v] = arc[i]
        for (let t = 0; t <= 16; t++)
          e(c, Math.round(u + ((x - u) * t) / 16), Math.round(v + ((y - v) * t) / 16), w, w)
      })
    }
    sweep(ink, fluffy ? 10 : 8)
    sweep(tailFur, fluffy ? 9 : 7)
    p(stripe, [
      [29, 83],
      [32, 82],
      [38, 90],
      [36, 92],
    ])
    p(stripe, [
      [38 + tail, 76],
      [49 + tail, 78],
      [48 + tail, 81],
      [40 + tail, 79],
    ])
    e(points || coat === "black" ? shade : cream, 40 + tail, 64, 6, 7)
  }
  const paw = (x: number, y: number) => {
    e(ink, x, y, 9, 6)
    r(ink, x - 8, y, 17, 6)
    e(cream, x, y, 8, 5)
    r(cream, x - 7, y, 15, 5)
    r("#c38c71", x - 3, y + 1, 1, 4)
    r("#c38c71", x + 3, y + 1, 1, 4)
  }
  if (walking) {
    // Opposite pairs move together. Only the swinging paws leave the ground.
    const bob = [0, 2, 1][frame.stride % 3]
    for (const [color, width] of [
      [ink, 6],
      [tailFur, 5],
    ] as const) {
      for (let i = 0; i <= 30; i++)
        e(color, -36 - Math.round(17 * Math.sin(i / 18)), 79 - i, width, width)
    }
    e(ink, -53, 48 + Math.round(tail / 2), 6, 7)
    e(points || coat === "black" ? shade : cream, -53, 48 + Math.round(tail / 2), 5, 6)
    for (const side of [-1, 1]) {
      for (const hip of [-31, 0]) {
        const phase = (frame.stride + ((hip === 0) === (side === 1) ? 0 : 3)) % 6
        const x = hip + side * 5 + [-7, -4, 4, 7, 2, -3][phase]
        const y = 102 - [0, 6, 6, 0, 0, 0][phase]
        p(ink, [
          [hip - 8, 78],
          [hip + 8, 78],
          [x + 7, y + 2],
          [x - 7, y + 2],
        ])
        p(side < 0 ? shade : fur, [
          [hip - 7, 78],
          [hip + 7, 78],
          [x + 6, y],
          [x - 6, y],
        ])
        e(ink, x, y, 8, 5)
        e(side < 0 ? light : cream, x, y, 7, 4)
      }
    }
    e(ink, -16, 77 - bob, 35, 18)
    e(fur, -16, 77 - bob, 34, 17)
    e(cream, -8, 87 - bob, 18, 6)
    if (tabby) for (const x of [-38, -31, -24]) r(stripe, x, 65 - bob, 4, 11)
    if (calico) {
      e("#ed9344", -36, 73 - bob, 10, 8)
      e(stripe, -19, 68 - bob, 8, 7)
    }
    r(ink, -19, 72 - bob, 35, 9)
    r("#537bc4", -18, 73 - bob, 33, 7)
    r(ink, 3, 77 - bob, 9, 8)
    r("#ffda64", 4, 78 - bob, 7, 6)
    if (frame.dusty) dirt(brush, -32, 81 - bob)
    ctx.translate(0, 15 - bob)
  } else if (shy) {
    r(ink, -42, 54, 85, 23)
    r("#875037", -41, 55, 83, 21)
    r("#58323a", -39, 59, 79, 9)
    ctx.translate(look + shiver, 5 - breath + frame.duck)
  } else if (belly) {
    // A pale tummy, four upturned paws and pink toe beans.
    e(ink, 0, 79, 33, 30)
    e(fur, 0, 79, 32, 29)
    e(cream, 0, 80, 21 + breath, 25)
    for (const side of [-1, 1]) {
      for (const rear of [false, true]) {
        const x = side * (rear ? 27 : 19)
        const y = rear ? 96 + side * Math.round(tail / 2) : 66 - breath
        e(ink, x, y, 10, 10)
        e(cream, x, y, 9, 9)
        e("#ef9991", x, y + 3, 5, 3)
        for (let i = -1; i <= 1; i++) e("#ef9991", x + i * 5, y - 4 + Math.abs(i), 2, 2)
      }
    }
    r(light, -1, 87, 3, 2)
    if (frame.dusty) dirt(brush, 3, 81)
    ctx.translate(look, -breath)
  } else if (nap || sick || lying) {
    e(ink, 7, 88 - breath, 44, 19 + breath)
    e(fur, 7, 87 - breath, 42, 18 + breath)
    e(ink, 26, 96, 24, 10)
    e(shade, 26, 96, 23, 9)
    e(cream, 12, 96, 9, 8)
    if (tabby) {
      r(stripe, 28, 87, 3, 16)
      r(stripe, 36, 88, 3, 14)
    } else if (calico || points) e(stripe, 32, 96, 13, 8)
    if (frame.dusty) dirt(brush, 33, 83 - breath)
    ctx.translate(-6 + (sick ? look : 0), (sick || lying ? 34 : 42) - breath)
  } else if (pose !== "portrait") {
    // Body, chest and tabby marks.
    e(ink, 0, 82, 28, 25)
    r(ink, -24, 60, 49, 29)
    e(fur, 0, 82, 27, 24)
    r(fur, -23, 60, 47, 29)
    for (let y = 63; y < 105; y++) {
      const end = Math.min(y < 82 ? 26 : 25, Math.round(27 * Math.sqrt(1 - ((y - 82) / 25) ** 2)))
      for (let x = 12; x <= end; x++) if ((x + y) % 2 === 0 || x >= end - 2) r(shade, x, y)
    }
    if (calico) {
      e("#f59d47", -16, 79, 10, 13)
      e(stripe, 17, 88, 8, 10)
    }
    if (tabby)
      for (const side of [-1, 1]) {
        ctx.save()
        ctx.scale(side, 1)
        p(stripe, [
          [16, 74],
          [26, 73],
          [27, 77],
          [16, 76],
        ])
        p(stripe, [
          [14, 86],
          [27, 85],
          [26, 88],
          [17, 88],
        ])
        ctx.restore()
      }
    e(coat === "black" ? shade : cream, 0, 82, 13, 18)
    if (fluffy) for (const x of [-12, -6, 0, 6, 12]) e(cream, x, 72, 6, 9)
    if (coat !== "black")
      for (let y = 86; y < 99; y += 2)
        for (let x = -10; x <= 10; x += 2)
          if ((x * x) / 144 + (y - 82) ** 2 / 320 < 1 && (x + y) % 4 === 0) r("#f3dab1", x, y)
    if (frame.dusty) {
      dirt(brush, 3, 87)
      r("#956042", -20, 80, 4, 3)
      r("#b57d54", -17, 83, 2, 2)
    }
    if (hungry || frame.asking || pose === "batLeft" || (sulking && frame.reach)) {
      e(ink, -22, 93, 10, 10)
      e(fur, -22, 93, 9, 9)
      if (pose === "batLeft") paw(-33, 90)
      else paw(-27 - frame.reach, 99 - frame.reach)
    } else paw(-10, 102 - Math.max(0, frame.reach) * (pose === "knead" ? 1 : 0))
    if (sulking) {
      e(ink, 9, 100, 33, 8)
      e(fur, 9, 100, 32, 7)
      const tipY = 98 - Math.round(tail / 2)
      e(ink, -16, tipY, 10, 8)
      e(fur, -15, tipY, 10, 7)
      e(cream, -17, tipY, 8, 6)
      r(stripe, 17, 93, 4, 11)
      r(stripe, 26, 94, 4, 9)
    }
    if (happy) {
      ctx.save()
      ctx.translate(wave, -Math.round(wave / 2))
      e(ink, 26, 79, 9, 13)
      e(fur, 26, 79, 8, 12)
      paw(28, 69)
      e("#ed978a", 28, 70, 3, 2)
      for (let i = 0; i < 3; i++) r("#ed978a", 23 + i * 4, 66, 2, 2)
      ctx.restore()
    } else if (pose === "bat") {
      const x = 15 + frame.reach
      const y = 92 + frame.reach
      e(ink, x - 3, y - 7, 10, 14)
      e(fur, x - 3, y - 7, 9, 13)
      paw(x, y)
    } else if (!sulking && pose !== "pounce")
      paw(10, 102 + (pose === "knead" ? Math.min(0, frame.reach) : 0))
    ctx.translate(0, -breath)
    if (pose !== "wet") {
      e(ink, 0, 59, 23, 10)
      e("#537bc4", 0, 59, 22, 9)
      r(ink, -4, 65, 9, 8)
      r("#ffda64", -3, 66, 7, 6)
      r("#fff5b6", -2, 66, 4)
    }
    ctx.translate(
      look + shiver + frame.lean,
      sulking
        ? 9
        : frame.droop
          ? 6 + breath * 2
          : frame.asking
            ? 3 + frame.lookY * 2
            : hungry
              ? 4
              : frame.gesture === "chin"
                ? -3
                : frame.stretch + Math.round(Math.abs(frame.lean) / 2),
    )
  }
  if (maturity === 0 && !nap && !walking && !shy && !lying && !belly && pose !== "portrait") {
    ctx.translate(0, -1)
    // Stay on whole pixels. A kitten's pupils and cheeks are drawn a little larger below.
  }
  // Pointy ears, cheeks and muzzle share a one-pixel silhouette.
  const folded = sulking || sick || frame.droop || tense || grimace || face === "accident"
  const tip = (folded ? 6 : sad ? 8 : maturity === 0 ? 5 : 3) + (round ? 6 : fluffy ? 3 : 0)
  const earShape = (flick: number): Point[] => [
    [13, 20],
    ...(round
      ? ([
          [18, tip + flick + 2],
          [21, tip + flick],
          [27, tip + flick],
          [30, tip + flick + 3],
        ] as Point[])
      : ([
          [23 + flick, tip + 3 + flick],
          [27 + flick, tip + flick],
          [30 + flick, tip + 4 + flick],
        ] as Point[])),
    [30, 26],
    [34, 34],
    ...(fluffy
      ? ([
          [39, 35],
          [35, 39],
          [40, 44],
          [35, 45],
          [36, 50],
          [30, 51],
        ] as Point[])
      : []),
    [34, 45],
    [29, 52],
    [20, 58],
    [11, 61],
    [0, 62],
    [0, 16],
  ]
  const ears = [-1, 1].map((side) => {
    const twitch = Math.max(0, side * frame.ear)
    const flick = folded ? 4 + Math.round(twitch / 2) : (shy ? 2 : 0) + twitch
    return { side, flick, shape: earShape(flick) }
  })
  for (const border of [true, false]) {
    for (const { side, shape } of ears) {
      ctx.save()
      ctx.scale(side, 1)
      const base = border ? ink : fur
      const d = border ? 1 : 0
      if (border) {
        for (const [dx, dy] of [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ])
          p(
            base,
            shape.map(([x, y]) => [x + dx, y + dy]),
          )
      } else p(base, shape)
      e(base, 0, 39, 34 + d, 23 + d)
      ctx.restore()
    }
  }
  for (const { side, flick } of ears) {
    ctx.save()
    ctx.scale(side, 1)
    if (points || calico) {
      const patch = calico && side === 1 ? "#f19949" : stripe
      p(patch, [
        [13, 20],
        [23 + flick, tip + 3 + flick],
        [27 + flick, tip + flick],
        [30 + flick, tip + 4 + flick],
        [30, 26],
        [27, 30],
        [15, 26],
      ])
      if (calico) {
        p(
          patch,
          side === 1
            ? [
                [2, 17],
                [14, 19],
                [28, 24],
                [33, 34],
                [31, 41],
                [25, 46],
                [16, 44],
                [7, 35],
              ]
            : [
                [3, 17],
                [14, 19],
                [28, 24],
                [32, 33],
                [27, 37],
                [13, 34],
                [7, 28],
              ],
        )
      }
    }
    if (accessory === "va" && side === -1) {
      p("#ffe3af", [
        [13, 20],
        [23 + flick, tip + 3 + flick],
        [27 + flick, tip + flick],
        [30 + flick, tip + 4 + flick],
        [30, 25],
        [25, 28],
        [19, 24],
      ])
      r("#ffe3af", 19, 25, 5, 4)
    }
    p(ear, [
      [15, 21],
      [26 + flick, tip + (folded ? 4 : 6) + flick],
      [folded ? 30 : 27, 25],
      [22, 23],
    ])
    if (!sad && !sulking && !round && !fluffy)
      p(light, [
        [18, 15],
        [26 + flick, 4 + flick],
        [28 + flick, 6 + flick],
        [26 + flick, 6 + flick],
      ])
    if (tabby) {
      p(stripe, [
        [25, 39],
        [34, 38],
        [34, 41],
        [23, 41],
      ])
      p(stripe, [
        [24, 46],
        [33, 45],
        [31, 48],
        [26, 48],
      ])
    }
    for (let y = 47; y < 60; y++)
      for (let x = 11; x < 32; x++)
        if ((x + y) % 2 === 0 && (x * x) / 1110 + (y - 39) ** 2 / 510 < 1) r(shade, x, y)
    if (tabby)
      p(stripe, [
        [5, 17],
        [10, 18],
        [7, 28],
        [5, 27],
      ])
    ctx.restore()
  }
  if (coat === "ginger" && !sad && !sulking) {
    ctx.save()
    ctx.translate(Math.min(0, frame.ear), 0)
    p(ink, [
      [-31, 12],
      [-26, 14],
      [-31, 17],
    ])
    p(fur, [
      [-31, 13],
      [-28, 14],
      [-31, 15],
    ])
    ctx.restore()
  }
  if (tabby) {
    r(stripe, -2, 16, 5, 10)
    r(stripe, -1, 26, 3, 3)
  } else if (points) {
    e(stripe, 0, 40, 25, 14)
    e(stripe, 0, 34, 12, 11)
  } else if (coat === "tuxedo") {
    p(cream, [
      [0, 23],
      [5, 36],
      [17, 45],
      [-17, 45],
      [-5, 36],
    ])
  } else if (coat === "black") {
    p("#ffdb76", [
      [0, 19],
      [2, 22],
      [5, 23],
      [2, 25],
      [0, 28],
      [-2, 25],
      [-5, 23],
      [-2, 22],
    ])
  } else if (fluffy) {
    for (const x of [-8, 0, 8]) e(cream, x, 21, 6, 5)
  }
  e(cream, 0, 51, 16, 11)
  e(cream, 0, 46, 10, 7)
  for (const side of [-1, 1]) {
    ctx.save()
    ctx.scale(side, 1)
    r("#f09a83", 18, 43, maturity === 0 ? 11 : 9, 3)
    r("#ffb298", 19, 43, 7)
    if (maturity === 2) {
      r("#edd9bd", 10, 28, 10, 2)
      r("#fff5dd", 12, 27, 5, 1)
      r("#fcf3df", 19, 47, 6, 2)
      r("#fcf3df", 24, 44, 4, 1)
    }
    if (nap && frame.peek && side === 1) {
      e(ink, 14, 38, 5, 4)
      r(white, 12, 35, 3, 3)
    } else if (blink || happy || nap) {
      const y = nap ? 39 : 37
      const lid = dark || points ? cream : ink
      r(lid, 10, y, 9, 2)
      r(lid, 9, y + (nap || sad ? -2 : 2), 2, 2)
      r(lid, 18, y + (nap || sad ? -2 : 2), 2, 2)
    } else if (grimace || tense || pleading) {
      const rim = dark || points || (calico && side < 0) ? cream : ink
      // Inner brows lift when pleading, then pinch together at a full tray.
      const y = face === "accident" ? 30 : 26
      r(rim, 9, y, 4, 2)
      r(rim, 13, y + (face === "full" ? -1 : 1), 4, 2)
      r(rim, 17, y + (face === "full" ? -2 : 2), 4, 2)
      if (grimace && (face !== "dust" || side < 0)) {
        r(rim, 9, 37, 5, 2)
        r(rim, 13, 36, 5, 2)
        r(rim, 17, 34, 5, 2)
        r(rim, 13, 39, 5, 2)
        r(rim, 17, 41, 4, 2)
      } else {
        const x = 15 + side * look
        const down = face === "accident" ? 3 : frame.lookY
        const ry = face === "accident" || face === "dust" ? 4 : tense ? 6 : 7
        e(iris, x, 37 + down, 7, ry + 1)
        e(ink, x, 37 + down, 6, ry)
        r(white, x - 4, 33 + down, 4, 4)
        r(white, x + 2, 37 + down, 2, 2)
        if (pleading) {
          r("#9ddafa", x - 3, 42, 7, 2)
          r(white, x - 2, 42, 3)
        }
      }
    } else if (frame.droop) {
      const lid = dark || points ? cream : ink
      e(ink, 15, 39, 5, 4)
      r(lid, 9, 35, 12, 2)
      r(lid, 20, 36, 2, 2)
      r(white, 12, 37, 3, 2)
      r(iris, 14, 41, 4)
      r(lid, 9, 30, 6)
      r(lid, 15, 31, 4)
    } else if (sulking) {
      // Brows slope down towards the nose.
      r(ink, 10, 36, 11, 3)
      r(ink, 16, 34, 6, 2)
      r(ink, 11 + side * 2, 38, 7, 4)
      r(white, 12 + side * 2, 38, 2, 2)
    } else if (sick) {
      r(ink, 10, 38, 10, 2)
      if (look) {
        r(ink, 12 + side * look, 39, 7, 5)
        r(white, 13 + side * look, 40, 2, 2)
      } else r(ink, 13, 40, 6, 2)
      r(stripe, 10, 33, 4)
      r(stripe, 14, 34, 6)
      r("#da665b", 19, 43, 8, 3)
      r("#ffad90", 20, 43, 1, 3)
      r("#ffad90", 24, 43, 1, 3)
    } else {
      ctx.save()
      ctx.translate(side * look, hungry && !frame.asking ? 2 : frame.lookY)
      if (!tabby) e(iris, 15, 37, 7, 7)
      e(ink, 15, 37, maturity === 0 ? 6 : 5, maturity === 0 ? 7 : 6)
      r(ink, 11, 32, 9, 11)
      r("#8a5339", 13, 41, 6, 2)
      r(iris, 14, 41, 4)
      r("#fffef5", 12, 33, 4, 4)
      r(white, 17, 38, 2, 2)
      if (hungry || pose === "thirsty") {
        const brow = dark || points ? cream : ink
        r(brow, 9, 25, 4, 2)
        r(brow, 13, 26, 4, 2)
        r(brow, 17, 27, 3, 2)
      }
      if (sad) {
        r(stripe, 10, 28, 4)
        r(stripe, 14, 27, 4)
      }
      if (pose === "shy") {
        r(fur, 9, 30, 13, 4)
        r(ink, 9, 34, 12, 2)
        r(white, 12, 36, 3, 2)
        r("#bce7ff", 13, 42, 5)
        if (side < 0) {
          r("#81c7ec", 17, 43, 3, 5 + breath)
          r("#effaff", 17, 43, 1, 3)
        }
      }
      ctx.restore()
    }
    r(cream, 28, 46, 15)
    r(cream, 31, 51, 11)
    r(cream, 29, 50, 5)
    ctx.restore()
  }
  if (tense) {
    const y = 30 + breath * 2
    p("#4b92bf", [
      [26, y - 6],
      [22, y + 1],
      [30, y + 1],
    ])
    e("#4b92bf", 26, y + 1, 4, 4)
    e("#94e6ff", 26, y + 1, 3, 3)
    r(white, 24, y, 2, 2)
  }
  r("#e26b67", -3, 45, 7, 2)
  r("#cc565a", -1, 47, 3)
  r(ink, 0, 48, 1, 3)
  if (frame.dusty) {
    dirt(brush, -24, 48)
    r("#966442", 19, 24, 6, 3)
    r("#bc8055", 22, 22, 4, 3)
    r("#906143", 27, 20, 2, 2)
  }
  if (tense || grimace) {
    r(ink, -6, 52, 3, 2)
    r(ink, -4, 50, 3, 2)
    r(ink, -1, 52, 3, 2)
    r(ink, 2, 50, 3, 2)
    r(ink, 5, 52, 2, 2)
  } else if (face === "hungry" && !mouth) {
    e(ink, 0, 53, 4, 3 + Number(breath === 2))
    r("#ff908f", -2, 54, 5, 2)
  } else if (pose === "shy" || sick || sulking || hungry || frame.droop || face === "accident") {
    r(ink, -3, 51, 7)
    r(ink, -5, 52, 2, 2)
    r(ink, 4, 52, 2, 2)
  } else {
    r(ink, -4, 51, 4)
    r(ink, 1, 51, 4)
    r(ink, -5, 49, 2, 2)
    r(ink, 4, 49, 2, 2)
  }
  if (pose === "nibble") {
    r(ink, -7, 50, 15, 8)
    for (const x of [-5, 3])
      p("#fff", [
        [x, 50],
        [x + 3, 50],
        [x + 1, 55],
      ])
    r("#fd8790", -3, 55, 7, 3)
  } else if (mouth) {
    e(ink, 0, 51 + Math.floor(mouth / 2), 4, Math.ceil(mouth / 2) + 1)
    r("#fd8790", -2, 50 + mouth, 5, 2)
  } else if (face === "thirsty" || (!face && pose === "thirsty")) {
    e("#df6570", 2, 53, 3, 3 + breath)
    r("#ffaca2", 1, 52, 3, 2)
  } else if (happy) {
    r(ink, -3, 52, 7, 3)
    r("#fd8790", -2, 52, 5, 3)
  }
  if (frame.sip) {
    e("#ef8c91", 0, 56, 2, 4)
    r("#73b3de", 2, 60, 2, 3)
  }
  if (frame.sneeze) {
    r("#b5deec", 8, 56, 3, 2)
    r("#b5deec", 12, 61, 2, 3)
  }
  if (frame.enough) {
    e(ink, 13, 53, 10, 11)
    e(cream, 13, 53, 9, 10)
    e("#ec9589", 13, 55, 5, 4)
    for (const x of [8, 13, 18]) e("#ec9589", x, x === 13 ? 46 : 48, 2, 2)
  }
  if (frame.washing) {
    const x = -9 + frame.washing,
      y = 58 + frame.washing
    e(ink, x - 6, y + 9, 8, 13)
    e(fur, x - 6, y + 9, 7, 12)
    paw(x, y)
    if (frame.washing < 4) r("#f38885", -3, 54, 4, 4)
  }
  if (pose === "wet") {
    for (const [x, y] of [
      [-26, 30],
      [24, 23],
      [30, 49],
      [-22, 68],
    ]) {
      r("#a3ddee", x, y, 2, 5)
      r("#eefaff", x, y + 1, 1, 2)
    }
  }
  if (accessory && accessory !== "va" && !sick) {
    ctx.save()
    if (accessory === "muc") ctx.translate(nap ? 20 : 0, nap ? 10 : 67)
    else ctx.translate(-20, tip + 16)
    if (accessory === "bow" || accessory === "muc") {
      for (const s of [-1, 1]) {
        e(ink, s * 7, 0, 7, 8)
        e("#c7454f", s * 7, 0, 6, 7)
        e("#f67872", s * 8, -2, 4, 4)
        r(paper, s * 8 - 1, -5, 3, 2)
      }
      e(ink, 0, 0, 4, 5)
      e("#ffce61", 0, 0, 3, 4)
    } else if (accessory === "flower") {
      for (const [x, y] of [
        [0, -7],
        [7, -1],
        [4, 6],
        [-4, 6],
        [-7, -1],
      ]) {
        e("#904855", x, y, 5, 5)
        e(paper, x, y, 4, 4)
      }
      e("#df8742", 0, 0, 5, 5)
      e("#ffe65f", 0, -1, 4, 4)
    } else if (accessory === "leaf") {
      r("#284543", -1, -8, 3, 13)
      for (const s of [-1, 1]) {
        e(ink, 6 * s, s * 3 - 5, 7, 5)
        e("#82c76c", 6 * s, s * 3 - 5, 6, 4)
        r("#fff599", 6 * s - 2, s * 3 - 7, 4, 2)
      }
    } else {
      p(ink, [
        [0, -13],
        [5, -5],
        [14, -3],
        [7, 3],
        [8, 13],
        [0, 8],
        [-9, 12],
        [-7, 3],
        [-14, -4],
        [-5, -5],
      ])
      p("#ffd655", [
        [0, -10],
        [4, -3],
        [10, -2],
        [5, 2],
        [6, 9],
        [0, 6],
        [-6, 9],
        [-5, 2],
        [-10, -2],
        [-4, -3],
      ])
      r(paper, -4, -1, 4, 3)
    }
    ctx.restore()
  }
  if (sick) {
    // A folded cold compress follows the forehead.
    r(ink, -15, 10, 31, 11)
    r("#77b9dc", -14, 11, 29, 9)
    r("#dbf3ff", -14, 11, 29, 6)
    r("#9dd6f5", -10, 11, 2, 6)
    r("#9dd6f5", 9, 11, 2, 6)
    r("#fff", -6, 12, 13, 2)
    if (!tense) {
      r("#96dbff", 25, 29, 3, 6)
      r("#edfbff", 25, 32, 1, 2)
    }
  }
  ctx.restore()
  if (lying) {
    paw(-22 - frame.stretch, 101)
    paw(3 + frame.stretch, 101)
  }
  if (pose === "nibble") {
    paw(-13, 61)
    paw(13, 61)
  }
  if (shy) {
    drawBox(brush)
    paw(-17, 65)
    paw(17, 65)
  }
  if ((hungry || pose === "thirsty") && !tense && !grimace && face !== "accident")
    drawBowlThought(brush, 17 - breath, pose === "thirsty")
  if (frame.askFromBox) {
    ctx.save()
    ctx.translate(-7, 0)
    drawBowlThought(brush, 16 - breath, false)
    ctx.restore()
  }
  if (pose === "pounce") {
    const y = 76 - frame.reach
    // The shoulder stays attached to the chest as the paw reaches for the toy.
    for (const [color, radius] of [
      [ink, 9],
      [fur, 8],
    ] as const) {
      for (let i = 0; i <= 12; i++) {
        const u = i / 12
        e(
          color,
          Math.round(17 + 26 * u),
          Math.round(81 + (y - 81) * u + 5 * Math.sin(u * Math.PI)),
          radius,
          radius,
        )
      }
    }
    e(ink, 43, y, 10, 10)
    e(cream, 43, y, 9, 9)
    e("#ef9991", 43, y + 2, 5, 3)
    for (const i of [-1, 0, 1]) e("#ef9991", 43 + i * 5, y - 4 + Math.abs(i), 2, 2)
  }
  if (pose === "content") {
    drawHeart(brush, 45, 20 - breath, "#ce514c")
    if (gift) drawTreasure(brush, gift)
  }
  ctx.restore()
}

type Brush = ReturnType<typeof pixels>
export function dirt({ rect: r }: Brush, x: number, y: number) {
  r("#966342", x - 6, y, 9, 3)
  r("#b6774e", x - 4, y - 2, 6, 4)
  r("#986443", x + 1, y - 3, 4, 3)
  r("#bc825a", x + 6, y - 4, 2, 2)
  r("#986443", x + 4, y + 2, 2, 2)
  r("#b6774e", x - 4, y + 4, 4, 1)
}

export function drawHeart({ rect: r }: Brush, x: number, y: number, color: string) {
  r(color, x - 5, y, 4, 2)
  r(color, x + 2, y, 4, 2)
  r(color, x - 6, y + 2, 13, 4)
  for (let i = 0; i < 6; i++) r(color, x - 5 + i, y + 6 + i, 11 - 2 * i)
}

function drawBox(brush: Brush) {
  const { rect: r, poly: p } = brush
  for (const side of [-1, 1]) {
    p(ink, [
      [37 * side, 61],
      [55 * side, 72],
      [50 * side, 87],
      [36 * side, 77],
    ])
    p("#dda568", [
      [38 * side, 63],
      [54 * side, 73],
      [49 * side, 85],
      [37 * side, 76],
    ])
  }
  p(ink, [
    [-42, 62],
    [43, 62],
    [40, 109],
    [-39, 109],
  ])
  p("#c58b55", [
    [-41, 63],
    [42, 63],
    [39, 108],
    [-38, 108],
  ])
  r("#f5bd7f", -41, 63, 83, 2)
  r("#a76a44", -38, 105, 77, 3)
  // Use the same two-tone hatching as the shadow on the cat's flank.
  for (let y = 65; y < 105; y++) for (let x = 5 + (y % 4); x < 39; x += 4) r("#b5774a", x, y)
  r("#edb97a", -7, 98, 15, 10)
  r("#ffe0a3", -5, 98, 2, 10)
  r("#995b3a", -33, 96, 13, 2)
  r("#995b3a", -33, 100, 8)
  drawHeart(brush, 0, 78, "#905032")
}

function drawBowlThought({ rect: r, ellipse: e, poly: p }: Brush, y: number, thirsty: boolean) {
  for (const border of [1, 0]) {
    const color = border ? ink : paper
    e(color, 46, y, 14 + border, 10 + border)
    e(color, 40, y + 13, 2 + border, 2 + border)
    e(color, 38, y + 18, 1 + border, 1 + border)
  }
  if (thirsty) {
    p("#337abc", [
      [46, y - 8],
      [52, y + 1],
      [40, y + 1],
    ])
    e("#337abc", 46, y + 2, 5, 5)
    e("#64cbea", 46, y + 1, 4, 4)
    r("#fff", 43, y, 2, 3)
    return
  }
  p("#4365a4", [
    [49, y],
    [56, y - 5],
    [56, y + 5],
  ])
  e("#4365a4", 44, y, 7, 4)
  r("#83bbdd", 42, y - 3, 6, 2)
  r(paper, 40, y - 1, 2, 2)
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
const white = "#ffffff"
