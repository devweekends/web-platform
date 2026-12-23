import * as THREE from "three"

import type { Project } from "./projects"

/**
 * The opening scene: every submitted project is a browser window floating
 * around the title, the way image tiles do on olostep.com. Scrolling flies the camera through them until only the
 * three winners are left, side by side.
 *
 * Windows are placed by where they should appear on screen, then projected out
 * to their depth, so the title stays readable at any screen shape.
 */

export type Winner = { place: number; name: string; image: string }

type Card = {
  mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>
  angle: number
  ring: number
  depth: number
  phase: number
  delay: number
  /** Index in the winners list, or -1 */
  winner: number
}

const FOV = 40
const HALF = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
const INK = "#1C1C1E"
const SOFT = "#63666D"

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const span = (v: number, from: number, to: number) => clamp((v - from) / (to - from))
const smooth = (v: number) => v * v * (3 - 2 * v)
const outExpo = (v: number) => (v >= 1 ? 1 : 1 - Math.pow(2, -10 * v))

type Rect = { x: number; y: number; w: number; h: number }

/** A rounded card with a soft shadow. `rect` is the card inside its canvas. */
function drawCard(width: number, height: number, rect: Rect, paint: (ctx: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas")
  canvas.width = width
  canvas.height = height
  const ctx = canvas.getContext("2d")!
  const outline = () => {
    ctx.beginPath()
    ctx.roundRect(rect.x, rect.y, rect.w, rect.h, rect.w * 0.02)
  }
  ctx.shadowColor = "rgba(10, 37, 64, 0.2)"
  ctx.shadowBlur = width * 0.05
  ctx.shadowOffsetY = width * 0.018
  ctx.fillStyle = "#fff"
  outline()
  ctx.fill()
  ctx.shadowColor = "transparent"

  ctx.save()
  ctx.clip()
  paint(ctx)
  ctx.restore()
  outline()
  ctx.strokeStyle = "rgba(10, 37, 64, 0.14)"
  ctx.lineWidth = Math.max(1, width / 500)
  ctx.stroke()
  return { canvas, ctx }
}

/** Cover a rectangle with an image, cropping from the top */
function cover(ctx: CanvasRenderingContext2D, image: HTMLImageElement, { x, y, w, h }: Rect) {
  const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight)
  ctx.drawImage(image, 0, 0, w / scale, h / scale, x, y, w, h)
}

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number) {
  const lines = [""]
  for (const word of text.split(" ")) {
    const next = `${lines[lines.length - 1]} ${word}`.trim()
    if (ctx.measureText(next).width > max && lines[lines.length - 1]) lines.push(word)
    else lines[lines.length - 1] = next
  }
  return lines
}

/** A project: its real app when there is a picture of one, otherwise its name on pale blue */
function projectCard(project: Project, seed: number, image: HTMLImageElement | null, font: string) {
  const rect = { x: 32, y: 28, w: 448, h: 280 }
  return drawCard(512, 344, rect, (ctx) => {
    if (image) return cover(ctx, image, rect)
    const wash = ctx.createLinearGradient(rect.x, rect.y + rect.h, rect.x + rect.w, rect.y)
    wash.addColorStop(0, seed % 2 ? "#D6E6FD" : "#F6FAFF")
    wash.addColorStop(1, seed % 2 ? "#F6FAFF" : "#CFECFB")
    ctx.fillStyle = wash
    ctx.fillRect(rect.x, rect.y, rect.w, rect.h)
    ctx.fillStyle = INK
    ctx.textBaseline = "alphabetic"
    ctx.letterSpacing = "-2px"
    let size = 52
    do ctx.font = `400 ${size}px ${font}`
    while (ctx.measureText(project.name).width > rect.w - 56 && (size -= 2) > 20)
    ctx.fillText(project.name, rect.x + 28, rect.y + 78)
    ctx.letterSpacing = "0px"
    ctx.font = `400 23px ${font}`
    const lines = wrap(ctx, project.about, rect.w - 70)
    lines.forEach((line, i) => ctx.fillText(line, rect.x + 28, rect.y + rect.h - 28 - (lines.length - 1 - i) * 31))
  }).canvas
}

const WINNER = { width: 1200, height: 900 }

/** A winner's app, with its name set underneath like a caption */
function winnerCard(winner: Winner, image: HTMLImageElement | null, font: string) {
  const rect = { x: 90, y: 70, w: 1020, h: 638 }
  const { canvas, ctx } = drawCard(WINNER.width, WINNER.height, rect, (c) => image && cover(c, image, rect))
  ctx.textBaseline = "alphabetic"
  ctx.fillStyle = INK
  ctx.letterSpacing = "-3.5px"
  ctx.font = `400 88px ${font}`
  ctx.fillText(winner.name, rect.x, 830)
  ctx.textAlign = "right"
  ctx.letterSpacing = "-0.5px"
  ctx.fillStyle = SOFT
  ctx.font = `400 44px ${font}`
  ctx.fillText(["1st", "2nd", "3rd"][winner.place - 1], rect.x + rect.w, 830)
  return canvas
}

const load = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = () => resolve(null)
    image.src = src
  })

export async function mountSky({
  canvas,
  projects,
  winners,
  progress,
  still,
}: {
  canvas: HTMLCanvasElement
  projects: Project[]
  winners: Winner[]
  /** How far the opening has been scrolled, 0 to 1 */
  progress: () => number
  /** Reduced motion: draw the scene once and leave it */
  still: boolean
}): Promise<() => void> {
  const font = getComputedStyle(canvas).getPropertyValue("--aw-font")
  const [images, apps] = await Promise.all([
    Promise.all(winners.map((w) => load(w.image))),
    Promise.all(projects.map((p) => (p.image ? load(p.image) : null))),
    document.fonts.load(`400 40px ${font}`),
  ])

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "low-power" })
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 120)
  const geometry = new THREE.PlaneGeometry(1, 1)
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())

  const total = projects.length + winners.length
  const cards: Card[] = []
  const add = (source: HTMLCanvasElement, index: number, winner: number) => {
    const map = new THREE.CanvasTexture(source)
    map.colorSpace = THREE.SRGBColorSpace
    map.anisotropy = anisotropy
    const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }))
    scene.add(mesh)
    cards.push({
      mesh,
      angle: index * 2.399963,
      ring: 1.13 + Math.sqrt(index / total) * 0.95,
      depth: winner >= 0 ? 15 + winner * 2 : 13 + ((index * 7.3) % 31),
      phase: index * 1.7,
      delay: (index / total) * 0.5,
      winner,
    })
  }
  // Winners first in the spiral, so they start nearest the title and are always on screen
  winners.forEach((winner, i) => add(winnerCard(winner, images[i], font), i * 2 + 1, i))
  // Then the projects with pictures, then the rest, further out
  const order = projects.map((_, i) => i).sort((a, b) => Number(!apps[a]) - Number(!apps[b]))
  order.forEach((p, i) => add(projectCard(projects[p], p, apps[p], font), i < 3 ? i * 2 : i + 3, -1))

  let aspect = 1
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    aspect = w / h
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, w < 768 ? 1.75 : 2))
    renderer.setSize(w, h, false)
    camera.aspect = aspect
    camera.updateProjectionMatrix()
  }

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 }
  const from = new THREE.Vector3()
  const to = new THREE.Vector3()

  /** Where a winner ends up, in front of the camera: centre, left, right; stacked on tall screens */
  const podium = (place: number) => {
    const d = 10
    const tall = aspect < 0.9
    const wide = d * HALF * aspect
    const high = d * HALF
    if (tall) {
      const size = wide * 1.95
      return place === 0
        ? { x: 0, y: high * 0.3, size }
        : { x: (place === 1 ? -1 : 1) * wide * 0.47, y: high * 0.3 - size * 0.58, size: wide * 1.02 }
    }
    const size = Math.min(wide * 0.86, high * 1.72)
    return place === 0
      ? { x: 0, y: -high * 0.12, size }
      : { x: (place === 1 ? -1 : 1) * size * 0.77, y: -high * 0.2, size: size * 0.72 }
  }

  const draw = (seconds: number) => {
    const p = still ? 0 : progress()
    const travel = smooth(span(p, 0.02, 0.86)) * 50
    const tall = aspect < 0.9
    // The clear area around the title, as a share of the screen
    const rx = tall ? 1.14 : 0.76
    const ry = tall ? 0.66 : 0.62
    const base = tall ? 2.9 : 4.7

    pointer.sx += (pointer.x - pointer.sx) * 0.05
    pointer.sy += (pointer.y - pointer.sy) * 0.05
    const calm = 1 - span(p, 0.5, 0.8) * 0.7
    camera.position.set(pointer.sx * 0.7 * calm, -pointer.sy * 0.45 * calm, 0)

    for (const card of cards) {
      const { mesh, winner, depth, phase } = card
      const intro = still ? 1 : outExpo(span(seconds, card.delay, card.delay + 1.5))
      const angle = card.angle + (still ? 0 : seconds * 0.012)
      const bob = still ? 0 : Math.sin(seconds * 0.55 + phase) * 0.12
      const sx = Math.cos(angle) * rx * card.ring
      const sy = Math.sin(angle) * ry * card.ring
      // Windows arrive from deep in the sky, already clear of the title
      const away = depth + (1 - intro) * 26
      from.set(sx * away * HALF * aspect, sy * away * HALF + bob, -away)

      if (winner >= 0) {
        const settle = smooth(span(p, 0.24 + winner * 0.05, 0.68 + winner * 0.05))
        const spot = podium(winner)
        to.set(spot.x, spot.y, -10 - winner * 0.02)
        mesh.position.lerpVectors(from, to, settle)
        const width = THREE.MathUtils.lerp(base, spot.size, settle)
        mesh.scale.set(width, width * (WINNER.height / WINNER.width), 1)
        const lean = (1 - settle) * 0.35
        const side = tall || winner === 0 ? 0 : winner === 1 ? 0.16 : -0.16
        mesh.rotation.set(sy * lean * 0.6, -sx * lean + side * settle + pointer.sx * 0.05, 0)
        mesh.renderOrder = settle > 0.02 ? 1000 - winner : -depth
        mesh.material.opacity = intro
      } else {
        const z = -away + travel
        mesh.visible = z < -4.5
        if (!mesh.visible) continue
        // Spread slower than true perspective would, so the flight stays full of windows
        const drift = Math.pow(-z / away, 0.84)
        mesh.position.set(from.x * drift, from.y * drift, z)
        mesh.scale.set(base, base * (344 / 512), 1)
        mesh.rotation.set(sy * 0.2, -sx * 0.32, 0)
        mesh.renderOrder = z
        // Far windows fade into the light; ones about to pass the camera clear out of the way
        const haze = 1 - span(-z, 16, 46) * 0.78
        mesh.material.opacity = intro * haze * span(-z, 4.5, 10)
      }
    }
    renderer.render(scene, camera)
  }

  resize()
  let frame = 0
  let visible = true
  let clock = 0
  let last = performance.now()
  const loop = (now: number) => {
    // Paused time does not count, so nothing jumps when the tab comes back
    clock += Math.min(0.25, (now - last) / 1000)
    last = now
    draw(clock)
    frame = requestAnimationFrame(loop)
  }
  const play = () => {
    cancelAnimationFrame(frame)
    if (still) return draw(0)
    if (!visible) return
    last = performance.now()
    frame = requestAnimationFrame(loop)
  }

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return
    pointer.x = (event.clientX / window.innerWidth) * 2 - 1
    pointer.y = (event.clientY / window.innerHeight) * 2 - 1
  }
  const sizes = new ResizeObserver(() => {
    resize()
    if (still) draw(0)
  })
  sizes.observe(canvas)
  const onScreen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    play()
  })
  onScreen.observe(canvas)
  window.addEventListener("pointermove", onPointer, { passive: true })
  play()

  return () => {
    cancelAnimationFrame(frame)
    sizes.disconnect()
    onScreen.disconnect()
    window.removeEventListener("pointermove", onPointer)
    cards.forEach(({ mesh }) => {
      mesh.material.map?.dispose()
      mesh.material.dispose()
    })
    geometry.dispose()
    renderer.dispose()
  }
}
