import * as T from "three"
import { roomLight, studio, type Art } from "./art"
import type { Sky } from "../room"
import type { Coat } from "../coats"
import { careProp } from "./careProps"
import { prop } from "./props"
import { yarn } from "./yarn"
import { isRally, type Tool } from "./directCare"
import { clamp } from "./walk"

const wool = "#ffeed5", pad = "#ef847a"
const smooth = (v: number) => v * v * (3 - 2 * v)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

// Sections run from wrist to fingertips. Smooth the transitions between
// sections once, then articulate each hand with group transforms.
function form(a: Art, parent: T.Object3D, name: string, color: string, rows: number[][]) {
  const geometry = a.shape(name, () => {
    const n = 20
    const vertices = [], indices = []
    for (const [i, [y, rx, rz, z = 0, x = 0]] of rows.entries()) {
      for (let j = 0; j < n; j++) {
        const angle = j * Math.PI * 2 / n
        vertices.push(x + rx * Math.cos(angle), y, z + rz * Math.sin(angle))
        const k = i * n + j, next = i * n + (j + 1) % n
        if (i) indices.push(k - n, k, next, k - n, next, next - n)
      }
    }
    const shape = new T.BufferGeometry()
    shape.setAttribute("position", new T.Float32BufferAttribute(vertices, 3))
    shape.setIndex(indices)
    shape.computeVertexNormals()
    return shape
  })
  return a.solid(parent, geometry, color, 0, 0, 0, 1, 1, 1)
}

function hand(a: Art, scene: T.Scene, side: number) {
  const wrist = a.group(scene)
  const palm = a.group(wrist)
  palm.scale.x = side
  // A padded mitten with one continuous back. The tips and thumb fold
  // around the handle independently, leaving the embroidered paw visible.
  form(a, palm, "mitten", wool, [
    [-13, 12, 10], [-5, 15, 12], [4, 19, 14], [15, 20, 14],
    [22, 18, 12, -1], [27, 13, 8, -2], [29, 0, 0, -3],
  ])
  const tips = a.group(palm, 0, 19, -2)
  for (let i = -1; i <= 1; i++) {
    const toe = a.oval(tips, wool, i * 11.6, 5 - i * i * 2, -1, 8, 13, 10.6, 20)
    toe.rotation.z = -i * 0.09
    const stitch = a.oval(palm, pad, i * 8, 17 - i * i * 2, 12.75 - i * i * 0.8, 2.9, 3.7, 1.4)
    stitch.rotation.z = -i * 0.4
  }
  a.oval(palm, pad, 0, 7, 13.7, 7.1, 5, 1.7)
  a.oval(palm, pad, 0, 9, 13.8, 4.5, 3.6, 1.5)
  const thumb = a.group(palm, -13, 1, -1)
  a.oval(thumb, wool, -1, 7, 0, 8.2, 15, 8.2, 20)
  const arm = a.group(scene)
  // The sleeve ends off screen. Only its length changes, never the cuff.
  const sleeve = form(a, arm, "sleeve" + side, "#407f85", [
    [-1, 40, 36, 0, 7 * side], [-0.78, 38, 36, 0, 24 * side],
    [-0.62, 36, 34, 0, 29 * side], [-0.5, 34, 33, 0, 26 * side],
    [-0.3, 31, 30, 0, 14 * side], [-0.1, 26, 25, 0, 3 * side],
    [-0.05, 27, 26, 0, 1 * side], [0, 17, 16],
  ])
  sleeve.position.y = -23
  form(a, arm, "cuff", "#77bfb1", [
    [-27, 18, 16], [-25, 22, 19], [-21, 23, 20], [-10, 22, 19],
    [-7, 20, 18], [-6, 14, 13], [-7, 10, 9],
  ])
  form(a, arm, "knit", wool, [
    [-19, 22, 19], [-18, 23.4, 20.4], [-15, 23.3, 20.3], [-14, 22, 19],
  ])
  return (x: number, y: number, angle: number, grip: number, width: number, height: number) => {
    const extension = clamp((y + height * 0.5 - 60) / 170, 0, 1)
    const dx = x - side * Math.min(width * 0.62, Math.abs(x) + 80 + extension * 145)
    const dy = y + height * 0.5 + 118
    const axis = -Math.atan2(dx, dy)
    arm.position.set(x, y, 38)
    arm.rotation.z = axis
    sleeve.scale.y = Math.hypot(dx, dy)
    wrist.position.set(x, y, 40)
    wrist.rotation.z = mix(axis, angle, 0.66)
    palm.rotation.y = side * (0.15 + grip * 0.22)
    palm.rotation.x = -0.09 - grip * 0.36
    tips.rotation.x = -0.16 - grip * 1.33
    thumb.rotation.z = 0.99 - grip * 0.58
    thumb.rotation.x = grip * 0.85
    thumb.position.z = grip * 13
  }
}

// A first-person foreground pass shares the renderer and depth buffer. The
// interaction point is projected from the live room, even after rotation.
export function hands(a: Art, sky: Sky, coat: Coat | undefined) {
  const scene = studio()
  roomLight(scene, sky)
  scene.add(new T.HemisphereLight(0xfff2d9, 0xffddcf, 0.69))
  const lens = new T.OrthographicCamera(-1, 1, 1, -1, 1, 600)
  lens.position.z = 300
  const left = hand(a, scene, -1), right = hand(a, scene, 1)
  const target = new T.Vector3(), spout = new T.Vector3()
  const models = new Map<string, T.Group>()
  const drops: T.Mesh[] = []
  let pouring = false
  let width = 0, height = 0, scale = 1
  let x = 0, y = 0, goalX = 0, goalY = 0
  let active: T.Group | undefined
  let pointing = false, dragX = 0, dragY = 0
  function model(name: string) {
    let item = models.get(name)
    if (!item) {
      item = a.group(scene)
      if (name === "play") yarn(a, item, coat).scale.setScalar(24)
      else if (!careProp(a, item, name)) {
        prop(a, item, name)
        const mesh = item.children[0]
        mesh.position.set(0, 0, 0)
        mesh.rotation.z = 0
        if (name === "food") {
          a.box(mesh, "#ffc069", 0, -31, 0, 66, 6, 22)
          a.box(mesh, "#8a3735", 0, 40, 0, 52, 1.5, 15)
        } else if (name === "litter" || name === "litter-full" || name === "brush") {
          mesh.scale.x = -1
          mesh.position.x = 19
          if (name === "brush") mesh.rotation.x = 0.48
        }
      }
      models.set(name, item)
    }
    if (active && active !== item) active.visible = false
    active = item
    return item
  }
  function resize(w: number, h: number) {
    scale = Math.min(w / 350, h / 420)
    width = w / scale
    height = h / scale
    lens.left = -width / 2
    lens.right = width / 2
    lens.top = height / 2
    lens.bottom = -height / 2
    lens.updateProjectionMatrix()
    x = width * 0.29
    y = -height * 0.24
  }
  function aim(camera: T.Camera, point: T.Vector3) {
    target.copy(point).project(camera)
    if (target.z > 1 || target.z < -1 || Math.abs(target.x) > 1.15 || Math.abs(target.y) > 1.15) return false
    goalX = target.x * width / 2
    goalY = target.y * height / 2
    return true
  }
  function drag(px: number, py: number, tool?: Tool) {
    // A fast flick can start and end before draw(). Launch from the release point.
    dragX = px / scale - width / 2
    dragY = height / 2 - py / scale + (tool === "water" || tool === "food" ? 52 : 0)
    pointing = true
  }
  // Transfer the held ball to the room at its current apparent size.
  function launch(camera: T.PerspectiveCamera, origin: T.Vector3) {
    const depth = 0.68
    const halfHeight = depth * Math.tan(camera.fov * Math.PI / 360)
    const units = 2 * halfHeight / height
    origin.set((pointing ? dragX : x) * units, (pointing ? dragY : y) * units, -depth).applyQuaternion(camera.quaternion).add(camera.position)
    return 24 * units
  }
  function release() {
    pointing = false
  }
  function draw(renderer: T.WebGLRenderer, tool: Tool | undefined, progress: number, contact: boolean,
    dt: number, sway: number, rubbing: boolean, strokeTime: number, cleaner: string) {
    const t = progress
    const pour = tool === "water" || tool === "food"
    const toss = tool === "play"
    const brush = tool === "brush"
    const reach = smooth(clamp(Math.min(t * 4, (1 - t) * 4), 0, 1))
    const holding = tool && !isRally(tool)
    const portrait = height > width
    // Keep resting paws clear of the care buttons and the phone joystick.
    const idleX = width * (portrait ? 0.26 : 0.282)
    const clearance = portrait ? Math.min(height * 0.34, 236 / scale) : clamp(104 / scale, 59, 109)
    const idleY = -height * 0.5 + (portrait && holding ? 136 : clearance)
    const homeX = holding ? Math.min(width * 0.225, 176) : idleX
    const homeY = holding ? -height * 0.205 : idleY
    const tracking = pointing && !t
    if (!t || t >= 0.35) {
      const blend = dt ? 1 - Math.exp(-dt * (tracking ? 38 : 15)) : 1
      x += ((tracking ? dragX : homeX) - x) * blend
      y += ((tracking ? dragY : homeY) - y) * blend
    }
    let rx = x, ry = y, angle = 0.54 + sway * 0.012, grip = 0.08
    if (active) active.visible = false
    if (pouring) {
      for (const drop of drops) drop.visible = false
      pouring = false
    }
    let lx = -idleX, ly = idleY - sway
    if (isRally(tool)) {
      const extend = tool === "five" ? reach : reach * 0.64
      if (goalX < 0) {
        lx = mix(lx, goalX - 12, extend)
        ly = mix(ly, goalY - 36, extend)
      } else {
        rx = mix(rx, goalX + 12, extend)
        ry = mix(ry, goalY - 36, extend)
      }
    } else if (tool) {
      const kind = tool === "floor" ? cleaner : tool
      const loaded = kind === "litter" && t > 0.48 && t < 0.94
      const item = model(loaded ? "litter-full" : kind)
      item.visible = !toss || !t
      const tilt = contact && !t ? 0.27 : smooth(clamp(Math.min((t - 0.17) * 5, (0.89 - t) * 6), 0, 1))
      const lift = kind === "litter" ? smooth(clamp((t - 0.46) * 6, 0, 1)) * reach : 0
      const wiping = kind === "towel"
      const place = tool === "pillow" || tool === "blanket"
      const turn = place || wiping ? -0.1 * (1 - reach) : tool === "sleep" ? 0 : pour ? 0.12 + tilt * 1.97 : toss ? -t * Math.PI * 2 : -0.68 + lift * 0.59
      const size = toss ? 1 : 1 - reach * (place ? 0.04 : 0.22)
      const flight = Math.sin(Math.PI * t)
      const bob = brush ? Math.sin(t * 4 * Math.PI) * 14 : lift * 42
      const tx = mix(x, goalX + (pour ? 28 : wiping ? Math.sin(t * Math.PI * 5) * 27 : 0), toss ? flight : reach)
      const ty = mix(y, goalY + (pour ? 94 : bob), toss ? flight : reach)
      item.position.set(tx, ty, 50)
      item.scale.setScalar(size)
      item.rotation.z = turn
      const handle = (place ? 42 : wiping || kind === "bag" || kind === "sleep" ? 16 : 64) * size
      rx = toss ? x + (tx - x) * 0.19 : tx + handle * Math.cos(turn)
      ry = toss ? y + flight * 30 - 21 : ty + handle * Math.sin(turn)
      if (place) {
        lx = tx - handle
        ly = ty - 20
        ry -= 20
      } else if (wiping || kind === "bag" || kind === "sleep") ry -= 23
      if (pour) {
        // The right hand braces the base as the left supports the upper
        // edge or handle. Keep both wrists clear of the stream.
        rx = tx + (44 - tilt * 6) * size
        ry = ty - (20 + tilt * 4) * size
        lx = mix(lx, tx - 52, reach)
        ly = mix(ly, ty - 5 + (tool === "water" ? 25 : 0) * tilt, reach)
        if (t > 0.34 && t < 0.79) {
          pouring = true
          spout.set(0, tool === "food" ? 40 : 44, 0).applyQuaternion(item.quaternion)
          for (let i = 0; i < 13; i++) {
            const u = (t - 0.34) * 3.5 - i * 0.07
            if (u < 0 || u > 1) continue
            const drop = drops[i] ??= a.oval(scene, wool, 0, 0, 0, 3, 3, 3, 10)
            drop.visible = true
            drop.material = a.pigment(tool === "water" ? "#6fd9ff" : i % 2 ? "#904227" : "#d0843e")
            drop.scale.set(3.3, tool === "water" ? 13 : 3.1, 3.3)
            drop.position.set(mix(tx + spout.x * size, goalX, u) + (tool === "food" ? Math.sin(i * 7) * 7 : 0),
              mix(ty + spout.y * size, goalY, u * u), 48)
          }
        }
      }
      angle = toss ? 0.18 : pour ? 0.29 + tilt * 0.25 : 1.1
      grip = toss ? 0.95 - flight * 0.85 : 1
    } else if (rubbing || tracking) {
      rx = x + 10
      ry = y - 26
      angle = 0.3
      grip = 0
    } else if (strokeTime > 0 && strokeTime < 1) {
      const extend = smooth(Math.min(1, Math.min(strokeTime, 1 - strokeTime) * 3.5))
      rx = mix(x, goalX + 12 + Math.sin(strokeTime * Math.PI * 4) * 22, extend)
      ry = mix(y, goalY - 27 + Math.sin(strokeTime * Math.PI * 2) * 8, extend)
      angle = mix(angle, 0.35, extend)
    }
    const support = tool === "blanket" || tool === "pillow" ? 1 : pour ? reach : 0
    left(lx, ly - (1 - support) * 5, -0.48 - support * 0.95, 0.16 + support * 0.78, width, height)
    right(rx, ry + (tracking ? 0 : sway), angle, grip, width, height)
    renderer.clearDepth()
    renderer.render(scene, lens)
  }
  return { resize, aim, drag, draw, release, launch }
}
