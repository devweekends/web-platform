"use client"

import { useEffect, useRef, useState } from "react"

import { landRows } from "./land-rows"

type Vec = [number, number, number]

const { PI, sin, cos, sqrt, max, min } = Math
const rad = PI / 180
const R = 270
const C = 310
const to3 = (lon: number, lat: number): Vec => [sin(lon * rad) * cos(lat * rad), sin(lat * rad), cos(lon * rad) * cos(lat * rad)]

const land = landRows.flatMap(([n, ...row], k) => row.map((j) => to3(((j + (k % 2) / 2) * 360) / n - 180, (k - 74) * 1.2)))
const grid = [
  ...Array.from({ length: 11 }, (_, i) => Array.from({ length: 181 }, (_, j) => to3(2 * j, 15 * i - 75))),
  ...Array.from({ length: 24 }, (_, i) => Array.from({ length: 91 }, (_, j) => to3(15 * i, j * 2 - 90))),
]
const home = to3(34.46, 31.5)
// Illustrative mentorship routes from Gaza to cities where mentors and employers are. Not live placements.
const routes: [Vec, number][] = (
  [
    [-74, 40.7, -1],
    [0.12, 51.5, -1],
    [73.9, 31.5, -1],
    [103.8, 1.3, -1],
    [36.8, -1.3, 1],
    [-6.8, 33.9, 1],
    [18.4, -33.9, -1],
    [90.4, 23.8, 1],
    [-46.6, -23.6, 1],
    [-79.4, 43.7, 1],
  ] as const
).map(([x, y, bend]) => [to3(x, y), bend])

const BASE_YAW = 27
const STORAGE_KEY = "qantara-motion-paused"

/**
 * A slowly turning globe with mentorship routes leaving Gaza. Drag or use the
 * arrow keys to turn it. The pause button stops every animation on the page
 * (it sets data-still on the .qx root) and is remembered for the next visit.
 */
export function QantaraGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [still, setStill] = useState(false)
  const [moved, setMoved] = useState(false)
  const api = useRef<{ recenter: () => void } | null>(null)

  // Start paused for visitors who asked for less motion or paused it before
  useEffect(() => {
    let initial = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved !== null) initial = saved === "true"
    } catch {}
    setStill(initial)
  }, [])

  useEffect(() => {
    const root = canvasRef.current?.closest(".qx")
    if (!root) return
    if (still) root.setAttribute("data-still", "")
    else root.removeAttribute("data-still")
  }, [still])

  useEffect(() => {
    const globe = canvasRef.current
    if (!globe) return
    const ctx = globe.getContext("2d")
    if (!ctx) return

    let yaw = BASE_YAW
    const tilt = 19
    let mode: "auto" | "user" | "return" = "auto"
    let dragX: number | null = null
    let dragAngle = 0
    let unit = 1
    let clock = 0
    let prior = 0
    let returnFrom = 0
    let returnTime = 0
    let frame = 0
    let visible = true
    const isStill = () => globe.closest(".qx")?.hasAttribute("data-still") ?? false

    const disc = (x: number, y: number, r: number, col: string, line = 0) => {
      ctx.beginPath()
      ctx.arc(x, y, r, 0, 2 * PI)
      if (line) {
        ctx.lineWidth = line
        ctx.strokeStyle = col
        ctx.stroke()
      } else {
        ctx.fillStyle = col
        ctx.fill()
      }
    }

    function paint() {
      const a = yaw * rad
      const b = tilt * rad
      const ca = cos(a)
      const sa = sin(a)
      const cb = cos(b)
      const sb = sin(b)
      const project = ([x, y, z]: Vec): Vec => {
        const u = z * ca + x * sa
        return [C + R * (x * ca - z * sa), C + R * (u * sb - y * cb), u * cb + y * sb]
      }
      ctx!.setTransform(unit, 0, 0, unit, 0, 0)
      ctx!.clearRect(0, 0, 620, 620)
      disc(C, C, R, "#eaf4eb")
      disc(C, C, R, "#b4d9c6", 1)
      ctx!.beginPath()
      for (const row of grid) {
        let open = false
        for (const v of row) {
          const [x, y, z] = project(v)
          if (z <= 0) {
            open = false
            continue
          }
          if (open) ctx!.lineTo(x, y)
          else ctx!.moveTo(x, y)
          open = true
        }
      }
      ctx!.lineWidth = 0.78
      ctx!.strokeStyle = "#c2e0cf"
      ctx!.stroke()
      ctx!.beginPath()
      for (const v of land) {
        const [x, y, z] = project(v)
        if (z < 0.01) continue
        const d = 1.04 + 0.93 * sqrt(z)
        ctx!.moveTo(x + d, y)
        ctx!.arc(x, y, d, 0, 2 * PI)
      }
      ctx!.fillStyle = "#108356"
      ctx!.fill()

      const [gx, gy, gz] = project(home)
      if (gz < 0.015) return
      const ends: [number, number][] = []
      routes.forEach(([dest, bend], i) => {
        const [x, y, z] = project(dest)
        if (z < -0.38) return
        const dx = x - gx
        const dy = y - gy
        const dist = Math.hypot(dx, dy)
        const h = min(0.47, 130 / dist) * bend
        const cx = (gx + x) / 2 - dy * h
        const cy = (gy + y) / 2 + dx * h
        ctx!.globalAlpha = min(1, gz * 5, max(0.01, (z + 0.38) * 3))
        ctx!.beginPath()
        ctx!.moveTo(gx, gy)
        ctx!.quadraticCurveTo(cx, cy, x, y)
        ctx!.lineWidth = 1.65
        ctx!.strokeStyle = "#123d30"
        ctx!.stroke()
        const t = (clock / (3.8 + (i % 3)) + i * 0.373 + 0.5) % 1
        const px = (1 - t) ** 2 * gx + 2 * t * (1 - t) * cx + t * t * x
        const py = (1 - t) ** 2 * gy + 2 * t * (1 - t) * cy + t * t * y
        disc(px, py, 3.9, "white")
        disc(px, py, 2.9, "#083324")
        if (z > 0) ends.push([x, y])
      })
      ctx!.globalAlpha = min(1, gz * 5)
      for (const [x, y] of ends) {
        disc(x, y, 7, "white")
        disc(x, y, 5, "#10382b")
      }
      const t = (clock * 0.48) % 1
      disc(gx, gy, 12 + t * 19, `rgba(232,40,58,${0.53 * (1 - t)})`, 2.5)
      disc(gx, gy, 11, "white")
      disc(gx, gy, 8.2, "#ea3238")
      const size = globe!.clientWidth < 400 ? 1.29 : 1
      const lx = max(5, min(620 - 85 * size, gx - 42 * size))
      const ly = gy - 57 * size
      ctx!.fillStyle = "#111e19"
      ctx!.beginPath()
      ctx!.roundRect(lx, ly, 84 * size, 33 * size, 6 * size)
      ctx!.fill()
      ctx!.beginPath()
      ctx!.moveTo(gx - 6 * size, ly + 32 * size)
      ctx!.lineTo(gx, ly + 39 * size)
      ctx!.lineTo(gx + 6 * size, ly + 32 * size)
      ctx!.fill()
      ctx!.textAlign = "center"
      ctx!.textBaseline = "middle"
      ctx!.font = `bold ${17 * size}px Inter, sans-serif`
      ctx!.fillStyle = "white"
      ctx!.fillText("Gaza", lx + 42 * size, ly + 17 * size)
      ctx!.globalAlpha = 1
    }

    function resize() {
      const w = Math.round(globe!.clientWidth * min(2, window.devicePixelRatio || 1))
      if (!w) return
      unit = w / 620
      globe!.width = w
      globe!.height = w
      paint()
    }

    function tick(t: number) {
      if (!visible || document.hidden || isStill()) return
      if (t - prior >= 1000 / 32) {
        clock += min(55, t - prior) * 0.001
        prior = t
        const goal = BASE_YAW + sin(clock * 0.17) * 12
        if (mode === "auto") yaw = goal
        if (mode === "return") {
          const p = min(1, (t - returnTime) / 700)
          yaw = goal + (returnFrom - goal) * (1 - p) ** 3
          if (p === 1) mode = "auto"
        }
        paint()
      }
      frame = requestAnimationFrame(tick)
    }

    function restart() {
      cancelAnimationFrame(frame)
      if (isStill() && mode === "return") {
        mode = "auto"
        yaw = BASE_YAW
      }
      paint()
      if (!isStill() && visible && !document.hidden) frame = requestAnimationFrame(tick)
    }

    const turn = (deg: number) => {
      mode = "user"
      yaw = deg
      setMoved(true)
      paint()
    }

    api.current = {
      recenter() {
        returnFrom = BASE_YAW + ((((yaw - BASE_YAW + 180) % 360) + 360) % 360) - 180
        mode = "return"
        returnTime = performance.now()
        setMoved(false)
        restart()
      },
    }

    const onDown = (e: PointerEvent) => {
      if (!e.isPrimary) return
      dragX = e.clientX
      dragAngle = yaw
      globe.setPointerCapture(e.pointerId)
    }
    const onMove = (e: PointerEvent) => {
      if (e.isPrimary && dragX !== null) turn(dragAngle - ((e.clientX - dragX) * 158) / globe.clientWidth)
    }
    const onLost = () => {
      dragX = null
    }
    const onKey = (e: KeyboardEvent) => {
      if (!["ArrowRight", "ArrowLeft", "Home"].includes(e.key)) return
      e.preventDefault()
      if (e.key === "Home") api.current?.recenter()
      else turn(yaw + (e.key === "ArrowRight" ? -15 : 15))
    }

    globe.addEventListener("pointerdown", onDown)
    globe.addEventListener("pointermove", onMove)
    globe.addEventListener("lostpointercapture", onLost)
    globe.addEventListener("keydown", onKey)
    const sizer = new ResizeObserver(resize)
    sizer.observe(globe)
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      restart()
    })
    seen.observe(globe)
    // The pause button flips data-still on the page root: start or stop with it
    const root = globe.closest(".qx")
    const watch = new MutationObserver(restart)
    if (root) watch.observe(root, { attributes: true, attributeFilter: ["data-still"] })
    document.addEventListener("visibilitychange", restart)
    document.fonts?.ready.then(resize)

    return () => {
      cancelAnimationFrame(frame)
      sizer.disconnect()
      seen.disconnect()
      watch.disconnect()
      document.removeEventListener("visibilitychange", restart)
      globe.removeEventListener("pointerdown", onDown)
      globe.removeEventListener("pointermove", onMove)
      globe.removeEventListener("lostpointercapture", onLost)
      globe.removeEventListener("keydown", onKey)
    }
  }, [])

  const toggle = () => {
    const next = !still
    setStill(next)
    try {
      localStorage.setItem(STORAGE_KEY, String(next))
    } catch {}
  }

  return (
    <figure className="q-world">
      <canvas
        ref={canvasRef}
        tabIndex={0}
        role="img"
        aria-label="Illustrative mentorship routes from Gaza to the rest of the world. Drag, or use the left and right arrow keys, to turn the globe. Press Home to recenter."
        width={800}
        height={800}
      />
      <figcaption>
        <button type="button" className="q-round" onClick={toggle} aria-label={still ? "Play animations" : "Pause animations"} title={still ? "Play animations" : "Pause animations"}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {still ? <path d="M7 4v16l13-8z" /> : <path d="M7 5h3v14H7zM14 5h3v14h-3z" />}
          </svg>
        </button>
        {moved ? (
          <button type="button" className="q-reset" onClick={() => api.current?.recenter()}>
            Recenter on Gaza
          </button>
        ) : (
          <span className="q-hint">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <ellipse cx="12" cy="12" rx="11" ry="4" />
              <ellipse cx="12" cy="12" rx="5" ry="10" />
            </svg>
            Drag to rotate
          </span>
        )}
      </figcaption>
    </figure>
  )
}
