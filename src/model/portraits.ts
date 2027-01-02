import { OrthographicCamera, WebGLRenderer } from "three"
import type { Coat } from "../coats"
import { rooms as houseRooms, type Look, type RoomId } from "../houseState"
import { setModelPainter, type Frame, type Pose } from "../pixels"
import { Art, studio } from "./art"
import { kitten } from "./kitten"
import { Stride } from "./stride"
import { Turn } from "./turn"
import { Lesson } from "./lesson"
import { prop } from "./props"
import { interior } from "./interior"

// Share a small transparent drawing buffer across panels, minigames and prints.
// Only visible, animated dialog actors advance their own continuous clock.
function rig(coat: Coat, look?: Look) {
  const scene = studio()
  const art = new Art()
  const pet = art.group(scene)
  const animate = kitten(art, pet, coat, look)
  return {
    scene,
    art,
    pet,
    animate,
    stride: new Stride(),
    spin: new Turn(),
    lesson: new Lesson(),
    last: 0,
    time: 0,
  }
}
type Actor = ReturnType<typeof rig> & {
  key: string
  owner?: WeakRef<HTMLCanvasElement>
}
const pool: Actor[] = []

// Two cats can wear exactly the same coat in one panel. Reuse a live rig
// only when its old canvas is gone. Still photos have no animation history.
function actorFor(coat: Coat, look: Look | "muc" | "va" | undefined, canvas?: HTMLCanvasElement) {
  const key = coat + "/" + look
  for (const actor of pool) {
    if (actor.key !== key || !!actor.owner !== !!canvas) continue
    const owner = actor.owner?.deref()
    if (canvas && owner !== canvas) {
      if (owner?.isConnected) continue
      actor.owner = new WeakRef(canvas)
      actor.last = 0
    }
    return actor
  }
  if (pool.length >= 4) {
    const index = pool.findIndex((actor) => !actor.owner?.deref()?.isConnected)
    pool.splice(Math.max(0, index), 1)[0].art.dispose()
  }
  const actor = {
    ...rig(coat, look === "muc" ? "bow" : look === "va" ? "leaf" : look),
    key,
    owner: canvas && new WeakRef(canvas),
  }
  pool.push(actor)
  return actor
}
const images = new Map<string, string>()
const sprites = new Map<string, HTMLCanvasElement>()
const rooms = new Map<string, HTMLCanvasElement>()
let entranceKey: string | undefined
// Flat, transparent portraits for prints only. Never keep a reference to
// a destination canvas, a game save or an animated actor here.
const prints = new Map<string, HTMLCanvasElement>()
const printLimit = 12 // 256 × 256 RGBA, at most 3 MiB of pixel data.

export function clearPrints() {
  for (const image of prints.values()) image.width = image.height = 0
  prints.clear()
}

function savePrint(key: string, source: HTMLCanvasElement) {
  let image: HTMLCanvasElement
  if (prints.size === printLimit) {
    const oldest = prints.keys().next().value!
    image = prints.get(oldest)!
    prints.delete(oldest)
  } else {
    image = document.createElement("canvas")
    image.width = source.width
    image.height = source.height
  }
  const copy = image.getContext("2d")!
  copy.globalCompositeOperation = "copy"
  copy.drawImage(source, 0, 0)
  prints.set(key, image)
  return image
}

// Reuse primitive geometry and materials across the first circuit, without
// keeping any meshes or scenes once their backdrop has been copied.
let roomArt: Art | undefined
function releaseRoomArt() {
  roomArt?.dispose()
  roomArt = undefined
}
let renderer: WebGLRenderer | undefined,
  unavailable = false
const camera = new OrthographicCamera(0, 112, 112, 0, 1, 1000)
camera.position.z = 500
let reportFailure: (() => void) | undefined
export function stopGraphics() {
  if (unavailable) return
  unavailable = true
  const notify = reportFailure
  if (notify) queueMicrotask(notify)
}

export function buffer() {
  if (unavailable) return
  if (!renderer) {
    const canvas = document.createElement("canvas")
    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    })
    if (!context) {
      stopGraphics()
      return
    }
    renderer = new WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    renderer.setSize(256, 256, false)
    canvas.addEventListener(
      "webglcontextlost",
      stopGraphics,
      { once: true },
    )
  }
  return renderer
}
// A background is copied into the destination immediately. Its private
// backing store can be recycled without invalidating a visible canvas.
function oldestRoom() {
  const key = rooms.keys().next().value!
  const image = rooms.get(key)!
  rooms.delete(key)
  return image
}

function trimRooms(limit: number) {
  releaseRoomArt()
  // The next room can be newer than the room the player actually saw.
  const entrance = entranceKey && rooms.get(entranceKey)
  if (entranceKey && entrance) {
    rooms.delete(entranceKey)
    rooms.set(entranceKey, entrance)
  }
  while (rooms.size > limit) {
    const image = oldestRoom()
    image.width = image.height = 0
  }
}

export function releasePanels() {
  for (let i = pool.length - 1; i >= 0; i--) {
    if (pool[i].owner?.deref()?.isConnected) continue
    pool[i].art.dispose()
    pool.splice(i, 1)
  }
  trimRooms(document.hidden ? 1 : 2)
}

export function releaseIdleImages() {
  clearPrints()
  trimRooms(1)
}

export function disposePortraits() {
  reportFailure = undefined
  setModelPainter()
  clearPrints()
  for (const model of pool) model.art.dispose()
  pool.length = 0
  trimRooms(0)
  sprites.clear()
  images.clear()
  renderer?.dispose()
  renderer = undefined
}

const roomCamera = new OrthographicCamera(0, 240, 144, 0, 1, 1000)
roomCamera.position.z = 500

// One circuit of the house fits while browsing. Only the hall uses
// custom wallpaper and a movable scratch post.
function paintRoom(
  ctx: CanvasRenderingContext2D | null,
  ...settings: [
    view: Parameters<typeof interior>[2],
    season: number,
    night: boolean,
    wall: number,
    customPost: boolean,
  ]
) {
  if (settings[0] !== "hall") {
    settings[3] = 0
    settings[4] = false
  }
  const key = settings.join("/")
  // Visiting a prewarmed room also starts a tour. Home speculation alone
  // should never pin room geometry.
  if (ctx && !roomArt && rooms.size < houseRooms.length) roomArt = new Art()
  let image = rooms.get(key)
  if (image) rooms.delete(key)
  if (!image) {
    const art = roomArt ?? new Art()
    let copied = false
    try {
      const r = buffer()
      if (!r) return false
      const scene = studio()
      interior(art, scene, ...settings)
      r.setSize(720, 432, false)
      r.render(scene, roomCamera)
      if (r.getContext().isContextLost()) return false
      if (rooms.size >= houseRooms.length) image = oldestRoom()
      else {
        image = document.createElement("canvas")
        image.width = 720
        image.height = 432
      }
      const copy = image.getContext("2d")!
      copy.globalCompositeOperation = "copy"
      copy.drawImage(r.domElement, 0, 0)
      copied = true
    } catch {
      if (ctx) stopGraphics()
      return false
    } finally {
      if (art !== roomArt) art.dispose()
      else if (!copied || rooms.size + 1 >= houseRooms.length) releaseRoomArt()
      else art.releaseBatches() // Don't retain a flattened scene through a mesh's parent.
      renderer?.setSize(256, 256, false)
    }
  }
  rooms.set(key, image)
  if (ctx) entranceKey = key
  ctx?.drawImage(image, 0, 0)
  return key
}

// Give the home screen time to settle. Inside the house, look one step
// ahead between gestures, after the newly selected room has painted.
export function warmRoom(
  view: RoomId,
  season: number,
  wall = 0,
  post = false,
  when: "entrance" | "neighbor" | "tour" = "entrance",
) {
  if (unavailable || document.hidden) return
  let idle: number | undefined
  const prepare = () => {
    if (
      document.hidden ||
      document.querySelector("[data-held], [data-swiping], [data-air], [data-caress]")
    )
      return
    const next =
      when === "neighbor" ? houseRooms[(houseRooms.indexOf(view) + 1) % houseRooms.length] : view
    const key = paintRoom(null, next, season, next === "bed", wall, post)
    if (key && when === "entrance") entranceKey = key
  }
  const timer = window.setTimeout(
    () => {
      if (window.requestIdleCallback) idle = window.requestIdleCallback(prepare)
      else prepare()
    },
    when === "tour" ? 64 : when === "entrance" ? 320 : 740,
  )
  return () => {
    clearTimeout(timer)
    if (idle !== undefined) window.cancelIdleCallback(idle)
  }
}
export const roomPainter = { paintRoom, warmRoom }

function paint(
  ctx: CanvasRenderingContext2D,
  coat: Coat,
  pose: Pose,
  f: Frame,
  look: Look | "muc" | "va" | undefined,
  maturity: number,
  now?: number,
) {
  // The live room has its own rig. Keep only the hit target in the DOM.
  if (ctx.canvas.parentElement?.matches(".pet") && !ctx.canvas.closest(".in-round,.in-trail"))
    return false
  const key =
    now === undefined && ctx.canvas.hasAttribute("data-photo-layer")
      ? JSON.stringify([coat, pose, look, maturity, f])
      : undefined
  const cached = key && prints.get(key)
  if (key && cached) {
    prints.delete(key)
    prints.set(key, cached)
    ctx.clearRect(0, 0, 112, 112)
    ctx.drawImage(cached, 0, 0, 112, 112)
    return true
  }
  const r = buffer()
  if (!r) return false
  const model = actorFor(coat, look, now === undefined ? undefined : ctx.canvas)
  const { pet, scene, stride, animate } = model
  const walking = pose === "walking" || f.approach || (!!f.play && pose === "pounce")
  const lying = pose === "sick"
  const gap = now === undefined ? 0 : now - model.last
  const dt =
    now !== undefined && model.last && gap < 250 ? Math.max(0.001, Math.min(0.05, gap / 1000)) : 0
  model.last = now ?? 0
  model.time += dt
  const blend = dt ? 1 - Math.exp(-dt * 14) : 1
  const direction = f.play?.direction ?? (f.approach ? 1 : -1)
  stride.balance(Number(walking), direction, dt)
  if (now === undefined) stride.phase = (f.stride * Math.PI) / 3
  else if (f.play) stride.advance(f.play.speed * dt * (1 - f.play.air), dt)
  else stride.phase += stride.weight * dt * (f.approach ? 5.2 : 10.4)
  const small = maturity === 0 ? 0.94 : 1
  const spin = f.spin && model.spin.sample(f.spin.rank, f.spin.ms, f.spin.direction)
  pet.scale.set(
    small * (1 - 0.12 * stride.weight),
    pet.scale.y + (small * (lying ? 0.71 : 1) - pet.scale.y) * blend,
    small,
  )
  const eating = f.gesture === "eat" || f.gesture === "sip"
  const shiver = pose === "wet" && dt ? Math.sin(model.time * 35) * Math.max(0, Math.cos(model.time * 1.7)) ** 8 : f.shiver
  const x =
    49 + (f.play ? 7 - direction * 5 : 9) * stride.weight + shiver + (eating ? f.lean * 1.35 : 0)
  pet.position.x += (x - pet.position.x) * blend
  if (spin) {
    // Leave space for the whiskers and tail as they turn into profile.
    pet.scale.setScalar(small * (1 - spin.weight * Math.abs(spin.pivot) * 0.21))
    pet.position.x = 56 - 7 * Math.cos(spin.angle) * (1 - spin.weight)
  }
  pet.position.y += (5 - f.duck - pet.position.y) * blend
  pet.rotation.z += ((f.sneeze ? -0.08 : 0) - pet.rotation.z) * blend
  const ear = f.gesture === "earLeft" || f.gesture === "earRight"
  const stroke =
    ear ||
    f.gesture === "chin" ||
    f.gesture === "knead" ||
    f.gesture === "stroke" ||
    f.gesture === "left" ||
    f.gesture === "right"
  const activity = f.washing ? "wash" : f.stretch ? "stretch" : undefined
  animate(
    pose,
    now === undefined ? f.tail * 0.12 + f.breath * 0.32 : model.time,
    dt,
    Math.max(-1, Math.min(1, f.look / 3)),
    f.lookY * 0.5,
    f.droop || pose === "sad" || pose === "wet" || pose === "sulking",
    f.dusty,
    stride,
    activity,
    stroke && !f.enough ? 1 : 0,
    f.lean / 6,
    f.gesture === "bell",
    f,
    spin,
    f.lesson && model.lesson.sample(f.lesson.trick, f.lesson.rank, f.lesson.ms),
    undefined,
    ear ? "ear" : f.gesture,
  )
  r.render(scene, camera)
  ctx.clearRect(0, 0, 112, 112)
  ctx.drawImage(key ? savePrint(key, r.domElement) : r.domElement, 0, 0, 112, 112)
  return true
}

export function installPortraits(onFailure: () => void) {
  try {
    if (!buffer()) return false
  } catch {
    disposePortraits()
    return false
  }
  reportFailure = onFailure
  setModelPainter((...args) => {
    try {
      return paint(...args)
    } catch {
      stopGraphics()
      return false
    }
  }, bakedSprite)
  return true
}

export function bakedSprite(name: string, build = prop) {
  const cached = sprites.get(name)
  if (cached) return cached
  const r = buffer()
  if (!r) return
  const art = new Art()
  try {
    const scene = studio()
    build(art, scene, name)
    r.render(scene, camera)
    const sprite = document.createElement("canvas")
    const size =
      name === "dresser" || name === "rope" || name === "plant" || name === "box" ? 256 : 112
    sprite.width = sprite.height = size
    sprite.getContext("2d")!.drawImage(r.domElement, 0, 0, size, size)
    sprites.set(name, sprite)
    return sprite
  } finally {
    art.dispose()
  }
}

// Bake static items once. Dragging then only changes the SVG's transform.
export function propImage(name: string) {
  const cached = images.get(name)
  if (cached) return cached
  const art = new Art()
  try {
    const r = buffer()
    if (!r) return
    const scene = studio()
    prop(art, scene, name)
    r.render(scene, camera)
    const image = r.domElement.toDataURL()
    images.set(name, image)
    return image
  } finally {
    art.dispose()
  }
}
