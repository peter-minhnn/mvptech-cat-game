import type { Coat } from "./coats"
import { catFrame, drawCat, ink, paper, pixels, type Point, type Pose } from "./pixels"
import { meowTime } from "./audio"
import {
  boxes,
  duration,
  firefly,
  flightTime,
  hideAt,
  hiding,
  phaseTime,
  receiver,
  type Activity,
  type Match,
} from "./play"
import { catchY, pawsY, roomHeight, serveY, type Layout } from "./playLayout"
import { fishingRod, plume, strand } from "./Wand"

type Surface = CanvasRenderingContext2D
const clamp = (x: number, min: number, max: number) => Math.max(min, Math.min(x, max))

function spark(ctx: Surface, x: number, y: number, size = 4, color = paper) {
  const { rect: r } = pixels(ctx)
  r(color, x - size, y, 2 * size + 1, 1)
  r(color, x, y - size, 1, 2 * size + 1)
  if (size >= 3) r(color, x - 1, y - 1, 3, 3)
}

function yarn(ctx: Surface, x: number, y: number) {
  const { ellipse: e, rect: r } = pixels(ctx)
  e(ink, x, y, 14, 14)
  e("#654598", x, y, 12, 12)
  e("#a37acb", x - 1, y - 2, 11, 10)
  for (let i = -8; i <= 8; i++) {
    const dx = Math.round(Math.sin(i * 0.18) * 2)
    r("#7047a0", x + i, y + dx + 1, 2, 2)
    r("#d6acf0", x + i, y + dx - 1, 2, 2)
    if (i < 1) r("#f6cefa", x + i + 1, y - i - 9, 2, 2)
    if (i < 0) r("#9062bb", x + i + 4, y - i - 10, 2, 2)
    if (i > 0) r("#bf8edf", x + i, y + 11 - i, 2, 2)
  }
}

function bug(ctx: Surface, x: number, y: number, t: number) {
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
const bands = ["#4a8cbc", "#d45158", "#369580"]
function box(ctx: Surface, x: number, y: number, id: number, k: number) {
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
  r(bands[id], -28, -1, 57, 5)
  r("#ffffff66", -28, -1, 55)
  r("#ffd68c", -5, 28, 10, 7)
  r("#8d512f", -23, 25, 10)
  r("#8d512f", -23, 28, 6)
  for (let i = 0; i <= id; i++) {
    const a = i * 13 - id * 6
    e("#81432d", a, 19, 4, 3)
    for (const j of [-1, 0, 1]) e("#81432d", a + 4 * j, 13 + Math.abs(j), 1, 1)
  }
  ctx.restore()
}

export function icon(ctx: Surface, mode: Activity, coat: Coat) {
  const { rect: r, ellipse: e } = pixels(ctx)
  ctx.clearRect(0, 0, 56, 44)
  if (mode === "wand") {
    strand(ctx, (t) => [21 + 28 * t, 9 - 6 * t], ink, 5)
    strand(ctx, (t) => [21 + 28 * t, 9 - 6 * t], "#eead51", 3)
    plume(ctx, 21, 15)
  } else if (mode === "ball") {
    strand(ctx, (t) => [25 + 26 * t, 32 + Math.sin(8 * t) * 4], "#64438d", 3)
    yarn(ctx, 21, 21)
  } else if (mode === "boxes") box(ctx, 28, 10, 1, 0.71)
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

type Controls = { guide?: number; cursor?: Point; idleTime?: number; nextWand?: Point }
const dvh = (value: number) => (value * 100) / roomHeight + "dvh"

// Only toys paint onto the transparent foreground. The original room and
// cat remain mounted underneath, including the player's furniture and coat.
export function makeBoard(ctx: Surface, pet: HTMLCanvasElement, coat: Coat, l: Layout) {
  const sprite = pet.getContext("2d")!
  // The toys move at 25 fps. Reuse the cat canvas until a feature of the sprite changes.
  let previous: ReturnType<typeof catFrame> | undefined
  let previousPose: Pose | undefined
  const { w, xAt, catX, toyY, centre, size } = l
  const { rect: r, ellipse: e } = pixels(ctx)
  return (m: Match, still: boolean, { guide, cursor, idleTime = 0, nextWand }: Controls = {}) => {
    ctx.clearRect(0, 0, w, roomHeight)
    const t = still ? 0 : m.elapsed + idleTime
    const age = phaseTime(m),
      show = m.phase === "reveal",
      moving = m.phase === "flight"
    const progress = still ? 1 : clamp(age / flightTime(m), 0, 1)
    const cheer = (x: number, y: number) => {
      for (const s of [-1, 1]) {
        spark(ctx, x + s * 14, y, 5, "#ffec78")
        spark(ctx, x + s * 22, y + 9, 3)
      }
    }
    function cat(pose: Pose, x: number, y: number, k: number, dir = 1, look = 0, lift = 0, clip = 0) {
      const frame = catFrame(pose, t, meowTime())
      frame.look = look * dir
      frame.lookY = pose === "pounce" ? -2 : pose === "bat" ? 2 : lift
      if (pose === "pounce" || pose === "bat") frame.reach = lift
      if (
        previousPose !== pose ||
        !previous ||
        (Object.keys(frame) as (keyof typeof frame)[]).some((key) => previous![key] !== frame[key])
      ) {
        drawCat(sprite, coat, pose, frame)
        previousPose = pose
        previous = frame
      }
      const offset = pose === "walking" ? 60 : 49
      const left = x - ((offset * k) / 112) * dir
      pet.style.transform =
        "translate(" + dvh(left) + "," + dvh(y - k) + ") scale(" + (dir * k) / 112 + "," + k / 112 + ")"
      pet.style.clipPath = clip ? "inset(0 0 " + clip + "% 0)" : ""
      const ground = m.mode === "ball" && m.elapsed < duration ? catchY + 7 : pawsY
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
    if (m.elapsed >= duration) {
      cat(m.score ? "happy" : "normal", centre, pawsY, size)
      if (m.score) cheer(centre, pawsY - size - 4)
      return
    }
    if (m.mode === "hide") {
      const id = hiding.indexOf(hideAt(m))
      const [x, y] = l.rims[id]
      const k = Math.min(65, w * 0.38, Math.min(w - x, x) * 3)
      const pop = show ? (still ? 1 : Math.min(1, age / 130)) : 0
      const visible = 29 + 34 * pop + Math.round(2 * Math.sin(t / 250))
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
      box(ctx, centre, l.rims[4][1], 0, l.hideScale)
      if (show && m.hit) cheer(x, y - k * 0.6)
    } else if (m.mode === "boxes") {
      const row = boxes(m, still),
        s = l.boxScale
      const ex = xAt(row.positions[row.initial])
      const k = 68 * s
      const rim = pawsY - 35 * s
      cat(show && m.hit ? "happy" : "normal", ex, rim + k * 0.34, k, 1, 0, 0, row.peek ? 34 : 100)
      for (const [id, n] of row.positions.entries()) {
        const x = xAt(n)
        const jump = Math.sin((Math.PI * (n - 44)) / 76) ** 2 * s
        e("#48273755", x, pawsY, Math.round(32 * s), Math.ceil(5 * s))
        box(ctx, x, rim - jump * (id === row.initial ? 30 : -10), id, s)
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
      const tMove = still ? 1 : Math.min(1, age / 260)
      const prev = m.round ? receiver({ ...m, round: m.round - 1 }) : goal
      const cx = catX(prev + (goal - prev) * tMove, k)
      const u = moving ? progress : show && !still ? Math.max(0, 1 - age / 440) : 0
      const x = xAt(120 + (m.x - 120) * u)
      const y = serveY + (catchY - serveY) * u
      const face = centre < cx ? -1 : 1
      const bat = !still && m.hit && ((moving && progress > 0.55) || (show && age < 170))
      const pose = bat
        ? "bat"
        : show && m.hit
          ? "happy"
          : m.round && tMove < 1 && m.phase === "ready"
            ? "walking"
            : "normal"
      cat(
        pose,
        cx,
        catchY + 7,
        k,
        face,
        2 * face,
        bat ? Math.round(10 * clamp((u - 0.55) / 0.45, 0, 1)) : 2,
      )
      if (guide !== undefined)
        for (let i = 1; i < 9; i++)
          r(paper, xAt(120 + ((guide - 120) * i) / 9), serveY + ((catchY - serveY) * i) / 9, 3, 3)
      if (show && m.hit) cheer(cx, catchY - k)
      e("#2b21435c", x, y + 7, 13, 4)
      ctx.save()
      ctx.translate(Math.round(x), Math.round(y))
      if (!still) ctx.rotate((Math.round(u * 6) * Math.PI) / 2)
      strand(ctx, (t) => [7 + 14 * t, 9 + Math.sin(t * 6) * 2], "#553b7b", 2)
      yarn(ctx, 0, 0)
      ctx.restore()
    } else {
      const lights = m.mode === "lights"
      const [a, b] = lights && m.phase === "ready" ? firefly(m, still) : [m.x, m.y]
      const tx = xAt(a),
        ty = toyY(b)
      const start = catX(m.cat)
      const dir = tx === start ? (start > centre ? -1 : 1) : tx < start ? -1 : 1
      const reach = clamp(tx - dir * size * 0.36, size * 0.41, w - size * 0.41)
      const leap = still ? 0 : Math.sin(Math.PI * clamp((progress - 0.28) / 0.72, 0, 1))
      const land = clamp((progress - 0.68) / 0.32, 0, 1)
      const run = clamp(progress / 0.64, 0, 1)
      const x = moving ? start + (reach - start) * run + (catX(a) - reach) * land : start
      const jump = Math.max(8, pawsY - ty - size * 0.55)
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
        Math.round(clamp((tx - x) / 10, -3, 3)),
        pose === "pounce" ? raised : -2,
      )
      if (lights) {
        for (let i = 0; i < 12; i++)
          spark(
            ctx,
            (i * 73 + 16) % w,
            70 + ((i * 47) % 110),
            Math.round(1 + Math.sin(i + t / 600)),
            "#fff9b4",
          )
        if (!show) bug(ctx, tx, ty, t)
      } else {
        // Lift the feathers clear of the eyes once the cat lands.
        const liftAway = show && !still ? Math.min(1, age / 300) : 1
        const caught = !moving && m.cat === m.x && (show || m.round > 0)
        const restY = caught ? ty - Math.max(0, ty - (pawsY - size - 21)) * liftAway : ty
        const fx = nextWand ? xAt(nextWand[0]) : tx
        const fy = nextWand ? toyY(nextWand[1]) : restY
        fishingRod(ctx, w, fx, fy - 9 + Math.sin(t / 350) * 2, t)
        if (pose === "pounce") {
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
