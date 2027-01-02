import { useLayoutEffect, useRef } from "react"
import { OrthographicCamera, type Scene } from "three"
import type { Sky } from "../room"
import { Art, roomLight, studio } from "./art"
import { backdrop } from "./backdrop"
import { room } from "./room"
import { buffer, stopGraphics } from "./portraits"

// A row of cottages seen from the porch. The rain and kitten animate
// separately, so the street only needs a render when the viewport changes.
function street(art: Art, scene: Scene, width: number) {
  const centre = width / 2
  art.oval(scene, "#ffefbc", centre + Math.min(68, width * 0.32), -47, -66, 12, 12, 6)
  for (let i = -Math.ceil(width / 72); i <= Math.ceil(width / 72); i++) {
    const cottage = art.group(scene, centre + i * 36, -155, -28)
    const height = 42 + Math.cos(i * 7.1) * 14
    art.box(cottage, i % 2 ? "#4c4b82" : "#59568e", 0, height / 2, 0, 34, height, 26)
    art.box(cottage, "#35345f", 9, height + 4, -4, 5, 16, 7)
    for (const side of [-1, 1]) {
      art.box(cottage, "#383464", side * 9, height + 5, 0, 23, 5, 31).rotation.z = -side * 0.56
      for (const y of [height - 9, height - 25]) {
        const x = side * 8
        art.box(cottage, "#35315d", x, y, 13, 10, 13, 2)
        art.box(cottage, Math.sin(i + y + side) > 0 ? "#ffbf75" : "#797db3", x, y, 14, 7, 10, 1)
        art.box(cottage, "#544364", x, y, 15, 0.8, 10, 1)
        art.box(cottage, "#544364", x, y + 1, 15, 8, 0.8, 1)
      }
    }
    art.oval(scene, "#25405f", centre + i * 36, -155, 0, 26, 16 + 5 * Math.sin(i), 8)
  }
  art.box(scene, "#5a5a86", centre, -214, 0, width, 120, 2)
  for (let i = 0; i < 18; i++) {
    const x = centre + Math.sin(i * 13) * width * 0.49
    art.oval(scene, "#8889b7", x, -161 - (i * 23) % 44, 2, 4 + i % 7, 0.75, 0.3)
  }
  for (const side of [-1, 1]) {
    const lamp = art.group(scene, centre + side * Math.min(88, width * 0.45), -173, 12)
    art.pot(lamp, "#34304d", 0, 37, 0, 1.6, 2, 74)
    art.pot(lamp, "#393353", 0, 5, 0, 3, 6, 11)
    art.pot(lamp, "#393353", 0, 74, 0, 6, 4, 4)
    art.pot(lamp, "#ffd990", 0, 83, 0, 7, 5, 14)
    art.pot(lamp, "#483b63", 0, 93, 0, 1, 10, 7)
    art.oval(lamp, "#dc9265", 0, 97, 0, 2, 2, 2)
    art.oval(lamp, "#efac85", 0, -3, -8, 7, 1.3, 1)
  }
  for (let i = 0; i < 8; i++)
    art.box(scene, i % 2 ? "#985d69" : "#ab6a6c", centre, -196 - i * 11, 28, width, 10.4, 5)
  art.box(scene, "#e9a07d", centre, -190, 30, width, 3, 5)
}

// Also used by the final keepsake, which shares the room and its lighting.
export function renderBackdrop(canvas: HTMLCanvasElement, x: number, y: number, weather?: Sky) {
  const ctx = canvas.getContext("2d")!
  const width = 270 * x / y
  const renderer = buffer()
  if (!renderer) return
  const art = new Art()
  try {
    const scene = studio()
    const camera = new OrthographicCamera(0, width, 0, -270, 1, 1000)
    camera.position.z = 500
    canvas.width = x
    canvas.height = y
    if (weather) {
      roomLight(scene, weather)
      room(art, scene, width, weather)
      backdrop(ctx, width, weather)
    } else {
      const sky = ctx.createLinearGradient(0, 0, 0, y * 0.56)
      sky.addColorStop(0, "#201e4b")
      sky.addColorStop(0.58, "#686cab")
      sky.addColorStop(1, "#ec9d9a")
      ctx.fillStyle = sky
      ctx.fillRect(0, 0, x, y)
      street(art, scene, width)
    }
    renderer.setSize(x, y, false)
    renderer.render(scene, camera)
    ctx.drawImage(renderer.domElement, 0, 0)
  } catch {
    stopGraphics()
  } finally {
    renderer.setSize(256, 256, false)
    art.dispose()
  }
}

export default function Backdrop3D({ weather }: { weather?: Sky }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useLayoutEffect(() => {
    const canvas = ref.current!
    function render() {
      const w = canvas.clientWidth, h = canvas.clientHeight
      if (!w || !h) return
      const scale = Math.min(devicePixelRatio, 1.5, 1600 / Math.max(w, h))
      const x = Math.max(1, Math.round(w * scale)), y = Math.max(1, Math.round(h * scale))
      renderBackdrop(canvas, x, y, weather)
    }
    const observer = new ResizeObserver(render)
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [weather])
  return <canvas className="scene" aria-hidden ref={ref} />
}
