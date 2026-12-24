import { Vector3, WebGLRenderer, type Camera, type Scene } from "three"

/** A colour as the raw numbers a shader writes out, so it matches the same hex in CSS exactly */
export function rgb(hex: string) {
  const n = parseInt(hex.slice(1), 16)
  return new Vector3((n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255)
}

export const clamp = (v: number, min = 0, max = 1) => Math.max(min, Math.min(max, v))
export const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v))

/**
 * One renderer on one canvas. It only draws while the canvas is on screen, the
 * tab is visible and motion is on; otherwise it draws a single frame when
 * something changes (`touch`). Throws if WebGL is not available, and the caller
 * keeps the still picture that is already on the page.
 */
export function createStage(
  canvas: HTMLCanvasElement,
  scene: Scene,
  camera: Camera,
  hooks: { update: (dt: number, still: boolean) => void; resize: (width: number, height: number, ratio: number) => void },
) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setClearColor(0x000000, 0)
  let still = false
  let onScreen = false
  let ready = false
  let frame = 0
  let last = 0

  const draw = (dt: number) => {
    if (!ready) return
    hooks.update(dt, still)
    renderer.render(scene, camera)
  }
  const loop = (now: number) => {
    // A long pause (another tab, a scroll away) must not make the scene jump
    draw(clamp((now - last) / 1000, 0, 0.05))
    last = now
    frame = requestAnimationFrame(loop)
  }
  const schedule = () => {
    cancelAnimationFrame(frame)
    if (!onScreen || document.hidden) return
    if (still) {
      frame = requestAnimationFrame(() => draw(0))
    } else {
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }
  }

  const sizes = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = canvas
    if (!w || !h) return
    const ratio = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(ratio)
    renderer.setSize(w, h, false)
    hooks.resize(w, h, ratio)
    ready = true
    draw(0)
  })
  sizes.observe(canvas)
  const seen = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    schedule()
  })
  seen.observe(canvas)
  document.addEventListener("visibilitychange", schedule)

  return {
    /** Draw again after a change. While the loop runs, the next frame picks it up. */
    touch() {
      if (still) schedule()
    },
    setStill(value: boolean) {
      still = value
      schedule()
    },
    dispose() {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      seen.disconnect()
      document.removeEventListener("visibilitychange", schedule)
      scene.traverse((item) => {
        const mesh = item as { geometry?: { dispose(): void }; material?: { dispose(): void } }
        mesh.geometry?.dispose()
        mesh.material?.dispose()
      })
      renderer.dispose()
    },
  }
}
