import { leg } from "./legs.ts"
import { sideRest, earFlick, grooming } from "./restMotion.ts"
import { DampedMotion } from "./damped.ts"
import { SphereGeometry, TubeGeometry, CatmullRomCurve3, Vector3, type Object3D } from "three"
import type { Trip } from "../room"
import type { Stride } from "./stride"
import type { Turn } from "./turn"
import type { Lesson } from "./lesson"
import type { Curiosity } from "./curiosity"
import type { Coat } from "../coats"
import type { Look } from "../houseState"
import type { Frame } from "../pixels"
import type { Face } from "../careFace"
import { palettes, type Pose } from "../pixels.ts"
import type { Art } from "./art"

const milk = "#fff2d6",
  coffee = "#402029",
  pink = "#ff8984"
const sides = [-1, 1]

function accessory(a: Art, parent: Object3D, look: Look) {
  const bloom = a.group(parent, 24, 19, 16)
  if (look === "bow") {
    for (const s of sides) a.oval(bloom, "#e34355", s * 4, 0, 0, 5, 4, 2).rotation.z = s * 0.32
  } else {
    for (let i = 0; i < 5; i++) {
      const t = (i * Math.PI * 2) / 5
      a.oval(
        bloom,
        look === "leaf" ? "#65a95b" : look === "star" ? "#ffd247" : "#fff3cc",
        Math.sin(t) * 4,
        Math.cos(t) * 4,
        0,
        2.2,
        4,
        2,
      ).rotation.z = -t
    }
  }
  a.oval(bloom, "#ffaf3e", 0, 0, 2, 3, 3, 2)
}

export function kitten(a: Art, scene: Object3D, coat: Coat, look?: Look, feet?: Object3D[], floor = false) {
  const [base, , shade, stripe, , iris] = palettes[coat]
  const calico = coat === "calico",
    points = coat === "siamese",
    dark = coat === "black" || coat === "tuxedo"
  const fur = calico ? milk : base
  const root = a.group(scene)
  const shadow = a.shadow(root, 2, 2, -38, 88, 18)
  const contact = a.shadow(root, 0, 1, -37, 59, 7)
  if (floor) {
    shadow.rotation.x = contact.rotation.x = -Math.PI / 2
    shadow.position.z = contact.position.z = 0
    shadow.scale.y = 64
    contact.scale.y = 38
  }
  const body = a.group(root, 0, 1, 0)
  const tail = a.group(body, 15, 9, -9)
  const arc = [
    [0, 0, 0],
    [14, 1, 0],
    [23, 7, 0],
    [28, 17, 2],
    [26, 27, 5],
    [22, 33, 7],
  ]
  const curve = new CatmullRomCurve3(arc.map(([x, y, z]) => new Vector3(x, y, z)))
  a.painted(tail, new TubeGeometry(curve, 30, 5.6, 14), (ctx) => {
    ctx.fillStyle = calico ? stripe : points ? shade : fur
    ctx.fillRect(0, 0, 512, 512)
    ctx.fillStyle = stripe
    for (const x of [201, 286, 371]) ctx.fillRect(x, 0, 37, 512)
    ctx.fillStyle = points || coat === "black" ? shade : milk
    ctx.fillRect(444, 0, 68, 512)
  })
  a.oval(tail, points || coat === "black" ? shade : milk, 23, 32, 7, 5.9, 7.4, 6).rotation.z = 0.57
  const torso = a.oval(body, fur, 0, 23, 0, 22, 24, 18, 32)
  const bib = a.oval(body, coat === "black" ? shade : milk, 0, 20, 8, 14, 19, 12, 24)
  const neck = a.oval(body, fur, 0, 38, 0, 15, 15, 14, 24)
  const collar = a.group(body)
  const chest = a.group(collar, 0, -36, 0)
  const hips = sides.map((s) => leg(a, body, s, false, calico && s === 1 ? stripe : fur, milk, feet))
  const paws = sides.map((s) =>
    leg(a, body, s, true, calico ? (s === 1 ? stripe : "#fa9443") : fur, milk, feet),
  )
  // Rounded fabric edges. Curve the front down towards the bell.
  const band = a.shape("collar", () => new SphereGeometry(1, 40, 16))
  const pointsOnBand = band.attributes.position
  for (let i = 0; i < pointsOnBand.count; i++) {
    const x = pointsOnBand.getX(i),
      y = pointsOnBand.getY(i),
      z = pointsOnBand.getZ(i)
    const radius = Math.hypot(x, z)
    const k = radius < 0.001 ? 0 : (18.8 + radius - y * 0.55) / radius
    pointsOnBand.setXYZ(i, x * k, y * 2.6 - z * k * 0.105, z * k)
  }
  band.computeVertexNormals()
  a.solid(chest, band, "#386cc3", 0, 36, 0, 1, 1, 1)
  const bell = a.group(collar, 0, -2, 20)
  a.pot(bell, "#ebb133", 0, -1, 0, 1.8, 1.8, 4)
  a.oval(bell, "#d67e1f", 0, -5.4, 0, 4.35, 4.1, 3.4)
  a.oval(bell, "#ffbf27", 0, -4.6, 0, 4.3, 4, 3.5)
  a.oval(bell, "#fff2a0", -1.6, -2.7, 2.9, 1, 0.62, 0.35)
  a.oval(bell, "#93482d", 0, -5.5, 3.4, 1, 1, 0.4)
  const head = a.group(body, 0, 70, 1)
  // Taper the upper half of a curved shell, retaining a soft ear tip.
  const shell = a.shape("ear", () => new SphereGeometry(1, 24, 20))
  const vertices = shell.attributes.position
  for (let i = 0; i < vertices.count; i++) {
    const y = vertices.getY(i)
    const taper = 1 - y * 0.66
    vertices.setXYZ(i, vertices.getX(i) * taper, y, vertices.getZ(i) * taper)
  }
  shell.computeVertexNormals()
  const ears = sides.map((s) => {
    const ear = a.group(head, s * 23, 14, -3)
    const tone = calico ? (s < 0 ? stripe : "#fa9743") : points ? shade : fur
    a.solid(ear, shell, tone, 0, 7, 0, 13.5, 17.8, 9)
    const inner = a.solid(ear, shell, pink, 0, 7.5, 5.8, 9.2, 12, 4)
    inner.rotation.x = -0.23
    return ear
  })
  // Project pigment onto the curved face. The tabby stripes, muzzle and blush
  // stay flush with the head through every turn.
  // Wrap the side markings around the cheeks. Put the UV seam behind
  // the ears so the muzzle is never mirrored onto the back of the skull.
  const skull = new SphereGeometry(1, 48, 26, -Math.PI / 2)
  const { position, uv } = skull.attributes
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i),
      z = position.getZ(i)
    const side = uv.getX(i) < 0.5 ? -1 : 1
    const across = z < 0 ? side * (2 * Math.hypot(x, z) - Math.abs(x)) : x
    uv.setXY(i, 0.5 + across / 4, 0.5 + position.getY(i) / 2)
  }
  a.painted(head, skull, (ctx) => {
    ctx.fillStyle = fur
    ctx.fillRect(0, 0, 512, 512)
    ctx.translate(256, 256)
    ctx.scale(128 / 37, 256 / 30)
    function patch(c: string, x: number, y: number, w: number, h: number, t = 0) {
      ctx.fillStyle = c
      ctx.beginPath()
      ctx.ellipse(x, y, w, h, t, 0, 2 * Math.PI)
      ctx.fill()
    }
    if (calico) for (const s of sides) patch(s < 0 ? stripe : "#f9963f", s * 21, -15, 18, 23, s * 0.4)
    else if (points) {
      patch(stripe, 0, 6, 26, 15)
      patch(stripe, 0, 0, 13, 13)
    } else if (coat === "persian") {
      for (const x of [-8, 0, 8]) patch(milk, x, -26, 6, 5)
    } else if (dark) {
      const tux = coat === "tuxedo"
      const mark = tux
        ? [0, -16, 5, -1, 17, 9, -17, 9, -5, -1]
        : [0, -23, 2, -19, 6, -17, 2, -15, 0, -11, -2, -15, -6, -17, -2, -19]
      ctx.fillStyle = tux ? milk : "#ffdb76"
      ctx.beginPath()
      for (let i = 0; i < mark.length; i += 2) ctx.lineTo(mark[i], mark[i + 1])
      ctx.closePath()
      ctx.fill()
    } else if (["ginger", "grey", "blue"].includes(coat)) {
      for (const j of [-1, 0, 1]) patch(stripe, j * 8, -26, 2.35, j ? 11 : 14, j * 0.07)
      for (const j of sides) for (const y of [2, 8]) patch(stripe, j * 34, y, 8, 1.75, -j * 0.2)
      for (const j of sides) {
        patch(stripe, j * 67, -9, 11, 2.4, j * 0.2)
        patch(stripe, j * 71, -1, 10, 2.2, j * 0.14)
      }
    }
    patch(milk, 0, 19, 23, 16.3)
    for (const j of sides) {
      const x = j * 23
      const blush = ctx.createRadialGradient(x, 7, 0, x, 7, 7)
      blush.addColorStop(0, "#ff8269d6")
      blush.addColorStop(1, "#ff826900")
      ctx.fillStyle = blush
      ctx.fillRect(x - 7, 0, 14, 14)
      for (const k of [-1, 1]) patch("#ff9c84", x + k * 1.2, 7, 0.59, 1.44, 0.36)
    }
  }).scale.set(37, 30, 28)
  const skin = (x: number, y: number) => 28 * Math.sqrt(Math.max(0, 1 - (x / 37) ** 2 - (y / 30) ** 2))
  const eyes = sides.map((s) => {
    const x = 15 * s
    const socket = a.group(head, x, 2, skin(x, 2) + 0.25)
    socket.rotation.y = s * 0.22
    const eye = a.group(socket)
    if (dark || calico || points || coat === "persian")
      a.oval(eye, iris, 0, 0, -0.12, 8.1, 9.2, 2.65, 28)
    a.oval(eye, "#4b241b", 0, -0.5, -0.12, 7.35, 8.45, 3.99, 28)
    a.oval(eye, "#30181a", 0, 0.45, 0, 7.18, 7.95, 4, 28)
    a.oval(eye, "#874226", 0, -5.9, 2.52, 3.6, 1.05, 0.65)
    a.oval(eye, "#ffffff", -2.45, 3.75, 3.32, 2.05, 2.12, 1.1)
    a.oval(eye, "#ffffff", 2.45, 1.75, 4.18, 0.88, 0.88, 0.55)
    for (const y of [-10, -14])
      a.tube(
        head,
        milk,
        [
          [s * 19, y, 21],
          [s * 28, y - 1, 20],
          [s * 39, y + (y === -10 ? 0 : -3), 18],
        ],
        0.35,
      )
    const smile = a.tube(
      head,
      coffee,
      [
        [0, -9, 27.5],
        [s * 1, -11, 27],
        [s * 3.6, -12, 26],
        [s * 6, -10.6, 26.5],
      ],
      0.62,
    )
    const lid = a.tube(
      head,
      dark || points ? milk : coffee,
      [-6, -3, 0, 3, 6].map((dx) => {
        const y = 4 - dx * dx * 0.065
        return [x + dx, y, skin(x + dx, y) + 0.45]
      }),
      0.94,
    )
    const brow = a.group(head, x, 13, skin(x, 13) + 0.6)
    brow.rotation.set(-0.5, s * 0.35, 0, "YXZ")
    const color = dark || points || (calico && s < 0) ? milk : coffee
    a.oval(brow, color, 0, 0, 0, 5.2, 0.93, 0.78, 12)
    return { eye, lid, smile, brow }
  })
  const nose = a.oval(head, pink, 0, -7.5, 27.6, 3.2, 1.9, 1.7)
  a.tube(
    head,
    coffee,
    [
      [0, -7, 27.6],
      [0, -9.4, 27.5],
    ],
    0.6,
  )
  const tongue = a.oval(head, "#f06a7d", 0, -12, 26, 2, 2.8, 1.1)
  const pout = a.tube(
    head,
    coffee,
    [
      [-5, -12.4, 25.8],
      [-2.6, -10.4, 26.8],
      [0, -10.9, 27],
      [2.6, -10.4, 26.8],
      [5, -12.4, 25.8],
    ],
    0.74,
  )
  const open = a.oval(head, coffee, 0, -11.6, 26.6, 3.4, 2.8, 1.1)
  const bead = a.group(head)
  bead.rotation.z = 0.18
  a.oval(bead, "#69c6ec", 0, 0, 0, 2.3, 3.55, 1.7, 12)
  a.oval(bead, "#ecfcff", -0.65, 1, 1.52, 0.7, 1, 0.32, 12)
  let squeeze = 0,
    worry = 0,
    begging = 0
  if (look) accessory(a, head, look)
  const smudge = a.group(head, -23, -12, skin(23, 12) + 0.45)
  smudge.rotation.set(0.44, -0.58, -0.32, "YXZ")
  const mud = dark || points || calico ? "#bf8955" : "#915333"
  a.oval(smudge, mud, 0, 0, 0, 4.5, 2.25, 0.86, 12)
  a.oval(smudge, mud, 4.8, 2, -0.4, 1.5, 1.3, 0.7, 12)
  // A smaller mark on the opposite cheek stays in view on the return walk.
  const fleck = a.oval(head, mud, 26, -9, skin(26, 9) + 0.35, 2.8, 1.65, 0.8, 12)
  fleck.rotation.set(0.35, 0.66, 0.25, "YXZ")
  const stain = a.oval(chest, "#a87755", 5, 19, 20, 3, 2, 0.8)
  const lifts = [0, 0]
  const settling = new DampedMotion()
  let bite = 0,
    yaw = 0,
    tilt = 0,
    lean = 0,
    sleepy = 0,
    nod = 0,
    droop = 0,
    rub = 0,
    cheek = 0,
    ear = 0,
    chin = 0,
    knead = 0,
    listen = 0,
    slowBlink = 0,
    wash = 0,
    yawn = 0,
    stretch = 0
  return (
    pose: Pose,
    time: number,
    dt: number,
    gaze: number,
    down: number,
    tired: boolean,
    dusty: boolean,
    stride: Stride,
    activity?: Trip,
    caress = 0,
    touchX = 0,
    called = false,
    expression?: Frame,
    spin?: Turn,
    lesson?: Lesson,
    curiosity?: Curiosity,
    touchZone?: string,
    face: Face | undefined = expression?.face,
    batLift = 0.92,
  ) => {
    collar.visible = pose !== "wet"
    const snooze = pose === "sleeping"
    const { phase, weight } = spin ?? stride
    // Finish lowering the hips before curling around the forepaws.
    const rest =
      lesson?.lie ?? (snooze || (pose === "lying" && activity !== "stretch") ? 1 - weight : 0)
    const turn = spin ? 0 : stride.turn
    const bat = pose === "bat" || pose === "batLeft"
    const air = expression?.play?.air ?? 0
    // The play board already positions a shadow on the floor below each leap.
    shadow.visible = contact.visible = !expression?.play
    const crouch = expression?.play?.crouch ?? curiosity?.crouch ?? 0
    const sad = tired || pose === "shy"
    const weakness = pose === "sick" ? 1 : (curiosity?.weakness ?? 0)
    const idle = Math.sin(time * 2.45)
    const beat = Math.sin(phase)
    const stand = weight
    const bounce = weight * (1 - Math.cos(2 * phase)) * (1 - weakness * 0.65)
    const alpha = dt === 0 ? 1 : 1 - Math.exp(-dt * 10)
    const tense = face === "urge" || face === "blocked"
    const pinch = face === "blocked" || face === "full" || face === "dust"
    const hungry = face === "hungry"
    squeeze += (Number(pinch) - squeeze) * alpha
    worry += (Number(tense || face === "accident") - worry) * alpha
    begging += (Number(hungry) - begging) * alpha
    if (tense && activity !== "tray") gaze += 0.46 * Math.sin(time * 3.6)
    if (face === "accident") down = 1
    rub += (caress - rub) * alpha
    cheek += (touchX * caress - cheek) * alpha
    ear += ((touchZone === "ear" ? (touchX < 0 ? -1 : 1) : 0) - ear) * alpha
    chin += (Number(touchZone === "chin") - chin) * alpha
    knead += (Number(pose === "knead") - knead) * alpha
    // Shift weight onto the planted paw as the other one lifts.
    const pressure = knead * Math.sin(time * 8)
    listen += ((called ? 1 : 0) - listen) * alpha
    const wet = pose === "wet"
    const reaching = wet && expression?.gesture === "reachOut"
    const blinking = wet && expression?.gesture === "slowBlink"
    slowBlink = wet ? slowBlink + (Number(blinking) - slowBlink) * alpha : 0
    const alert = wet && (called || reaching)
    droop += ((weakness || Number(sad && !alert)) - droop) * alpha
    wash += ((activity === "wash" ? 1 : 0) - wash) * alpha
    yawn += ((activity === "yawn" ? 1 : 0) - yawn) * alpha
    stretch += ((activity === "stretch" ? 1 : 0) - stretch) * alpha
    const lap = wash * grooming(time)
    const lick = wash * 0.56 + lap * 0.44
    yaw += (gaze * 0.24 + cheek * 0.22 - yaw - lick * 0.23) * alpha
    tilt +=
      ((snooze ? 0.12 : pose === "hungry" || pose === "thirsty" ? 0.2 : down * 0.2) - tilt) * alpha
    // Eyes open before the shoulders rise. Unfold the paws last.
    sleepy += ((lesson?.shut ?? Number(snooze)) - sleepy) * (dt ? 1 - Math.exp(-dt * 17) : 1)
    lean += (Math.max(rest * 0.26 + sleepy * 0.1, droop * 0.14) - lean) * alpha
    // Ease the weight down onto the forepaws. Preserve velocity if called
    // mid-nap, but settle a still portrait immediately.
    const curl = settling.follow(rest, rest > settling.value ? 9 : 13, dt)
    const tuck = curl * curl * (3 - 2 * curl)
    const sideSleep = tuck * sleepy * sideRest(time)
    const quiet = 1 - tuck * 0.9
    const inhale = Math.sin(time * 1.85)
    nod += ((snooze ? 0.105 : sad ? -0.1 : 0.09 - yaw * 0.2) - nod) * alpha
    head.rotation.set(
      tilt +
        lick * 0.28 -
        yawn * 0.26 +
        stretch * 0.16 +
        0.025 * idle * quiet +
        0.125 * weight -
        bounce * 0.014,
      yaw + 0.03 * idle * quiet - turn * 0.59 + (spin?.lead ?? 0) + tuck * 0.12,
      (nod + (lesson?.tilt ?? 0) + 0.055 * Math.sin(time * 1.6) * quiet) * (1 - stand * 0.8) +
        cheek * 0.21 -
        ear * 0.12 +
        pressure * 0.044 +
        sideSleep * 0.25 -
        listen * 0.23 -
        beat * weight * 0.017,
    )
    // Lift the rump and extend the spine before reaching with the forelegs.
    // The collar and head share a moving neck anchor, not the belly scale.
    const bob = bounce * 0.48
    const roll = Math.sin(phase - 0.45) * stand
    const breath =
      idle * 0.54 * (1 - tuck) + inhale * 0.72 * tuck + weakness * Math.sin(time * 3.7) * 0.48
    const tasting = expression?.gesture === "eat" || expression?.gesture === "sip"
    const lips = expression?.lickLips ?? 0
    bite += ((tasting ? (expression.mouth ? 1 : 0.45) * (1 - lips) : 0) - bite) * alpha
    const drop = lean * 48 + stretch * 9 + lick * 6 + bite * 12 + crouch * 14
    head.rotation.x += bite * 0.51 + droop * 0.13 - chin * 0.23
    if (tasting) head.rotation.y += Math.sign(expression.lean) * bite * 0.18
    const shoulder = 36 + stand * 4 + bob + breath - drop * 0.42 + chin * 1.6 - pressure * pressure
    const forward = stand * 20
    torso.position.set(15 * tuck, 23 + stand * 8 + bob - drop * 0.28, -stand * 3)
    torso.rotation.y = roll * 0.042 - sideSleep * 0.18
    torso.rotation.z = sideSleep * 0.17
    torso.position.y += stretch * 3
    torso.scale.set(
      21 - stand * 5 + 7 * tuck,
      22 - stand * 6 + breath - drop * 0.34 + tuck * 1.4,
      17 + stand * 16,
    )
    bib.position.set(-7 * tuck, 20 + stand * 8 + bob - drop * 0.3, 9 + stand * 13)
    bib.scale.set(14 - stand * 3, 18 - stand * 3 - drop * 0.25, 12 - stand * 3)
    bib.rotation.x = stand * 0.64
    // Continue the line of the spine into the base of the skull. Let the
    // chin travel forward when lowering instead of collapsing into the bib.
    const incline = 0.78 * stand + drop * 0.012
    const reach = drop * 0.42 + rub * 1.3
    const neckY = shoulder - 3
    const neckZ = forward - stand * 2 + reach * 0.35
    neck.position.set(roll * 0.68 - pressure * 1.2, neckY, neckZ)
    neck.scale.set(17 - stand, 22 + 5 * stand, 16.5 - 0.5 * stand)
    neck.rotation.x = incline
    // Keep the band perpendicular to the neck even in the middle of a turn.
    const bandHeight = 3 + 3 * stand
    collar.scale.setScalar(0.96 - stand * 0.08)
    collar.position.set(
      neck.position.x,
      neckY + Math.cos(incline) * bandHeight,
      neckZ + Math.sin(incline) * bandHeight,
    )
    collar.rotation.set(incline, yaw * 0.14, 0.018 * beat * weight)
    bell.rotation.x = -incline + stand * 0.12 * Math.sin(phase * 2 - 0.65)
    bell.rotation.z = -roll * 0.12
    head.scale.setScalar(0.96 - 0.085 * stand - tuck * 0.065)
    head.position.set(
      -10 * tuck + cheek * 4 + Math.sin(time * 1.2) * quiet + sideSleep * 3.5 - pressure * 1.8,
      shoulder +
        32 -
        8 * stand -
        bob * 0.65 -
        drop * 0.22 -
        rub * 1.3 -
        curl * 17 -
        sleepy * tuck * 5 -
        breath * tuck * 0.7,
      3 + forward + stand * 12 + reach + tuck * 7,
    )
    // Pivot near the forefeet rather than swinging the head around the hips.
    const pivot = -6 * turn * stand
    body.position.set(pivot + weight * beat * 0.55, 0, -1)
    shadow.position.x = pivot + 2
    contact.position.x = pivot
    body.rotation.y = spin?.angle ?? turn * 1.28
    // Roll the existing curved tail onto the rug. The tip comes to rest
    // beside the paws while the base stays buried in the haunch.
    tail.position.set(
      15 - stand * 15 + tuck * 6,
      9 + stand * 21 + bob - tuck,
      -9 - stand * 17 + 4 * tuck,
    )
    const sway =
      Math.sin(2.15 * time) * 0.15 * quiet + stand * (0.22 + Math.sin(phase - 0.7) * 0.13) - air * 0.32
    const sweep = 0.26 * Math.sin(2 * time) * (1 - stand) * quiet + stand * 1.8 - (spin?.lead ?? 0)
    tail.rotation.set(
      1.44 * tuck - sideSleep * 0.34,
      sweep - 0.72 * tuck,
      sway + (curiosity?.flick ?? 0),
      "YXZ",
    )
    nose.position.y = -7.5 + squeeze * 0.85
    const unhappy = tense || pinch || face === "accident" || pose === "wet"
    pout.visible = unhappy
    open.visible = hungry
    if (hungry) open.scale.y = 2.8 + 0.75 * idle
    bead.visible = tense || pose === "wet"
    if (bead.visible) {
      const y = pose === "wet" ? -9 + 1.5 * idle : 8 + 3.3 * Math.cos(time * 3)
      bead.position.set(26, y, skin(26, y) + 1.4)
    }
    tongue.visible =
      lips > 0.05 ||
      face === "thirsty" ||
      (!face && (pose === "thirsty" || pose === "happy")) ||
      lap > 0.15 ||
      yawn > 0.08 ||
      !!expression?.mouth
    tongue.scale.y = 2.8 + 2.5 * yawn + 1.6 * lap
    tongue.position.y = -12 - 2 * yawn - 2 * lick - bite * 1.25
    tongue.position.x = lips ? 5 * lips : tasting && expression.mouth ? expression.lean * 0.28 : 0
    tongue.position.y += lips * 2.3
    tongue.rotation.z = lips * 0.92
    const blink = Math.max(0.055, Math.min(1, Math.abs((time % 4.6) - 3.6) * (8 - 5 * weakness)))
    const liftAlpha = dt ? 1 - Math.exp(-dt * 19) : 1
    const bask = curiosity?.bask ?? 0
    const shut = Math.max(sleepy, yawn, rub * 0.96, slowBlink, bask * 0.87)
    const openEye = 1 - droop * 0.48 * (1 - begging) + begging * 0.1
    smudge.visible = fleck.visible = stain.visible = dusty
    for (let i = 0; i < 2; i++) {
      const side = i * 2 - 1
      ears[i].rotation.z =
        -side *
        (0.34 - (wet && i ? 0.19 * listen : 0) +
          Math.max(droop * 0.47, worry * 0.42, squeeze * 0.37, begging * 0.21) +
          Math.max(0, side * ear) * (0.28 + 0.11 * Math.sin(time * 13)) +
          earFlick(time + i * 0.19) * (0.36 - 0.17 * tuck) +
          0.14 * tuck +
          0.17 * Math.max(0, Math.sin(time * 3 + i) - 0.83) * 5 * quiet)
      const { eye, lid, smile, brow } = eyes[i]
      smile.visible = !unhappy && !hungry
      brow.visible = !!face && !snooze
      const arch = side * (0.59 * squeeze - 0.27)
      if (brow.visible && brow.rotation.z !== arch) brow.rotation.z = arch
      lid.scale.y = sleepy > 0.65 ? -1 : 1
      lid.position.y = sleepy > 0.65 ? 5 : 0
      lid.visible = rub > 0.8 || !!expression?.blink || sleepy > 0.65 || slowBlink > 0.88 || bask > 0.91
      eye.visible = !lid.visible
      const squint = face === "dust" && side > 0 ? 0.4 : 0.78
      eye.scale.y = 0.08 * shut + (1 - shut) * blink * openEye * (1 - squint * squeeze)
      const slant = side * (0.26 * squeeze - 0.13 * worry)
      if (eye.rotation.z !== slant) eye.rotation.z = slant
      const action = lesson
        ? i
          ? lesson.paw
          : 0
        : !i && (wash > 0.01 || activity === "paw" || (activity === "show" && !spin))
          ? wash > 0.01
            ? wash * 0.88 + lap * 0.32
            : 0.96
          : pose === "knead"
            ? Math.max(0, side * pressure) * 0.52
            : air > 0
              ? air * (side === (expression?.play?.direction ?? 1) ? 1.25 : 0.72)
              : pose === "pounce" && side === 1
                ? 1
                : bat &&
                    (expression?.play
                      ? side === expression.play.direction
                      : (pose === "bat") === (side === 1))
                  ? expression?.play
                    ? expression.reach * 0.095
                    : batLift
                  : pose === "hungry" && !i
                    ? 0.55
                    : 0
      const liftTarget = i ? action : Math.max(action, curiosity?.paw ?? 0, reaching ? 0.78 : 0)
      lifts[i] += (liftTarget - lifts[i]) * liftAlpha
      const lift = lifts[i]
      paws[i](phase, stand, bob - 13 * curl - 4 * crouch, lift, stretch, spin?.pivot, tuck, stride.span)
      hips[i](phase, stand, bob - 6 * curl - 3 * crouch, 0, air * 0.7, spin?.pivot, tuck, stride.span)
      eye.position.x = yaw * 1.35
      eye.position.y = -tilt * 3 - worry * 1.5 + begging * idle * 0.75
    }
  }
}
