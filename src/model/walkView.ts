import * as T from "three"
import { careSigns, catPose, serving, type Game } from "../game"
import { faceAt } from "../careFace"
import { coatOf } from "../coats"
import type { Sky } from "../room"
import { roundProbe } from "../roundProbe"
import { Art, roomLight, studio } from "./art"
import { cottage, floorShadow } from "./cottage"
import { kitten } from "./kitten"
import { Resolution } from "./resolution"
import { Stride } from "./stride"
import { dish } from "./room"
import { yarn } from "./yarn"
import { sandTray } from "./sandTray"
import type { PetZone } from "../houseState"
import { LookMotion, Walker, bay, clamp, eyeHeight, type Viewpoint } from "./walk"
import { firstPerson } from "./firstPerson"
import { hands } from "./hands"
import { careScene, floorTool } from "./careProps"
import { pawPlay } from "./pawPlay"
import { isRally, tools, type Tool } from "./directCare"

import { railVisible, type RailItem } from "../railway"
import { paperTrain, railSpots, railItems } from "./paperTrain"

export type Target = RailItem | "floor" | "cat" | "food" | "water" | "play" | "litter" | "sleep"
  | "window" | "drawer" | "plant" | "photos" | "book" | "scratch"
export const toolTarget = (tool: Tool): Target => tool === "food" || tool === "water" ||
  tool === "litter" || tool === "floor" || tool === "sleep" ? tool : "cat"
export type Phase = "approach" | "carry" | "ready" | "using"
type Events = {
  phase: (phase: Phase) => void
  cue: (value: number) => void
  miss: (message: string) => void
  finish: (tool: Tool, pile?: number) => void
  cancel: () => void
  toggle: () => void
  lock: (locked: boolean) => void
  focus: (target?: Target) => void
  fallback: () => void
  story: () => void
  menu: () => void
  more: () => void
  bedtime: () => void
  flavor: () => void
  slot: (index: number) => void
  change: (room: number, near: boolean) => void
  tap: (target: Target, zone?: PetZone, side?: number) => void
  exit: () => void
}

export function mountWalk(canvas: HTMLCanvasElement, stick: HTMLElement,
  game: Game, sky: Sky, events: Events, start?: Viewpoint) {
  const renderer = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: "low-power" })
  renderer.autoClear = false
  const art = new Art()
  const scene = studio()
  roomLight(scene, sky)
  const lamps = scene.children.filter((m): m is T.Light => m instanceof T.Light)
    .map(light => ({ light, strength: light.intensity }))
  let darkness = catPose(game) === "sleeping" ? 1 : 0
  const camera = new T.PerspectiveCamera(58, 1, 0.04, 24)
  const player = new Walker()
  if (start) Object.assign(player, start)
  const look = new LookMotion()
  let petZone: PetZone = "cheek"
  let approachPet: PetZone | undefined
  let focused: Target | undefined
  let walkingLocked = false, strideWeight = 0
  const quality = new Resolution()
  const stride = new Stride()
  const reduce = matchMedia("(prefers-reduced-motion: reduce)")
  const keys = new Set<string>()
  let active = false, hidden = false, motion = game.motion
  let frame = 0, last = 0, clock = 0, petUntil = 0, hand = 0
  let lookId = -1, stickId = -1, startX = 0, startY = 0, px = 0, py = 0
  let stickX = 0, stickY = 0, radius = 1, sideways = 0, forward = 0
  let target: Target | undefined, dragged = false
  let previousRoom = -1, previousNear = false
  let rig: ReturnType<typeof hands>
  let tool: Tool | undefined, phase: Phase = "ready", progress = 0, count = 0
  let mouseLook = true, driveTime = 0
  let hover = false, walkingMouse = -1
  let sensitivity = 0, width = 1, height = 1
  let carrying = false
  let contact = false, pile: number | undefined
  let strokeLength = 0, launchRadius = 0, lift = 0
  const origin = new T.Vector3()
  const point = new T.Vector3()
  let piles: T.Group[]
  let bowls: ReturnType<typeof dish>[]
  let meal = serving(game.cat!)
  const cat = game.cat!
  const coat = coatOf(cat)
  const pet = art.group(scene, 0, 0.048, -0.4)
  pet.scale.setScalar(0.011)
  const props = art.group(scene)
  const rally = pawPlay(art, props, pet)
  let flutterHits = cat.pawPlay?.flutter ?? 0
  const mess = careScene(art, props)
  let cleaner = floorTool(cat)
  function floorPoint() {
    return (mess.marks.find(m => m.visible) ?? mess.spill).position
  }
  const train = paperTrain(art, props)
  let guidedTrain = false
  let rail = cat.railway
  let pose: ReturnType<typeof catPose> = catPose(game)
  let signs = careSigns(game)
  let animate: ReturnType<typeof kitten>
  const quiet = () => !motion || reduce.matches
  const running = () => active && !document.hidden && !hidden
  // Test only the reachable props, with a little extra space for fingers.
  // This avoids raycasting every strand of yarn or every board in the house.
  const ray = new T.Ray(), hit = new T.Vector3()
  const zones: { room: number; action: Target; bounds: T.Box3 }[] = []
  function zone(room: number, action: Target, x: number, z: number, w: number, h: number, d: number, base = 0) {
    zones.push({ room, action, bounds: new T.Box3(
      new T.Vector3(x - w / 2, base, z - d / 2), new T.Vector3(x + w / 2, base + h, z + d / 2),
    ) })
  }
  zone(1, "cat", 0, pet.position.z, 0.92, 1.2, 0.62)
  zone(2, "sleep", 4.7, -1.92, 2.05, 0.75, 1.93)
  zone(2, "litter", bay + 0.94, -1.1, 1.36, 0.51, 0.92)
  zone(0, "food", -bay - 0.39, -1.03, 0.78, 0.36, 0.74)
  zone(0, "water", -bay + 0.39, -1.03, 0.78, 0.36, 0.74)
  // Raised targets stop at their own lower edge so taps on the floor still walk.
  for (const room of [0, 1, 2])
    zone(room, "window", (room - 1) * bay, -2.81, 2.44, 1.58, 0.14, 1.22)
  for (const side of [-1, 1]) {
    zone(1, "photos", side * 1.86, 3.22, 0.84, 0.94, 0.16, 1.1)
    zone(1, "book", side * 2.04, -2.81, 0.56, 0.47, 0.3, 1.93)
  }
  zone(1, "drawer", -1.99, -2.35, 0.91, 0.8, 0.76)
  zone(1, "plant", -1.96, -2.29, 0.64, 0.91, 0.6, 0.8)
  zone(1, "plant", 1.97, -2.23, 1.07, 1.82, 0.83)
  zone(0, "plant", -4.25, -2.55, 0.58, 0.82, 0.58, 1.05)
  zone(2, "scratch", 7.1, -2.4, 0.78, 2.04, 0.78)
  for (const id of railItems) {
    const p = railSpots[id]
    zone(p.room, id, p.x, p.z, 0.52, 0.45, 0.44, p.y - 0.2)
  }
  const floorBounds = new T.Box3()
  const padding = new T.Vector3(0.135, 0.085, 0.14)
  const surfaces = [mess.spill, ...mess.marks]
  let printIndex: number | undefined
  function pick(e?: PointerEvent): Target | undefined {
    ray.origin.copy(camera.position)
    ray.direction.set(e ? e.offsetX * 2 / width - 1 : 0, e ? 1 - e.offsetY * 2 / height : 0, 0.5)
      .unproject(camera).sub(camera.position).normalize()
    let closest = Infinity, action: Target | undefined
    for (const zone of zones) {
      if (player.room !== zone.room) continue
      if (zone.action in railSpots && (!rail || !railVisible(rail, zone.action as RailItem) ||
        (zone.action === "train" && train.moving))) continue
      if (!ray.intersectBox(zone.bounds, hit)) continue
      const distance = hit.distanceToSquared(camera.position)
      if (distance < closest) {
        closest = distance
        point.copy(hit)
        action = zone.action
      }
    }
    if (player.room === 1) {
      for (let i = 0; i < surfaces.length; i++) {
        const m = surfaces[i]
        if (!m.visible) continue
        floorBounds.min.copy(m.position).sub(padding)
        floorBounds.max.copy(m.position).add(padding)
        if (!i) floorBounds.expandByScalar(0.105)
        if (!ray.intersectBox(floorBounds, hit)) continue
        const distance = hit.distanceToSquared(camera.position)
        if (distance >= closest) continue
        closest = distance
        action = "floor"
        printIndex = i ? i - 1 : undefined
        point.copy(m.position)
      }
    }
    return action
  }
  function resizeBuffer() {
    art.simplify(pet, quality.reduced)
    renderer.setSize(Math.round(canvas.clientWidth * quality.ratio), Math.round(canvas.clientHeight * quality.ratio), false)
  }
  // Only the train and save-driven props can change target without camera motion.
  const sight = { x: NaN, z: 0, yaw: 0, pitch: 0, train: false, target: undefined as Target | undefined }
  function centerFocus() {
    const { x, z, yaw, pitch } = player
    if (sight.x !== x || sight.z !== z || sight.yaw !== yaw || sight.pitch !== pitch || sight.train !== train.moving) {
      sight.x = x
      sight.z = z
      sight.yaw = yaw
      sight.pitch = pitch
      sight.train = train.moving
      sight.target = pick()
    }
    return sight.target
  }
  let density = 0
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight
    if (w === width && h === height && density === devicePixelRatio) return
    sight.x = NaN
    resetInput(true)
    if (!w || !h) return
    density = devicePixelRatio
    width = w
    height = h
    quality.reset(w, h, density)
    rig.resize(w, h)
    sensitivity = clamp(2.4 / Math.min(w, h), 0.0022, 0.005)
    camera.aspect = w / h
    camera.fov = clamp(58 / Math.sqrt(camera.aspect), 58, 76)
    camera.updateProjectionMatrix()
    resizeBuffer()
    request()
  }
  const observer = new ResizeObserver(resize)
  function request() {
    if (!frame && running()) frame = requestAnimationFrame(draw)
  }
  let resting = false
  function moveBall() {
    const playing = tool === "play"
    if (resting && !playing) return
    resting = !playing
    toy.visible = toyShadow.visible = !playing || progress > 0
    if (playing && !progress) return
    if (!playing) {
      toy.position.set(0.85, 0.2, 0.05)
      toy.scale.setScalar(0.14)
      toy.rotation.set(0, 0, 0)
    } else {
      // Two parabolas, from the hand to the paw and back. A swipe
      // determines the side, height and spin of the throw.
      const returning = progress >= 0.5
      const t = returning ? 2 - progress * 2 : progress * 2
      if (returning) launchRadius = rig.launch(camera, origin)
      toy.position.lerpVectors(origin, point, t)
      toy.position.y += 4 * t * (1 - t) * (returning ? 0.16 : lift)
      toy.scale.setScalar(launchRadius + (0.105 - launchRadius) * t)
      toy.rotation.x = t * Math.PI * 2
      toy.rotation.z = -t * point.x * 9
    }
    toyShadow.position.x = toy.position.x
    toyShadow.position.z = toy.position.z
  }
  function draw(now: number) {
    frame = 0
    if (!running()) return
    const delta = last ? now - last : 0
    last = now
    const dt = Math.min(0.05, delta / 1000)
    const still = quiet()
    if (!still) {
      clock += dt
      if (quality.adapt(delta)) resizeBuffer()
    }
    const right = sideways + Number(keys.has("KeyD")) - Number(keys.has("KeyA"))
    const ahead = forward + Number(walkingLocked || walkingMouse !== -1) + Number(keys.has("KeyW")) - Number(keys.has("KeyS"))
    const turn = Number(keys.has("ArrowLeft")) - Number(keys.has("ArrowRight"))
    const incline = Number(keys.has("ArrowUp")) - Number(keys.has("ArrowDown"))
    if (right || ahead || turn || incline) guidedTrain = false
    look.step(player, dt, still)
    if (turn || incline) player.look(turn * 2 * dt, incline * dt * 1.4)
    if (right || ahead) {
      driveTime = Math.min(1, driveTime + dt * 7)
      player.move(right, ahead, dt * driveTime)
    } else driveTime = 0
    player.step(dt)
    if (tool && phase === "using") {
      progress = still ? 1 : Math.min(1, progress + dt / (tool === "play" ? 0.94 : isRally(tool) ? 0.64 : 1.08))
      if (progress === 1) {
        progress = 0
        setPhase("ready")
        lookId = -1
        releaseHand()
        contact = false
        if (isRally(tool)) {
          rally.next()
          if (tool === "five") events.cue(rally.side)
        }
        events.finish(tool, pile)
        pile = undefined
      }
    }
    const near = player.nearby && !player.touring
    if (approachPet && !player.touring) {
      const zone = approachPet
      approachPet = undefined
      if (near) events.tap("cat", zone)
    }
    if (previousRoom !== player.room || previousNear !== near) {
      previousRoom = player.room
      previousNear = near
      events.change(previousRoom, near)
    }
    camera.position.set(player.x, eyeHeight, player.z)
    camera.rotation.set(player.pitch, player.yaw, 0, "YXZ")
    if (tool || fpp.locked) camera.updateMatrixWorld()
    if (tool && !player.touring && lookId === -1 && phase !== "using") {
      setPhase(inReach(tool) ? "ready" : "carry")
    }
    // Do not overwrite the active throw or pour destination with a focus ray.
    const underSight = fpp.locked && phase !== "using" && !player.touring ? centerFocus() : undefined
    if (focused !== underSight) {
      focused = underSight
      events.focus(focused)
    }
    // Keep the reach attached to the world. Turning right away from a bowl
    // interrupts the action before the hand could project behind the camera.
    if (fpp.locked && progress && tool !== "play" && !rig.aim(camera, point)) cancelGesture()
    train.step(dt, still)
    const watching = train.moving && !tool && pose !== "sleeping" && pose !== "sick" && petUntil <= now
    const follow = watching ? train.gaze : clamp(player.towardCat, -1.25, 1.25)
    pet.rotation.y += (follow - pet.rotation.y) * (still || !dt ? 1 : 1 - Math.exp(-dt * 4))
    const rubbing = near && target === "cat" && dragged
    const touching = near && (petUntil > now || rubbing || (tool === "brush" && (contact || progress > 0)))
    const playing = isRally(tool) && (phase === "ready" || phase === "using")
    const flying = playing && tool === "flutter"
    if (tool === "flutter") {
      const low = rally.low
      if (flying) rally.fly(dt, still, flutterHits, progress, camera.aspect)
      else rally.hide()
      if (low !== rally.low) events.cue(Number(rally.low))
    }
    const catching = (tool === "play" && progress > 0.34 && progress < 0.64) ||
      (playing && (tool === "five" ? progress < 0.6 : progress > 0.12 && progress < 0.74))
    const paw = tool === "five" ? rally.side : flying ? rally.strike : point.x
    const gaze = flying ? rally.gaze : catching ? (tool === "five" ? paw * 0.55 : paw * 2) : watching ? train.gaze : 0
    const tasting = tool === "treat" && progress > 0.32 && progress < 0.83
    const face = tasting ? "happy" : catching ? (paw < 0 ? "batLeft" : "bat") : pose
    animate(face, clock, still ? 0 : dt, clamp(follow - pet.rotation.y + gaze, -1, 1), -0.48,
      !!signs?.tired, !!signs?.dusty, stride, undefined, Number(touching), hand,
      false, undefined, undefined, undefined, undefined, touching ? (tool ? "cheek" : petZone) : undefined,
      faceAt(signs?.concern, !!signs?.full, clock, !!signs?.dusty), tool === "five" ? 1.4 : undefined)
    if (progress || previewDirty) previewCare()
    moveBall()
    const night = pose === "sleeping" ? 1 : 0
    if (night !== darkness || !dt) {
      darkness += (night - darkness) * (still ? 1 : 1 - Math.exp(-dt * 4))
      if (Math.abs(night - darkness) < 0.001) darkness = night
      for (const lamp of lamps) lamp.light.intensity = lamp.strength * (1 - 0.56 * darkness)
    }
    renderer.clear()
    renderer.render(scene, camera)
    const moving = Number(!!(right || ahead || player.touring))
    strideWeight += (moving - strideWeight) * (1 - Math.exp(-dt * 12))
    const sway = still ? 0 : Math.sin(clock * 9) * strideWeight * 3
    let strokeTime = near && !still && petUntil > now ? 1 - (petUntil - now) / 1150 : 0
    if (!tool && strokeTime > 0 && strokeTime < 1) {
      hit.set(hand * 0.24, petZone === "ear" ? 1.02 : petZone === "chin" ? 0.49 : 0.71, -0.13)
      if (!rig.aim(camera, hit)) strokeTime = 0
    }
    rig.draw(renderer, tool, progress, contact, still ? 0 : dt, sway, rubbing, strokeTime, cleaner)
    if (!still && roundProbe) roundProbe("Dạo nhà", now)
    if (!still || keys.size || walkingLocked || walkingMouse !== -1 || forward || sideways || player.touring || phase === "using") request()
    else last = 0
  }
  let previewDirty = true
  function previewCare() {
    previewDirty = progress > 0
    // Preview the contents without changing the save before completion.
    const fill = clamp((progress - 0.43) / 0.39, 0, 1)
    for (let i = 0; i < bowls.length; i++) {
      const contents = bowls[i].contents
      const kind = i ? "water" : "food"
      const amount = meal[kind] ? 1 : tool === kind ? fill : 0
      contents.visible = amount > 0
      if (amount) contents.scale.setScalar(amount)
    }
    for (let i = 0; i < piles.length; i++)
      piles[i].scale.setScalar(tool === "litter" && i === pile && progress > 0.48 ? 0 : 1)
  }
  function setPhase(next: Phase) {
    if (phase === next) return
    if (next === "using" && tool === "play") launchRadius = rig.launch(camera, origin)
    if (next === "carry") releaseHand()
    phase = next
    events.phase(next)
  }
  // Use the live view and arm's reach, not a particular standing location.
  function guideTool(action: Tool) {
    const room = tools[action].room
    const floor = action === "floor"
    if (floor) hit.copy(floorPoint())
    else if (room === 0) hit.set(-bay + (action === "food" ? -0.39 : 0.39), 0.28, -1.03)
    else if (room === 1) hit.set(0, 0.64, -0.4)
    else if (action === "sleep") hit.set(4.7, 0.53, -1.65)
    else hit.set(bay + 0.94, 0.22, -1.1)
    resetInput()
    player.visit(room, quiet(), hit, floor && hit.x < -1 ? -1.5 : undefined)
    setPhase("approach")
    request()
  }
  function inReach(action: Tool) {
    const room = tools[action].room
    if (player.room !== room) return false
    if (action === "floor" || action === "sleep") {
      if (action === "floor") hit.copy(floorPoint())
      else hit.set(4.7, 0.53, -1.65)
      if (Math.hypot(player.x - hit.x, player.z - hit.z) > 3.45) return false
      hit.project(camera)
      return Math.abs(hit.x) < 0.95 && Math.abs(hit.y) < 0.83 && hit.z < 1
    }
    if (room === 1 && !player.nearby) return false
    const x = room === 0 ? -bay + (action === "water" ? 0.39 : -0.39) : room === 2 ? bay + 0.94 : 0
    const z = room === 1 ? pet.position.z : -1.05
    if (Math.hypot(player.x - x, player.z - z) > 2.78) return false
    hit.set(x, room === 1 ? 0.65 : 0.35, z).project(camera)
    return Math.abs(hit.x) < 0.94 && Math.abs(hit.y) < 0.65 && hit.z < 1
  }
  function equip(next?: Tool) {
    if (fpp.locked) {
      // Selecting another slot must not interrupt a held movement key.
      cancelGesture()
      petUntil = 0
    } else resetInput()
    if (tool === "flutter") rally.hide()
    tool = next
    if (isRally(tool)) events.cue(tool === "five" ? rally.side : 0)
    if (tool && fpp.locked) setPhase(inReach(tool) ? "ready" : "carry")
    else if (tool === "floor" || tool === "sleep") return guideTool(tool)
    else if (tool && !inReach(tool)) {
      player.visit(tools[tool].room, quiet())
      setPhase("approach")
    } else setPhase("ready")
    request()
  }
  function answer(side?: number, e?: PointerEvent, centered = false) {
    if (!running() || !isRally(tool) || phase !== "ready" || player.touring || !inReach(tool)) return
    if (centered || e) {
      const selected = pick(e)
      if (selected !== "cat") {
        if (tool === "flutter" && !rally.hit(ray)) return
        if (tool === "five") {
          rally.aim(point, true)
          if (ray.distanceSqToPoint(point) > 0.14 ** 2) return
        }
      }
      side = rally.choose(camera, e ? e.offsetX * 2 / width - 1 : 0)
    }
    if (tool === "five" && side !== rally.side) return events.miss("Bên kia cơ! Thử lại nhé.")
    if (tool === "flutter" && !rally.low) return events.miss("Chờ bướm sà xuống gần chân bé nhé.")
    rally.aim(point, tool === "five")
    if (!rig.aim(camera, point)) return
    setPhase("using")
    request()
  }
  function perform() {
    if (!tool || !running() || lookId !== -1 || walkingMouse !== -1) return
    if (phase === "carry") return equip(tool)
    if (isRally(tool)) return answer()
    if (phase !== "ready" || !aim(tool)) return
    release()
    keys.clear()
    setPhase("using")
    request()
  }
  function visit(room: number) {
    if (tool) return
    resetInput()
    player.visit(room, quiet())
    request()
  }
  function petWhenNear(zone: PetZone) {
    if (player.nearby && !player.touring) return events.tap("cat", zone)
    visit(1)
    approachPet = zone
  }
  function stroke(zone: PetZone = "cheek") {
    petZone = zone
    petUntil = performance.now() + 1150
    request()
    clearTimeout(endPet)
    endPet = window.setTimeout(request, 1200)
  }
  let endPet = 0
  // Project onto the contacted surface. The tool follows the actual point
  // on a bowl or the coat, and the scoop takes the closest remaining pile.
  function aim(action: Tool, e?: PointerEvent, centered = false) {
    const precise = !!e || centered
    const surface = precise ? pick(e) : undefined
    if (action === "play") {
      const swipe = e ? (e.clientX - startX) / width : 0
      const side = e ? clamp(e.offsetX / width * 2 - 1 + swipe, -1, 1) : count % 2 ? -0.65 : 0.65
      lift = e ? clamp(0.14 + (startY - e.clientY) / height, 0.08, 0.4) : 0.23
      point.set(side * 0.36, 0.2, -0.08)
    } else if (action === "floor") {
      if (precise && surface !== "floor") return false
      pile = precise ? printIndex : mess.marks.findIndex(m => m.visible)
      if (!precise) point.copy(floorPoint())
    } else if (action === "sleep") {
      if (precise && surface !== "sleep") return false
      point.set(4.7, 0.65, -1.44)
    } else if (action === "health" || action === "treat" || action === "blanket" || action === "pillow") {
      if (precise && surface !== "cat") return false
      point.set(0, action === "health" ? 0.47 : action === "treat" ? 0.75 : 0.15, -0.12)
    } else if (action === "brush") {
      if (precise && surface !== "cat") return false
      hand = precise ? clamp(point.x / 0.36, -1, 1) : 0
      point.set(hand * 0.32, precise ? clamp(point.y, 0.2, 1.04) : 0.74, -0.13)
    } else if (action === "litter") {
      if (precise && surface !== "litter") return false
      let best = Infinity
      pile = undefined
      for (let i = 0; i < piles.length; i++) {
        if (!piles[i].visible) continue
        piles[i].getWorldPosition(hit)
        const distance = precise ? ray.distanceSqToPoint(hit) : i
        if (distance >= best) continue
        best = distance
        pile = i
        point.copy(hit)
      }
      if (pile === undefined) return false
    } else {
      if (precise && surface !== action) return false
      const center = -bay + (action === "food" ? -0.39 : 0.39)
      point.set(precise ? clamp(point.x, center - 0.19, center + 0.19) : center, 0.29, -1.03)
    }
    return rig.aim(camera, point)
  }
  function cancelGesture() {
    contact = false
    pile = undefined
    progress = strokeLength = 0
    if (phase === "using") setPhase("ready")
  }
  function track(e: PointerEvent) {
    if (!tool) return
    pointHand(e)
    const touching = aim(tool, e)
    if (tool === "brush" && contact && touching)
      strokeLength += Math.hypot(e.clientX - px, e.clientY - py)
    px = e.clientX
    py = e.clientY
    if (touching) {
      contact = true
      if (!quiet() && phase === "ready" && tool !== "brush" && tool !== "play") setPhase("using")
    } else if (tool !== "brush" || strokeLength < 28) cancelGesture()
    request()
  }
  // Anchor each new mouse pass independently. Crossing a toolbar or coming
  // back from an automated walk must never contribute a large turn.
  function steer(e: PointerEvent) {
    const dx = px - e.clientX, dy = py - e.clientY
    if (hover && (dx || dy)) {
      look.add(dx * sensitivity, dy * sensitivity * 0.78)
      request()
    }
    px = e.clientX
    py = e.clientY
    hover = true
  }
  // Only a deliberate drag (touch or unlocked fallback) can move a hand
  // to screen coordinates. Looking around never writes to the hand rig.
  function pointHand(e: PointerEvent) {
    rig.drag(e.offsetX, e.offsetY, tool)
    request()
  }
  function releaseHand() {
    rig.release()
    request()
  }
  function stopMouse() {
    if (fpp.locked && running()) return
    look.clear()
    hover = false
    walkingMouse = -1
  }
  function lookStart(e: PointerEvent) {
    if (fpp.locked) {
      if (e.button === 1 && tool && running() && !busy()) {
        e.preventDefault()
        guideTool(tool)
      }
      return
    }
    if (fpp.desktop && e.pointerType === "mouse" && e.button === 0) return
    if (!running() || lookId !== -1 || walkingMouse !== -1 || phase === "approach" || phase === "using") return
    hover = false
    look.clear()
    if (e.button === 2 && e.pointerType === "mouse") {
      releaseHand()
      walkingMouse = e.pointerId
      canvas.setPointerCapture(walkingMouse)
      player.stop()
      steer(e)
      request()
      return
    }
    if (e.button !== 0) return
    lookId = e.pointerId
    strokeLength = 0
    canvas.setPointerCapture(lookId)
    startX = px = e.clientX
    startY = py = e.clientY
    dragged = false
    carrying = phase === "carry"
    if (isRally(tool)) return
    if (tool) {
      if (!carrying) {
        release()
        keys.clear()
        track(e)
      }
      return
    }
    target = pick(e)
    if (target === "cat" && player.nearby) {
      petZone = "cheek"
      hand = 0
      pointHand(e)
    } else releaseHand()
    player.stop()
  }
  function lookMove(e: PointerEvent) {
    if (fpp.locked || !running()) return
    if (walkingMouse === e.pointerId) {
      if (e.buttons & 2) steer(e)
      else stopMouse()
      return
    }
    if (lookId === -1) {
      const free = !player.touring && stickId === -1 && e.pointerType === "mouse" && !e.buttons
      if (!fpp.desktop && free && mouseLook && !tool) steer(e)
      else hover = false
      return
    }
    if (lookId !== e.pointerId) return
    if (tool && !isRally(tool) && !carrying) {
      track(e)
      return
    }
    if (!dragged && Math.hypot(e.clientX - startX, e.clientY - startY) < 5) return
    dragged = true
    if (target === "cat" && player.nearby && pose !== "sleeping") {
      hand = clamp((e.clientX - startX) / 58, -1, 1)
      if (pick(e) === "cat")
        petZone = point.y > 0.93 ? "ear" : point.y < 0.57 ? "chin" : "cheek"
      pointHand(e)
    } else {
      if (target) releaseHand()
      target = undefined
      if (mouseLook && e.pointerType === "mouse") {
        hover = true
        steer(e)
      } else {
        const k = 2.2 / Math.min(width, height)
        guidedTrain = false
        look.add((e.clientX - px) * k, (e.clientY - py) * k)
      }
    }
    px = e.clientX
    py = e.clientY
    request()
  }
  function lookEnd(e: PointerEvent) {
    if (e.pointerId === walkingMouse) return stopMouse()
    if (e.pointerId !== lookId) return
    hover = false
    // Orientation can change before ResizeObserver runs. Never score a
    // release against the previous projection in that interval.
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) return resize()
    const released = e.type === "pointerup" && running()
    if (isRally(tool)) {
      lookId = -1
      if (released && !dragged && !carrying) answer(undefined, e)
      return
    }
    if (tool && !carrying && released) track(e)
    lookId = -1
    if (tool && released && contact) setPhase("using")
    else if (tool) cancelGesture()
    releaseHand()
    if (tool) return
    const selected = target
    target = undefined
    if (!released) {
      look.clear()
      return
    }
    if (selected === "cat" && !player.nearby) visit(1)
    else if (selected) events.tap(selected, petZone, Math.sign(hand))
    else if (!dragged && ray.direction.y < -0.12) {
      ray.at(-eyeHeight / ray.direction.y, point)
      player.goTo(point.x, point.z, quiet())
    }
  }
  const knob = stick.firstElementChild as HTMLElement
  function drive(e: PointerEvent) {
    if (stickId !== e.pointerId) return
    const x = e.clientX - stickX, y = e.clientY - stickY
    const length = Math.hypot(x, y)
    const gain = clamp((length / radius - 0.12) / 0.88, 0, 1) / Math.max(1, length)
    sideways = x * gain
    forward = -y * gain
    knob.style.transform = "translate(" + sideways * radius + "px," + -forward * radius + "px)"
    request()
  }
  function grab(e: PointerEvent) {
    if (!running() || e.button !== 0 || stickId !== -1 || busy()) return
    stopMouse()
    stickId = e.pointerId
    stick.setPointerCapture(stickId)
    const box = stick.getBoundingClientRect()
    stickX = box.left + box.width / 2
    stickY = box.top + box.height / 2
    radius = box.width * 0.31
    stick.dataset.held = ""
    player.stop()
    drive(e)
  }
  function release(e?: PointerEvent) {
    if (e && e.pointerId !== stickId) return
    stickId = -1
    sideways = forward = 0
    delete stick.dataset.held
    knob.style.transform = ""
  }
  function resetInput(keepRoute = false, enteringFpp = false) {
    guidedTrain = false
    release()
    lookId = -1
    target = undefined
    keys.clear()
    look.clear()
    hover = false
    walkingMouse = -1
    driveTime = 0
    walkingLocked = false
    releaseHand()
    cancelGesture()
    approachPet = undefined
    if (!enteringFpp && (!keepRoute || !tool)) player.stop()
    last = 0
    quality.pause()
  }
  function busy() {
    return phase === "using" || (tool && lookId !== -1 && !carrying)
  }
  function key(e: KeyboardEvent) {
    if (!running() || (e.type === "keydown" && (e.metaKey || e.ctrlKey || e.altKey))) return
    if (e.type === "keydown" && !e.repeat) {
      if (!busy()) {
        if (tool === "five" && (e.code === "KeyZ" || e.code === "KeyX")) return answer(e.code === "KeyZ" ? -1 : 1)
        if (e.code === "KeyG" && tool) return guideTool(tool)
        if (e.code === "KeyL") return events.bedtime()
        if (e.code === "KeyC") return events.more()
        if (e.code === "KeyR" && tool) return events.flavor()
        if (/^Digit[0-9]$/.test(e.code)) return events.slot((Number(e.code[5]) + 9) % 10)
      }
      if (e.code === "KeyJ") {
        fpp.unlock()
        return events.story()
      }
      if (e.code === "KeyE") return useCenter()
      if (e.code === "KeyF" || (e.code === "KeyM" && fpp.desktop))
        return fpp.locked ? fpp.unlock() : fpp.lock()
      if (fpp.locked) {
        if (e.code === "Escape") return fpp.unlock()
        if (e.code === "Tab") {
          e.preventDefault()
          fpp.unlock()
          return events.menu()
        }
        if (e.code === "KeyQ") return events.cancel()
      }
    }
    if (e.code === "Escape" && e.type === "keydown" && !e.repeat)
      return tool ? events.cancel() : events.exit()
    if (busy() && e.type === "keydown") return
    if (e.code === "KeyM" && e.type === "keydown" && !e.repeat) return events.toggle()
    if (!/^(Key[WASD]|Arrow(Up|Down|Left|Right))$/.test(e.code)) return
    e.preventDefault()
    if (e.type === "keydown") keys.add(e.code)
    else keys.delete(e.code)
    request()
  }
  function sync() {
    if (!running()) fpp.unlock()
    resetInput(true)
    if (tool && quiet() && phase === "approach") guideTool(tool)
    cancelAnimationFrame(frame)
    frame = 0
    request()
  }
  const listeners = new AbortController()
  const opts = { signal: listeners.signal }
  function useCenter() {
    if (!running() || busy() || player.touring) return
    if (isRally(tool)) return answer(undefined, undefined, true)
    const selected = pick()
    if (!selected) return
    if (tool) {
      if (phase !== "ready" || selected !== toolTarget(tool) || !aim(tool, undefined, true)) return
      setPhase("using")
      request()
      return
    }
    if (selected === "cat") {
      if (!player.nearby) return visit(1)
      const zone = point.y > 0.93 ? "ear" : point.y < 0.57 ? "chin" : "cheek"
      hand = clamp(point.x / 0.36, -1, 1)
      events.tap(selected, zone, Math.sign(hand))
    } else events.tap(selected)
  }
  const fpp = firstPerson(canvas, listeners.signal, {
    live: running,
    changed(locked) {
      // Capturing the mouse during a guided walk must not strand the player mid-doorway.
      resetInput(false, locked)
      events.lock(locked)
      request()
    },
    fallback: events.fallback,
    turn(dx, dy) {
      look.add(-dx * 0.0024, -dy * 0.0024)
      request()
    },
    use: useCenter,
    walk(held) {
      walkingLocked = held
      request()
    },
  })
  function dispose() {
    active = false
    listeners.abort()
    observer.disconnect()
    clearTimeout(endPet)
    cancelAnimationFrame(frame)
    art.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
  }
  let toy: T.Group, toyShadow: T.Object3D
  try {
    rig = hands(art, sky, cat.wool === "coat" ? coat : undefined)
    cottage(art, scene, sky)
    animate = kitten(art, pet, coat, cat.house?.look, undefined, true)
    toy = yarn(art, props, cat.wool === "coat" ? coat : undefined)
    zone(1, "play", 0.85, 0.05, 0.45, 0.43, 0.45)
    toyShadow = floorShadow(art, props, 0.85, 0.05, 0.55, 0.38)
    bowls = [-1, 1].map(side => {
      const x = -bay + side * 0.39
      floorShadow(art, props, x, -1.03, 0.94, 0.82)
      const bowl = dish(art, props, side === 1, true, 1, true)
      bowl.position.set(x, 0.04, -1.03)
      bowl.scale.setScalar(0.026)
      return bowl
    })
    const tray = art.group(props, bay + 0.94, 0.04, -1.1)
    tray.scale.setScalar(0.013)
    piles = sandTray(art, tray, 3, true)
    canvas.addEventListener("pointerdown", lookStart, opts)
    canvas.addEventListener("pointermove", lookMove, opts)
    canvas.addEventListener("pointerleave", stopMouse, opts)
    canvas.addEventListener("contextmenu", e => e.preventDefault(), opts)
    stick.addEventListener("pointerdown", grab, opts)
    stick.addEventListener("pointermove", drive, opts)
    for (const event of ["pointerup","pointercancel","lostpointercapture"] as const) {
      canvas.addEventListener(event, lookEnd, opts)
      stick.addEventListener(event, release, opts)
    }
    window.addEventListener("keydown", key, opts)
    window.addEventListener("keyup", key, opts)
    window.addEventListener("blur", () => { fpp.unlock(); resetInput(true) }, opts)
    window.addEventListener("pagehide", () => { hidden = true; sync() }, opts)
    window.addEventListener("pageshow", () => { hidden = false; sync() }, opts)
    document.addEventListener("visibilitychange", sync, opts)
    reduce.addEventListener("change", sync, opts)
    canvas.addEventListener("webglcontextlost", events.exit, opts)
    observer.observe(canvas)
    resize()
    return {
      dispose, visit, stroke, equip, perform, answer, petWhenNear, lock: fpp.lock,
      guide(item: RailItem | "cat") {
        resetInput()
        guidedTrain = item === "train"
        const aim = item === "cat" ? undefined : railSpots[item]
        player.visit(aim?.room ?? 1, quiet(), aim)
        request()
      },
      ride() {
        train.ride()
        // On touch, ease back to the kitten only from the guided close-up.
        if (guidedTrain && !quiet() && !fpp.desktop && !fpp.locked && player.nearby) player.visit(1, false)
        guidedTrain = false
        request()
      },
      position() {
        const { x, z, yaw, pitch } = player
        return { x, z, yaw, pitch }
      },
      update(g: Game, live: boolean, freeLook: boolean, returns: number) {
        const c = g.cat!
        sight.x = NaN
        if (mouseLook !== freeLook) stopMouse()
        mouseLook = freeLook
        flutterHits = c.pawPlay?.flutter ?? 0
        count = returns
        signs = careSigns(g)
        mess.sync(c, g.day)
        cleaner = floorTool(c)
        pet.position.y = c.nap || (c.rest && c.rest !== "ready") ? 0.084 : 0.048
        rail = c.railway
        train.sync(rail)
        pose = catPose(g)
        meal = serving(c)
        previewDirty = true
        piles.forEach((p, i) => { p.visible = !c.tasks.includes("litter") && !c.scooped?.includes(i) })
        if (active !== live || motion !== g.motion) {
          active = live
          motion = g.motion
          sync()
        } else request()
      },
    }
  } catch (error) {
    dispose()
    throw error
  }
}
