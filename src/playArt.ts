import type { Coat } from "./coats"
import {
  catFrame,
  drawCat,
  sameFrame,
  ink,
  paper,
  pixels,
  modelSprite,
  type Frame,
  type Point,
  type Pose,
} from "./pixels"
import { meowTime } from "./audio"
import { bubbleCount, bubbleLayout, connected, type Trace } from "./bubbles"
import { bubbleIcon, bubblePainter } from "./bubbleArt"
import { padIcon, padPainter } from "./stepArt"
import { padY } from "./stepGame"
import {
  boxes,
  endedMatch,
  firefly,
  flightTime,
  hideAt,
  hiding,
  phaseTime,
  receiver,
  shoal,
  type Activity,
  type Match,
} from "./play"
import { catchY, pawsY, roomHeight, type Layout } from "./playLayout"
import { fishingRod, plume, strand } from "./Wand"
import { ballPose, ease, featherSpring, pounce, type Grip } from "./toyMotion"

type Surface = CanvasRenderingContext2D
const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(x, max))

function spark(ctx: Surface, x: number, y: number, size = 4, color = paper) {
  const { rect: r } = pixels(ctx)
  r(color, x - size, y, 2 * size + 1, 1)
  r(color, x, y - size, 1, 2 * size + 1)
  if (size >= 3) r(color, x - 1, y - 1, 3, 3)
}

function yarn(ctx: Surface, x: number, y: number, angle = 0, radius = 14, squash = 0) {
  const { ellipse: e, rect: r } = pixels(ctx)
  const press = modelSprite ? squash * 2 : Math.round(squash * 2)
  const rx = radius + press,
    ry = radius - press
  y += press
  const ball = modelSprite?.("ball")
  if (ball) {
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle)
    ctx.drawImage(ball, -rx, -ry, rx * 2, ry * 2)
    ctx.restore()
    return
  }
  e(ink, x, y, rx, ry)
  e("#654598", x, y, rx - 2, ry - 2)
  e("#a37acb", x - 1, y - 2, rx - 3, ry - 4)
  // Turn just the stitches, snapped to the pixel grid. The lamp stays overhead.
  const c = Math.cos(angle),
    s = Math.sin(angle)
  function stitch(color: string, u: number, v: number) {
    r(color, x + ((u * c - v * s) * rx) / 14 - 0.5, y + ((u * s + v * c) * ry) / 14 - 0.5, 2, 2)
  }
  for (let i = -8; i <= 8; i++) {
    const dx = Math.round(Math.sin(i * 0.18) * 2)
    stitch("#7047a0", i, dx + 1)
    stitch("#d6acf0", i, dx - 1)
    if (i < 1) stitch("#f6cefa", i + 1, -i - 9)
    if (i < 0) stitch("#9062bb", i + 4, -i - 10)
    if (i > 0) stitch("#bf8edf", i, 10 - i)
  }
  r("#ffe5ff", x - 5, y - ry + 4, 4, 2)
  r("#ffe5ff", x - 7, y - ry + 6, 2, 2)
}

function bug(ctx: Surface, x: number, y: number, t: number) {
  const sprite = modelSprite?.("bug")
  if (sprite) {
    const w = 30 + Math.sin(t / 60) * 4
    ctx.drawImage(sprite, x - w / 2, y - 16, w, 32)
    return
  }
  const { ellipse: e, rect: r } = pixels(ctx)
  const wing = ~~(Math.sin(t / 68) * 2)
  e("#ffea6640", x, y, 19, 19)
  e("#fff08857", x, y, 13, 13)
  for (const s of [-1, 1]) {
    e(ink, x + s * 7, y - 6 + wing, 6, 5)
    e("#d8efff", x + s * 7, y - 6 + wing, 5, 4)
    r(paper, x + s * 7 - 2, y - 8 + wing, 3, 2)
  }
  e(ink, x, y - 5, 5, 7)
  e("#ffaf2c", x, y + 2, 7, 7)
  e("#fff489", x, y + 2, 6, 6)
  r(paper, x - 3, y, 4, 4)
}
function box(ctx: Surface, x: number, y: number, k: number) {
  const sprite = modelSprite?.("box")
  if (sprite) {
    ctx.drawImage(sprite, x - 40 * k, y - 26 * k, 80 * k, 80 * k)
    return
  }
  ctx.save()
  ctx.translate(Math.round(x), Math.round(y))
  ctx.scale(k, k)
  const { rect: r, ellipse: e, poly: p } = pixels(ctx)
  r(ink, -30, -2, 61, 39)
  r("#b5683d", -28, 0, 57, 35)
  r("#df9959", -27, 0, 53, 32)
  for (let i = 0; i < 23; i++) r("#ce8348", 19 + ((i * 7) % 6), 8 + i, 2)
  for (const s of [-1, 1]) {
    ctx.save()
    ctx.scale(s, 1)
    p(ink, [
      [28, -3],
      [39, 6],
      [34, 16],
      [27, 10],
    ])
    p("#f2b770", [
      [29, 0],
      [37, 6],
      [33, 13],
      [29, 9],
    ])
    ctx.restore()
  }
  r(ink, -30, -3, 61, 9)
  r("#369580", -28, -1, 57, 5)
  r("#ffffff66", -28, -1, 55)
  r("#ffd68c", -5, 28, 10, 7)
  r("#8d512f", -23, 25, 10)
  r("#8d512f", -23, 28, 6)
  e("#81432d", 0, 19, 4, 3)
  for (const j of [-1, 0, 1]) e("#81432d", 4 * j, 13 + Math.abs(j), 1, 1)
  ctx.restore()
}

function paperFish(
  ctx: Surface,
  x: number,
  y: number,
  striped: boolean,
  flap: number,
  warm = true,
) {
  const fish = modelSprite?.("fish" + (striped ? "stripe" : "spot") + (warm ? "red" : "blue"))
  if (fish) {
    ctx.drawImage(fish, x - 23 + flap, y - 22, 44 - flap, 44)
    return
  }
  const { rect: r, poly: p } = pixels(ctx)
  x = Math.round(x)
  y = Math.round(y)
  const back = warm ? "#de5244" : "#35639c"
  const belly = warm ? "#ffb947" : "#44b3af"
  for (const edge of [2, 0]) {
    p(edge ? ink : back, [
      [x - 5, y],
      [x - 19 - edge + flap, y - 9 - edge],
      [x - 19 - edge + flap, y + 9 + edge],
    ])
    p(edge ? ink : back, [
      [x - 12 - edge, y],
      [x - 5 - edge, y - 10 - edge],
      [x + 8 + edge, y - 10 - edge],
      [x + 17 + edge, y],
      [x + 8 + edge, y + 10 + edge],
      [x - 5 - edge, y + 10 + edge],
    ])
  }
  p(belly, [
    [x - 10, y],
    [x + 14, y],
    [x + 7, y + 9],
    [x - 4, y + 9],
  ])
  r(belly, x - 17 + flap, y - 4, 3, 8)
  if (striped) {
    for (const dx of [-5, 2]) {
      r(paper, x + dx, y - 9, 3, 9)
      r(paper, x + dx + 2, y, 3, 9)
    }
  } else {
    for (const [dx, dy] of [
      [-5, 0],
      [0, -6],
      [2, 3],
    ])
      r(paper, x + dx, y + dy, 4, 4)
  }
  r(ink, x + 8, y - 5, 5, 5)
  r(paper, x + 9, y - 5, 2, 2)
}

// Rasterize the tail poses once. Nearest-neighbour sampling keeps the stripes sharp on narrow phones.
function fishSheet() {
  const sheet = document.createElement("canvas")
  sheet.width = 44 * 5
  sheet.height = 26 * 4
  const pen = sheet.getContext("2d")!
  for (let row = 0; row < 4; row++)
    for (let i = 0; i < 5; i++)
      paperFish(pen, i * 44 + 23, row * 26 + 13, !!(row % 2), i - 2, row >= 2)
  return sheet
}

export function icon(ctx: Surface, mode: Activity, coat: Coat) {
  const { rect: r, ellipse: e } = pixels(ctx)
  ctx.clearRect(0, 0, 56, 44)
  if (mode === "steps") padIcon(ctx)
  else if (mode === "bubbles") bubbleIcon(ctx)
  else if (mode === "fish") paperFish(ctx, 29, 22, true, 0)
  else if (mode === "wand") {
    strand(ctx, (t) => [21 + 28 * t, 9 - 6 * t], ink, 5)
    strand(ctx, (t) => [21 + 28 * t, 9 - 6 * t], "#eead51", 3)
    plume(ctx, 21, 15)
  } else if (mode === "ball") {
    strand(ctx, (t) => [25 + 26 * t, 32 + Math.sin(8 * t) * 4], "#64438d", 3)
    yarn(ctx, 21, 21)
  } else if (mode === "boxes") box(ctx, 28, 10, 0.71)
  else if (mode === "lights") {
    e("#403462", 28, 22, 21, 21)
    bug(ctx, 28, 23, 0)
    spark(ctx, 16, 29, 2)
    spark(ctx, 38, 11, 2)
  } else {
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, 56, 25)
    ctx.clip()
    ctx.translate(4, 0)
    ctx.scale(0.5, 0.5)
    drawCat(ctx, coat, "normal")
    ctx.restore()
    r(ink, 4, 24, 48, 5)
    r("#579e92", 5, 25, 46, 3)
    r("#995236", 7, 29, 42, 10)
    r("#df935f", 9, 29, 38, 8)
    r("#6f3d39", 23, 32, 10, 2)
  }
}

type Controls = {
  grip?: Grip
  held?: boolean
  pad?: number
  cursor?: Point
  idleTime?: number
  nextWand?: Point
  trace?: Trace
}
const dvh = (value: number) => (value * 100) / roomHeight + "dvh"

// Only toys paint onto the transparent foreground. The original room and
// cat remain mounted underneath, including the player's furniture and coat.
export function makeBoard(
  ctx: Surface,
  pet: HTMLCanvasElement,
  coat: Coat,
  l: Layout,
  accessory?: import("./houseState").Look,
) {
  const sprite = pet.getContext("2d")!
  const density = modelSprite
    ? Math.min(3, Math.max(1, Math.floor(Math.sqrt(850000 / (l.w * roomHeight)))))
    : 1
  if (ctx.canvas.width !== l.w * density) {
    ctx.canvas.width = l.w * density
    ctx.canvas.height = roomHeight * density
  }
  ctx.setTransform(density, 0, 0, density, 0, 0)
  const scale = pet.width / 112
  sprite.setTransform(scale, 0, 0, scale, 0, 0)
  // Reuse the cat canvas until a feature of the sprite changes.
  let previous: ReturnType<typeof catFrame> | undefined
  let previousPose: Pose | undefined
  let concealed = false
  let lastTop = NaN,
    lastLeft = NaN,
    lastScale = 0,
    lastClip = -1,
    lastGround = -1
  let lastX = 0,
    lastTime = -1
  let featherX = 0,
    featherY = 0
  const chase = { direction: 1, air: 0, crouch: 0, speed: 0 }
  const { w, xAt, catX, toyY, centre } = l
  let fins: HTMLCanvasElement | undefined
  const swing = featherSpring()
  const bubbles = bubbleLayout(l)
  let pearls: ReturnType<typeof bubblePainter> | undefined
  let pads: ReturnType<typeof padPainter> | undefined
  const { rect: r, ellipse: e } = pixels(ctx)
  return (
    m: Match,
    still: boolean,
    { grip, held = false, pad = -1, cursor, idleTime = 0, nextWand, trace }: Controls = {},
  ) => {
    ctx.clearRect(0, 0, w, roomHeight)
    const size = m.mode === "fish" ? Math.min(83, l.size) : l.size
    const t = still ? 0 : m.elapsed + idleTime
    const delta = m.elapsed - lastTime
    const age = phaseTime(m),
      show = m.phase === "reveal",
      moving = m.phase === "flight"
    const progress = still ? 1 : clamp(age / flightTime(m), 0, 1)
    const cheer = (x: number, y: number) => {
      const pop = still ? 0 : ease(age / 340)
      const fade = still ? 0 : ease((age - 210) / 280)
      ctx.save()
      ctx.globalAlpha = 1 - fade
      for (const s of [-1, 1]) {
        spark(ctx, x + s * (12 + 11 * pop), y - pop * 9, 5, "#ffec78")
        spark(ctx, x + s * (20 + 14 * pop), y + 9 - pop * 5, 3)
      }
      ctx.restore()
    }
    function cat(
      pose: Pose,
      x: number,
      y: number,
      k: number,
      dir = 1,
      look = 0,
      lift = 0,
      clip = 0,
      air = 0,
      crouch = 0,
    ) {
      const frame: Frame = catFrame(pose, t, meowTime())
      // The rig turns in space. Only the flat pixel sprite needs mirroring.
      const flip = modelSprite ? 1 : dir
      frame.look = look * flip
      frame.lookY = pose === "pounce" ? -2 : pose === "bat" ? 2 : lift
      if (pose === "pounce" || pose === "bat") frame.reach = lift
      const live = !!modelSprite && !still
      if (modelSprite) {
        chase.speed = lastTime >= 0 && delta > 0 ? (Math.abs(x - lastX) * 112000) / (k * delta) : 0
        if (!show || m.mode === "ball" || m.mode === "bubbles") chase.direction = dir
        chase.air = air
        chase.crouch = crouch
        frame.play = chase
      }
      lastTime = m.elapsed
      lastX = x
      if (live || previousPose !== pose || !sameFrame(previous, frame)) {
        drawCat(
          sprite,
          coat,
          pose,
          frame,
          undefined,
          accessory,
          1,
          live ? performance.now() : undefined,
        )
        previousPose = pose
        previous = frame
      }
      const offset = pose === "walking" && !live ? 60 : 49
      const left = x - ((offset * k) / 112) * flip
      const ground = endedMatch(m)
        ? pawsY
        : m.mode === "steps"
          ? toyY(padY)
          : m.mode === "ball"
            ? catchY + 7
            : pawsY
      // Blinking, looking and breathing only change the sprite, not its DOM placement.
      if (
        lastLeft === left &&
        lastTop === y - k &&
        lastScale === flip * k &&
        lastGround === ground &&
        lastClip === clip
      )
        return
      lastLeft = left
      lastTop = y - k
      lastScale = flip * k
      lastGround = ground
      lastClip = clip
      pet.style.transform =
        "translate(" +
        dvh(left) +
        "," +
        dvh(y - k) +
        ") scale(" +
        (flip * k) / 112 +
        "," +
        k / 112 +
        ")"
      pet.style.clipPath = clip ? "inset(0 0 " + clip + "% 0)" : ""
      const shadowSize = (k / 112) * (1 - Math.max(0, ground - y) / 150)
      pet.parentElement?.style.setProperty(
        "--shadow",
        clip
          ? "scale(0)"
          : "translate(" +
              dvh(x) +
              "," +
              dvh(ground - 4) +
              ") scale(" +
              shadowSize +
              ") translateX(-50%)",
      )
    }
    if (endedMatch(m)) {
      cat(m.score ? "happy" : "normal", centre, pawsY, size)
      if (m.score) cheer(centre, pawsY - size - 4)
      return
    }
    if (m.mode === "steps") {
      pads ??= padPainter(ctx, l, density, !!modelSprite)
      const p = pads(m, still, m.elapsed > 0, held ? pad : -1)
      const k = Math.min(size, 73, w * 0.44)
      const pose = p.air > 0.08 ? "pounce" : show ? (m.hit ? "happy" : "shy") : "normal"
      cat(pose, p.x, p.y, k, p.dir, p.air > 0 ? p.dir * 2 : 0, p.air * 9, 0, p.air, p.press)
      if (show && m.hit) cheer(centre, p.y - k)
    } else if (m.mode === "bubbles") {
      pearls ??= bubblePainter(ctx, bubbles, density, !!modelSprite)
      const n = bubbleCount(m)
      const next = show ? n - 1 : Math.min(n - 1, trace?.count ?? connected(m))
      const [tx, ty] = bubbles.at(m, next)
      const dir = tx < centre ? -1 : 1
      const k = Math.min(78, size, w * 0.47)
      const reach = tx - dir * k * 0.34
      const leap = show && !still ? pounce(age / 520, centre, reach, centre) : undefined
      const air = leap?.air ?? 0
      const height = Math.min(pawsY - k - 54, pawsY - ty - k * 0.38)
      cat(
        air > 0.12 ? "pounce" : show ? "happy" : "normal",
        leap?.x ?? centre,
        pawsY - height * air,
        k,
        dir,
        dir * 2,
        air > 0.12 ? Math.round(air * 22) : ty < 120 ? -2 : 1,
        0,
        air,
        leap?.crouch,
      )
      pearls(m, t, still, trace)
      if (show && (still || age >= 300)) cheer(tx, ty)
    } else if (m.mode === "hide") {
      const id = hiding.indexOf(hideAt(m))
      const [x, y] = l.rims[id]
      const k = Math.min(65, w * 0.38, Math.min(w - x, x) * 3)
      const pop = show ? (still ? 1 : ease(age / 160)) : 0
      const peek = still ? 1 : show ? 1 - ease((age - 365) / 155) : m.round ? ease(age / 165) : 1
      const visible = (29 + 34 * pop + 2 * Math.sin(t / 250)) * peek
      cat(
        show && m.hit ? "happy" : "normal",
        x,
        y + k * (1 - visible / 100),
        k,
        1,
        show ? 0 : Math.round(Math.sin(t / 360)),
        0,
        100 - visible,
      )
      box(ctx, centre, l.rims[4][1], l.hideScale)
      if (show && m.hit) cheer(x, y - k * 0.6)
    } else if (m.mode === "boxes") {
      const row = boxes(m, still),
        s = l.boxScale
      const ex = xAt(row.positions[row.initial])
      const k = 68 * s
      const rim = pawsY - 35 * s
      const peek = still
        ? 1
        : show
          ? ease(age / 165) * (1 - ease((age - 385) / 135))
          : (m.round ? ease(age / 135) : 1) * (1 - ease((age - 585) / 195))
      if (row.peek)
        cat(
          show && m.hit ? "happy" : "normal",
          ex,
          rim + k * (1 - peek * 0.66),
          k,
          1,
          0,
          0,
          100 - 66 * peek,
        )
      else if (!concealed) {
        lastClip = 100
        pet.style.clipPath = "inset(0 0 100% 0)"
        pet.parentElement?.style.setProperty("--shadow", "scale(0)")
      }
      concealed = !row.peek
      for (const id of [0, 1, 2].sort((a, b) => row.lift[b] - row.lift[a])) {
        const x = xAt(row.positions[id])
        const depth = row.lift[id] * s
        if (modelSprite) {
          ctx.fillStyle = "#48273755"
          ctx.beginPath()
          ctx.ellipse(x, pawsY - depth, 32 * s, 5 * s, 0, 0, Math.PI * 2)
          ctx.fill()
        } else e("#48273755", x, pawsY - depth, Math.round(32 * s), Math.ceil(5 * s))
        box(ctx, x, rim - depth, s)
      }
      if (show && m.hit) cheer(ex, rim - k * 0.67)
      if (show && !m.hit) {
        const wrong = xAt(m.x)
        for (const s of [-1, 1])
          strand(ctx, (t) => [wrong - 6 + t * 12, rim - 14 + (t - 0.5) * 12 * s], "#aa293e", 3)
      }
    } else if (m.mode === "ball") {
      const goal = receiver(m),
        k = Math.min(87, w * 0.44)
      const tMove = still ? 1 : ease((m.elapsed - (m.roll?.ready ?? m.since)) / 340)
      const prev = m.round ? receiver({ ...m, round: m.round - 1 }) : goal
      const cx = catX(prev + (goal - prev) * tMove, k)
      const ball = ballPose(m, l, still, grip)
      const { x, y, ground, lift, squash, angle } = ball
      const radius = modelSprite ? ball.radius : Math.round(ball.radius)
      const face = tMove < 1 ? Math.sign(goal - prev) : centre < cx ? -1 : 1
      const bat = !still && m.hit && ((moving && progress > 0.55) || (show && age < 170))
      const pose = bat
        ? "bat"
        : show && m.hit
          ? "happy"
          : m.round && tMove < 1
            ? "walking"
            : "normal"
      cat(
        pose,
        cx,
        catchY + 7,
        k,
        face,
        Math.round(clamp((x - cx) / 9, -3, 3)),
        bat ? Math.round(10 * (moving ? clamp((progress - 0.55) / 0.45, 0, 1) : 1 - age / 170)) : 2,
      )
      if (grip?.target !== undefined) {
        const end = xAt(grip.target)
        const n = Math.ceil(Math.hypot(end - x, catchY - ground) / 8)
        for (let i = 1; i < n; i++)
          r(paper, x + ((end - x) * i) / n, ground + ((catchY - ground) * i) / n, 3, 3)
        spark(ctx, end, catchY, 4, "#ffef95")
      }
      if (show && m.hit) cheer(cx, catchY - k)
      const shadow = radius - Math.round(lift * 0.5)
      if (modelSprite) {
        ctx.fillStyle = "#49274448"
        ctx.beginPath()
        ctx.ellipse(x, ground + radius - 1, Math.max(1, shadow), 3, 0, 0, Math.PI * 2)
        ctx.fill()
      } else e("#2b21435c", x, ground + radius - 1, shadow, 4)
      const side = Math.tanh((centre - x) / 18)
      const tail = (u: number): Point => [
        x + side * 8 * u - 16 * u,
        y + radius - 3 + 2 * Math.sin(8 * u + angle) + u * lift,
      ]
      strand(ctx, tail, "#553b7b", 3)
      strand(ctx, tail, "#c593f1")
      if (grip && !modelSprite) e("#ffed95", x, y, radius + 2, radius + 2)
      yarn(ctx, x, y, angle, radius, squash)
    } else {
      const lights = m.mode === "lights"
      const fish = m.mode === "fish" ? shoal(m, still) : undefined
      const target = fish?.find((f) => f.striped)
      const [a, b] =
        m.phase !== "ready"
          ? [m.x, m.y]
          : target
            ? [target.x, target.y]
            : lights
              ? firefly(m, still)
              : [m.x, m.y]
      const tx = xAt(a),
        ty = toyY(b)
      const start = catX(m.cat)
      const dir = tx === start ? (start > centre ? -1 : 1) : tx < start ? -1 : 1
      const reach = clamp(
        tx - dir * Math.min(size * 0.36, Math.abs(tx - start) * 0.65),
        size * 0.41,
        w - size * 0.41,
      )
      const arc = pounce(progress, start, reach, catX(a))
      const leap = still || !moving ? 0 : arc.air
      const crouch = still ? 0 : moving ? arc.crouch : show ? 0.72 * (1 - ease(age / 145)) : 0
      let x = moving ? arc.x : start
      // A drag can change the target and flight duration mid-run. Bound the
      // correction while the paws are pushing off, never after touchdown.
      if (moving && !still && m.mode === "wand" && lastTime >= 0 && progress < 0.63) {
        const blend =
          1 -
          Math.exp(-Math.max(0, m.elapsed - lastTime) / 40) * (1 - ease((progress - 0.3) / 0.33))
        x = lastX + (x - lastX) * blend
      }
      const jump = Math.max(8, pawsY - ty - size * (modelSprite ? 0.32 : 0.55))
      const lift = jump * leap
      const pawReach = clamp(((pawsY - jump - ty) * 112) / size - 36, 4, 32)
      const y = pawsY - lift
      const pose =
        show && m.hit ? "happy" : moving && !still ? (leap > 0.27 ? "pounce" : "walking") : "normal"
      const raised = Math.round(leap * pawReach)
      cat(
        pose,
        x,
        y,
        size,
        dir,
        clamp((tx - x) / 10, -3, 3),
        pose === "pounce" ? raised : -2,
        0,
        leap,
        crouch,
      )
      if (fish) {
        if (!modelSprite) fins ??= fishSheet()
        ctx.imageSmoothingEnabled = !!modelSprite
        const scale = Math.min(1, l.span / 190)
        for (const f of fish) {
          const selected = Math.abs(m.x - f.x) < 26
          if (show && selected && m.hit) continue
          const cx = xAt(f.x)
          const cy =
            toyY(f.y) - (show && selected && !still ? 8 * Math.sin((Math.PI * age) / 520) : 0)
          const row = Number(f.striped) + 2 * Number(f.warm)
          const column = 2 + Math.round(2 * Math.sin(t / 130 + f.x))
          if (!fins) {
            ctx.save()
            ctx.translate(cx, cy)
            ctx.scale(scale, scale)
            ctx.rotate(0.13 * Math.sin(t / 265 + f.x * 0.05))
            paperFish(ctx, 0, 0, f.striped, 2 * Math.sin(t / 130 + f.x * 0.05), f.warm)
            ctx.restore()
            continue
          }
          ctx.drawImage(
            fins,
            column * 44,
            row * 26,
            44,
            26,
            Math.round(cx - 23 * scale),
            Math.round(cy - 13 * scale),
            Math.round(44 * scale),
            Math.round(26 * scale),
          )
        }
      } else if (lights) {
        for (let i = 0; i < 12; i++)
          spark(
            ctx,
            (i * 73 + 16) % w,
            70 + ((i * 47) % 110),
            Math.round(1 + Math.sin(i + t / 600)),
            "#fff9b4",
          )
        if (!show) bug(ctx, tx, ty, t)
        else if (!still) {
          const settle = ease(age / 155)
          const perchX = start + size * 0.1
          const perchY = pawsY - size * 0.17
          ctx.save()
          ctx.globalAlpha = 1 - ease((age - 150) / 110)
          bug(ctx, tx + (perchX - tx) * settle, ty + (perchY - ty) * settle, t)
          ctx.restore()
        }
      } else {
        // Lift the feathers clear of the eyes once the cat lands.
        const liftAway = show && !still ? Math.min(1, age / 300) : 1
        const caught = !moving && m.cat === m.x && (show || m.round > 0)
        const restY = caught ? ty - Math.max(0, ty - (pawsY - size - 21)) * liftAway : ty
        const fx = nextWand ? xAt(nextWand[0]) : tx
        const fy = nextWand ? toyY(nextWand[1]) : restY
        // Track a grab immediately. A tap or keyboard move swings the toy in.
        const follow = !featherY || held || still ? 1 : 1 - Math.exp(-Math.max(delta, 0) / 48)
        featherX += (fx - featherX) * follow
        featherY += (fy - featherY) * follow
        const sway = still ? 0 : swing(featherX, m.elapsed, held)
        const drift = held ? 0 : sway * 0.65
        fishingRod(
          ctx,
          w,
          featherX + drift,
          featherY - 9 + Math.sin(t / 350) * 2 - (drift * drift) / 12,
          t,
          sway,
          held,
        )
        if (!modelSprite && pose === "pounce") {
          // Let the paw on the room canvas curl in front of the feathers.
          const k = size / 112
          ctx.save()
          ctx.globalCompositeOperation = "destination-out"
          e(ink, x + dir * 43 * k, y - (36 + raised) * k, Math.round(10 * k), Math.round(10 * k))
          ctx.restore()
        }
      }
      if (show && m.hit) cheer(x, pawsY - size - 3)
    }
    if (cursor) {
      for (const s of [-1, 1]) {
        r(ink, cursor[0] - 5, cursor[1] + s * 13 - 2, 11, 5)
        r("#ffec73", cursor[0] - 4, cursor[1] + s * 13 - 1, 9, 3)
      }
    }
  }
}
