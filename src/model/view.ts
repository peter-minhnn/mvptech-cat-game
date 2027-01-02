import * as T from "three"
import type { Pose } from "../pixels"
import type { Coat } from "../coats"
import type { Look } from "../houseState"
import type { Sky, Trip } from "../room"
import { Art, roomLight, studio } from "./art"
import { backdrop } from "./backdrop"
import { kitten } from "./kitten"
import { Stride } from "./stride"
import { visitProps } from "./visits"
import { Curiosity, touchesYarn } from "./curiosity"
import { faceAt, type Concern } from "../careFace"
import { Turn } from "./turn"
import { Lesson } from "./lesson"
import type { Trick } from "../skills"
import { Resolution } from "./resolution"
import { roundProbe } from "../roundProbe"
import { kickYarn } from "./roll"
import { dish, mat, room } from "./room"
import { yarn } from "./yarn"

export type ModelState = {
  stage: boolean
  cleaning: boolean
  tray: boolean
  visit?: Trip
  bell?: string
  post: boolean
  weakness: number
  hasDish: boolean
  active: boolean
  matching: boolean
  motion: boolean
  pose: Pose
  activity?: Trip
  hunting: boolean
  cheek: number
  close: boolean
  trick?: Trick
  tired: boolean
  dusty: boolean
  concern?: Concern
  full: boolean
  fed: boolean
  water: boolean
  weather: Sky
}

export function mountRoom(
  layer: HTMLDivElement,
  coat: Coat,
  look: Look | undefined,
  initial: ModelState,
  fail: () => void,
  onWidth: (w: number) => void,
) {
  const home = layer.closest<HTMLElement>(".home")!
  const pet = home.querySelector<HTMLButtonElement>(".pet")!
  let toy = home.querySelector<HTMLButtonElement>(".yarn")!
  const canvas = document.createElement("canvas")
  const gl = canvas.getContext("webgl2", {
    alpha: true,
    antialias: true,
    powerPreference: "low-power",
  })
  if (!gl) throw Error("WebGL 2")
  const renderer = new T.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: true })
  const background = document.createElement("canvas")
  const copy = background.getContext("2d")!
  layer.append(background, canvas)
  layer.classList.add("modeled")
  const camera = new T.OrthographicCamera(0, 1, 0, -1, 1, 5000)
  camera.position.z = 2200
  const live = studio()
  const art = new Art()
  const cat = art.group(live)
  const visits = visitProps(art, live)
  const feet: T.Object3D[] = []
  const animate = kitten(art, cat, coat, look, feet)
  let touching = false
  const stride = new Stride()
  const curiosity = new Curiosity()
  const spin = new Turn()
  const lesson = new Lesson()
  let cueStart = 0
  const resolution = new Resolution()
  const ball = yarn(art, live, initial.matching ? coat : undefined)
  const ballShadow = art.shadow(live, 0, 0, 0, 1, 1)
  let state = initial,
    width = 0,
    height = 0,
    size = 0,
    ground = 0
  // Cache the furniture in a second canvas. Only the rig and interactive
  // props need to move. The same camera aligns both layers.
  function furnish() {
    const scene = studio(),
      parts = new Art()
    try {
      const set = parts.group(scene)
      const unit = height / 270
      set.scale.setScalar(unit)
      roomLight(scene, state.weather)
      roomLight(live, state.weather)
      room(parts, set, Math.round(width / unit), state.weather, state.bell)
      visits.furnish(parts, set)
      if (!state.stage && !home.querySelector(".rug.woven"))
        mat(parts, scene, width / 2, -ground, size)
      const el = state.hasDish && home.querySelector(".dish-hit, .modeled ~ div.dish")
      if (el) {
        const rect = el.getBoundingClientRect()
        const bowl = dish(parts, scene, state.water, state.fed)
        bowl.position.set(rect.left + rect.width / 2, -rect.bottom, 150)
        bowl.scale.setScalar(size / 100)
      }
      renderer.render(scene, camera)
      background.width = canvas.width
      background.height = canvas.height
      backdrop(copy, Math.round(width / unit), state.weather)
      copy.drawImage(canvas, 0, 0)
    } finally {
      parts.dispose()
    }
  }
  function scaleBuffer() {
    const { ratio, reduced } = resolution
    art.simplify(live, reduced)
    const w = Math.max(1, Math.round(width * ratio))
    const h = Math.max(1, Math.round(height * ratio))
    if (canvas.width !== w || canvas.height !== h) renderer.setSize(w, h, false)
  }
  function resize() {
    stride.size = 0
    const viewportChanged = width !== home.clientWidth || height !== home.clientHeight
    width = home.clientWidth
    height = home.clientHeight
    if (!width || !height) return
    if (viewportChanged) onWidth(Math.round((270 * width) / height))
    const rect = home.querySelector<HTMLElement>(".rug")?.getBoundingClientRect()
    size = parseFloat(getComputedStyle(pet).width) / (pet.classList.contains("grown") ? 1.035 : 1)
    ground = rect?.bottom ?? pet.getBoundingClientRect().bottom
    visits.layout(width, height, state.post)
    layoutPending = false
    if (viewportChanged) resolution.reset(width, height, devicePixelRatio)
    scaleBuffer()
    camera.right = width
    camera.bottom = -height
    camera.updateProjectionMatrix()
    furnish()
  }
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  const still = () => !state.motion || reduce.matches
  let frame = 0,
    last = 0,
    clock = 0,
    away = false,
    layoutPending = false,
    resumed = false,
    disposed = false
  const clamp = (v: number) => Math.min(1, Math.max(-1, v))
  function paint(now: number) {
    frame = 0
    if (disposed || away || document.hidden || state.stage || !width || !height) return
    const quiet = still()
    const first = !last || resumed
    const delta = last && !quiet ? (resumed ? 1000 / 60 : Math.max(0, now - last)) : 0
    resumed = false
    if (quiet || !state.active) resolution.pause()
    else if (resolution.adapt(delta)) scaleBuffer()
    const step = Math.min(delta / 1000, 0.05)
    last = now
    clock += step
    const cueMs = quiet ? 1500 : (clock - cueStart) * 1000
    const r = pet.getBoundingClientRect()
    const walk = state.pose === "walking" || pet.hasAttribute("data-returning") || state.tray
    const facing = pet.hasAttribute("data-returning")
      ? r.left + r.width * 0.44 > width / 2
        ? -1
        : 1
      : pet.matches(".west")
        ? -1
        : 1
    const previousX = stride.x
    stride.follow(r.left + r.width * 0.44, r.bottom, r.width, step, walk, facing)
    const x = stride.x
    cat.position.set(x, -stride.y, 0)
    cat.scale.setScalar(stride.size / 100)
    if (!toy.isConnected) toy = home.querySelector<HTMLButtonElement>(".yarn")!
    const air = toy.getAttribute("data-air")
    const moving = air !== null || toy.hasAttribute("data-nudge")
    const kick = kickYarn.get(toy)
    ball.visible = ballShadow.visible =
      toy.firstElementChild?.localName === "span" && (!!kick || !pet.matches(".to-toy.back"))
    // A stationary non-yarn toy is drawn by the DOM. Only sample its position
    // while the cat is tracking it, and avoid updating hidden meshes.
    let bx = 0,
      by = 0,
      radius = 0
    if (moving || ball.visible) {
      const ballBox = toy.getBoundingClientRect()
      bx = ballBox.left + ballBox.width / 2
      radius = ballBox.width * 0.41
      by = ballBox.bottom - radius
      if (ball.visible) {
        ball.position.set(bx, -by, 300)
        ball.scale.setScalar(radius * (air === "held" ? 1.12 : 1))
        const angle = (width * 0.5 + size * 0.45 - bx) / Math.max(radius, 1)
        if (ball.rotation.z !== angle) ball.rotation.z = angle
        ballShadow.position.set(bx, -ground + 2, 180)
        ballShadow.scale.set(radius * 3, radius * 0.55, 1)
      }
    }
    const waiting = state.activity === "bowl"
    const touch = pet.dataset.caress
    const rub = pet.dataset.rub
    const free =
      state.active &&
      !quiet &&
      !state.tired &&
      touch === undefined &&
      !pet.hasAttribute("data-returning") &&
      !pet.hasAttribute("data-called")
    const hunting = free && state.hunting && ball.visible && !!kick
    // Keep the same clock through impact and landing, so a settling ball
    // doesn't trigger another crouch during the same visit.
    const subject = hunting ? "yarn" : free && !moving ? state.activity : undefined
    curiosity.sample(subject, step, state.weather.rain, state.close)
    curiosity.weakness = state.weakness
    const tracking = moving || hunting
    const gaze = tracking
      ? clamp((bx - x) / (r.width * 0.4))
      : walk
        ? facing
        : waiting
          ? Math.sin(clock * 2.8) * 0.58
          : curiosity.gaze
    const down = tracking ? clamp((by - r.top - r.height * 0.35) / r.height) : curiosity.down
    animate(
      rub === "knead" ? "knead" : state.pose,
      quiet ? 0 : clock,
      step,
      state.tray ? -0.8 : gaze,
      state.tray ? 0.84 : down,
      state.tired,
      state.dusty,
      stride,
      state.activity,
      touch === undefined ? curiosity.nuzzle : 1,
      touch === undefined ? state.cheek : Number(touch),
      pet.hasAttribute("data-called"),
      undefined,
      state.trick === "turn" ? spin.sample(3, cueMs) : undefined,
      state.trick && state.trick !== "turn" ? lesson.sample(state.trick, 3, cueMs) : undefined,
      curiosity,
      rub,
      (walk && !state.tray) || tracking || touch !== undefined || rub
        ? undefined
        : faceAt(state.concern, state.full, quiet ? 0 : clock, state.dusty),
    )
    visits.pose(state.visit, !!state.activity, curiosity.paw, curiosity.down)
    renderer.render(live, camera)
    // Sample only submitted animated frames. Keep the same display clock
    // as the mini-games and break the interval across pauses or remounts.
    if (roundProbe && state.active && !quiet) {
      const label = resolution.reduced ? "Mèo trong phòng (nhẹ)" : "Mèo trong phòng"
      if (first) roundProbe(label)
      roundProbe(label, now)
    }
    const contact =
      walk &&
      state.visit !== "nudge" &&
      step > 0 &&
      free &&
      !moving &&
      stride.weight > 0.2 &&
      ball.visible &&
      !!kick &&
      touchesYarn(feet, stride.size, bx, by, radius)
    if (contact && !touching) kick(facing, (stride.x - previousX) / step)
    touching = contact || (touching && moving)
    if (!quiet && state.active) frame = requestAnimationFrame(paint)
  }
  function pause() {
    cancelAnimationFrame(frame)
    frame = 0
    away = true
    resolution.pause()
    // The CSS travel can reset while away. Don't chase the old position
    // or count the distance across the room as a kick.
    stride.size = 0
    touching = false
    curiosity.sample(undefined, 0, false)
  }
  function wake() {
    if (away || disposed || document.hidden || frame || state.stage) return
    // A single regular step after a dialog, independent of the time to vsync.
    resumed = true
    frame = requestAnimationFrame(paint)
  }
  function resume() {
    if (document.hidden || !away) return
    away = false
    if (layoutPending || width !== home.clientWidth || height !== home.clientHeight) {
      resize()
    }
    wake()
  }
  const visibility = () => (document.hidden ? pause() : resume())
  function drag(e: PointerEvent) {
    if (
      state.active &&
      !frame &&
      e.buttons &&
      (toy.contains(e.target as Node) || pet.contains(e.target as Node))
    )
      wake()
  }
  const observer = new ResizeObserver(() => {
    if (width !== home.clientWidth || height !== home.clientHeight) {
      if (away || document.hidden) {
        layoutPending = true
        return
      }
      resize()
      wake()
    }
  })
  function lost() {
    fail()
  }
  function dispose() {
    disposed = true
    cancelAnimationFrame(frame)
    observer.disconnect()
    reduce.removeEventListener("change", wake)
    document.removeEventListener("visibilitychange", visibility)
    window.removeEventListener("pagehide", pause)
    window.removeEventListener("pageshow", resume)
    home.removeEventListener("pointermove", drag)
    canvas.removeEventListener("webglcontextlost", lost)
    art.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    layer.classList.remove("modeled")
    layer.replaceChildren()
  }
  try {
    resize()
    paint(performance.now())
    observer.observe(home)
    reduce.addEventListener("change", wake)
    document.addEventListener("visibilitychange", visibility)
    window.addEventListener("pagehide", pause)
    window.addEventListener("pageshow", resume)
    if (document.hidden) pause()
    home.addEventListener("pointermove", drag)
    canvas.addEventListener("webglcontextlost", lost)
  } catch (error) {
    dispose()
    throw error
  }
  return {
    dispose,
    update(next: ModelState) {
      const stageChanged = state.stage !== next.stage
      const relayout = stageChanged || state.cleaning !== next.cleaning || state.post !== next.post
      const redraw =
        state.hasDish !== next.hasDish ||
        state.bell !== next.bell ||
        state.fed !== next.fed ||
        state.water !== next.water ||
        state.weather.light !== next.weather.light ||
        state.weather.rain !== next.weather.rain
      const restart = state.active !== next.active || state.motion !== next.motion || still()
      if (state.trick !== next.trick) cueStart = clock
      if (state.matching !== next.matching) ball.dye(next.matching ? coat : undefined)
      state = next
      // Keep the last frame under a dialog. A meal can change both bowls
      // several times. Render the final state only once on return. Embedded
      // games still need their own room backdrop when entering or leaving.
      if (away || document.hidden || (!state.active && !state.stage && !stageChanged)) {
        layoutPending ||= relayout || redraw
        cancelAnimationFrame(frame)
        frame = 0
        resolution.pause()
        return
      }
      const layout = relayout || layoutPending
      if (layout) resize()
      else if (redraw) furnish()
      if (restart || redraw || layout) wake()
    },
  }
}
