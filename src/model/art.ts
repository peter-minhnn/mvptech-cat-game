import * as T from "three"
import type { Sky } from "../room"

// Units are local to each model. Share primitive buffers, pigment and shadows
// within a scene, and release them together when that scene is replaced.
export class Art {
  private shapes = new Map<string, T.BufferGeometry>()
  private paints = new Map<string, T.Material>()
  private textures = new Set<T.Texture>()
  private batches = new Set<T.InstancedMesh>()
  private originals = new Map<T.Mesh, T.BufferGeometry>()

  // Swap only shared primitives, never the painted face or deformed ears,
  // collar and limbs. No traversal or buffer creation during normal frames.
  simplify(root: T.Object3D, enabled: boolean) {
    if (enabled === (this.originals.size > 0)) return
    if (!enabled) {
      for (const [mesh, geometry] of this.originals) mesh.geometry = geometry
      this.originals.clear()
      return
    }
    root.traverse((mesh) => {
      if (!(mesh instanceof T.Mesh)) return
      const geometry = mesh.geometry
      if (geometry instanceof T.SphereGeometry) {
        const steps = geometry.parameters.widthSegments
        if (geometry !== this.shapes.get("oval" + steps)) return
        const n = steps <= 16 ? 12 : steps <= 24 ? 16 : 20
        if (steps <= n) return
        mesh.geometry = this.shape("light" + n, () => new T.SphereGeometry(1, n, n / 2))
      } else if (geometry instanceof T.TorusGeometry) {
        const { radius, tube, arc, tubularSegments } = geometry.parameters
        if (tubularSegments <= 20) return
        mesh.geometry = this.shape(
          "light" + geometry.uuid,
          () => new T.TorusGeometry(radius, tube, 5, 20, arc),
        )
      } else return
      this.originals.set(mesh, geometry)
    })
  }

  batch(parent: T.Object3D, geometry: T.BufferGeometry, count: number) {
    if (!this.paints.has("batch")) this.paints.set("batch", new T.MeshLambertMaterial())
    const mesh = new T.InstancedMesh(geometry, this.paints.get("batch"), count)
    this.batches.add(mesh)
    parent.add(mesh)
    return mesh
  }
  painted(
    parent: T.Object3D,
    geometry: T.BufferGeometry,
    paint: (ctx: CanvasRenderingContext2D) => void,
  ) {
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = 512
    const ctx = canvas.getContext("2d")!
    paint(ctx)
    const map = new T.CanvasTexture(canvas)
    map.colorSpace = T.SRGBColorSpace
    this.textures.add(map)
    const material = new T.MeshLambertMaterial({ map })
    this.paints.set(material.uuid, material)
    this.shapes.set(geometry.uuid, geometry)
    const mesh = new T.Mesh(geometry, material)
    parent.add(mesh)
    return mesh
  }
  group(parent: T.Object3D, x = 0, y = 0, z = 0) {
    const g = new T.Group()
    g.position.set(x, y, z)
    parent.add(g)
    return g
  }
  shape(key: string, create: () => T.BufferGeometry) {
    if (!this.shapes.has(key)) this.shapes.set(key, create())
    return this.shapes.get(key)!
  }
  pigment(color: string) {
    if (!this.paints.has(color)) this.paints.set(color, new T.MeshLambertMaterial({ color }))
    return this.paints.get(color)!
  }
  solid(
    parent: T.Object3D,
    geometry: T.BufferGeometry,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const m = new T.Mesh(geometry, this.pigment(color))
    m.position.set(x, y, z)
    m.scale.set(w, h, d)
    parent.add(m)
    return m
  }
  oval(
    parent: T.Object3D,
    c: string,
    x: number,
    y: number,
    z: number,
    rx: number,
    ry: number,
    rz: number,
    steps = 16,
  ) {
    return this.solid(
      parent,
      this.shape("oval" + steps, () => new T.SphereGeometry(1, steps, Math.max(8, steps / 2))),
      c,
      x,
      y,
      z,
      rx,
      ry,
      rz,
    )
  }
  box(parent: T.Object3D, c: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    return this.solid(
      parent,
      this.shape("box", () => new T.BoxGeometry()),
      c,
      x,
      y,
      z,
      w,
      h,
      d,
    )
  }
  pot(
    parent: T.Object3D,
    c: string,
    x: number,
    y: number,
    z: number,
    top: number,
    bottom: number,
    h: number,
  ) {
    const ratio = bottom / top
    return this.solid(
      parent,
      this.shape("pot" + ratio, () => new T.CylinderGeometry(1, ratio, 1, 28)),
      c,
      x,
      y,
      z,
      top,
      h,
      top,
    )
  }
  tube(parent: T.Object3D, c: string, points: number[][], r: number, steps = 10) {
    const curve = new T.CatmullRomCurve3(points.map(([x, y, z]) => new T.Vector3(x, y, z)))
    const shape = new T.TubeGeometry(curve, steps, r, 7)
    this.shapes.set(shape.uuid, shape)
    return this.solid(parent, shape, c, 0, 0, 0, 1, 1, 1)
  }
  shadow(parent: T.Object3D, x: number, y: number, z: number, w: number, h: number) {
    if (!this.paints.has("shadow")) {
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = 64
      const ctx = canvas.getContext("2d")!
      const fill = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
      fill.addColorStop(0, "#50273ed9")
      fill.addColorStop(0.52, "#54273d78")
      fill.addColorStop(1, "#582b4700")
      ctx.fillStyle = fill
      ctx.fillRect(0, 0, 64, 64)
      const map = new T.CanvasTexture(canvas)
      map.colorSpace = T.SRGBColorSpace
      this.textures.add(map)
      this.paints.set("shadow", new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false }))
    }
    return this.solid(
      parent,
      this.shape("plane", () => new T.PlaneGeometry()),
      "shadow",
      x,
      y,
      z,
      w,
      h,
      1,
    )
  }
  releaseBatches() {
    for (const batch of this.batches) batch.dispose()
    this.batches.clear()
  }
  dispose() {
    this.releaseBatches()
    this.originals.clear()
    for (const group of [this.shapes, this.paints, this.textures])
      for (const entry of group.values()) entry.dispose()
  }
}

// Keep the same lights and shader layout for weather and time changes.
export function roomLight(scene: T.Scene, sky: Sky) {
  const night = sky.light === "night"
  const amber = sky.light === "sunset" && !sky.rain
  for (const light of scene.children) {
    if (light instanceof T.HemisphereLight) {
      light.color.setHex(night ? 0xe0ddff : sky.rain ? 0xe6efff : 0xfff9f4)
      light.groundColor.setHex(night ? 0xd1adbd : 0xffded8)
    } else if (light instanceof T.DirectionalLight) {
      const window = light.position.x < 0
      if (window) {
        light.color.setHex(night ? 0xb7ccff : sky.rain ? 0xdceafa : amber ? 0xffce9d : 0xffefd9)
        light.intensity = night ? 1.32 : sky.rain ? 1.74 : 2.18
        light.position.y = amber ? 3.5 : 7
      } else light.intensity = night ? 1.65 : 1.45
    }
  }
}

export function studio() {
  const stage = new T.Scene()
  const sun = new T.DirectionalLight(0xffefd9, 2.18)
  sun.position.set(-4, 7, 5)
  const rim = new T.DirectionalLight(0xffd9a1, 1.45)
  rim.position.set(3, 4, -4)
  stage.add(new T.HemisphereLight(0xfff9f4, 0xffded8, 1.93), sun, rim)
  return stage
}
