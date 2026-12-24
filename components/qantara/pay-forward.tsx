"use client"

import { useEffect, useRef, useState } from "react"

import type { QantaraCopy } from "./content"
import { useStill } from "./motion"

type Copy = Pick<QantaraCopy, "payChoice" | "payReach" | "payNote" | "payGroups" | "payHint">

const FELLOWS = 30
const RADII = [93, 210, 365]
/** The drawing's own size. It is scaled to whatever the canvas is. */
const WIDTH = 860
const HEIGHT = 800
const TAU = Math.PI * 2
const LINES = ["#193e34", "#38614b", "#73977d"]
const DOTS = ["#b73626", "#143e31", "#609077"]

/** Thirty fellows in a ring, the learners each one helps around them, and the learners those help in turn */
export function PayForward({ copy }: { copy: Copy }) {
  const [people, setPeople] = useState(2)
  const canvas = useRef<HTMLCanvasElement>(null)
  const still = useStill()
  const learners = FELLOWS * people
  const next = learners * people

  useEffect(() => {
    const el = canvas.current
    const g = el?.getContext("2d")
    if (!el || !g) return
    const stages = [FELLOWS, FELLOWS * people, FELLOWS * people * people]
    let frame = 0
    let last = 0
    let time = 0
    let growth = 0
    let seen = false
    /** The fellow whose branch is followed, or -1 */
    let chosen = -1

    const angle = (stage: number, i: number) => (TAU * (i + 0.5)) / stages[stage] - Math.PI / 2
    const point = (stage: number, i: number) => {
      const a = angle(stage, i) + 0.04 * Math.sin(time * 0.42)
      const r = RADII[stage] + (stage === 2 ? (i % people) * 10 : 0) + Math.sin(i * 5 + time) * 3
      return [WIDTH / 2 + Math.cos(a) * r, HEIGHT / 2 + Math.sin(a) * r, a]
    }

    const draw = () => {
      const scale = el.width / WIDTH
      g.setTransform(scale, 0, 0, scale, 0, 0)
      g.clearRect(0, 0, WIDTH, HEIGHT)
      stages.forEach((count, stage) => {
        const grown = still ? 1 : Math.min(1, Math.max(0, growth * 1.4 - stage * 0.58))
        for (let i = 0; i < count; i++) {
          const mine = chosen < 0 || Math.floor(i / people ** stage) === chosen
          const lit = chosen >= 0 && mine
          const [px, py] = stage ? point(stage - 1, Math.floor(i / people)) : [WIDTH / 2, HEIGHT / 2]
          const [ax, ay, a] = point(stage, i)
          const x = px + (ax - px) * grown
          const y = py + (ay - py) * grown
          g.globalAlpha = mine ? (lit ? 1 : 0.62) : 0.16
          g.strokeStyle = lit ? "#b73626" : LINES[stage]
          g.lineWidth = (lit ? 3.2 : 2.3) - stage * 0.5
          g.beginPath()
          g.moveTo(px, py)
          g.lineTo(x, y)
          g.stroke()
          g.globalAlpha = mine ? 1 : 0.25
          g.fillStyle = lit ? "#b73626" : DOTS[stage]
          const size = lit ? 1.35 : 1
          g.beginPath()
          g.ellipse(x, y, (12 - stage * 2) * grown * size, (6 - stage) * grown * size, a, 0, TAU)
          g.fill()
        }
      })
      g.globalAlpha = 1
      g.fillStyle = "#b73626"
      g.beginPath()
      g.arc(WIDTH / 2, HEIGHT / 2, 32, 0, TAU)
      g.fill()
    }

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      time += dt
      growth += dt
      draw()
      frame = requestAnimationFrame(loop)
    }
    const schedule = () => {
      cancelAnimationFrame(frame)
      if (!seen || document.hidden) return
      last = performance.now()
      frame = requestAnimationFrame(still ? draw : loop)
    }

    const sizes = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2)
      el.width = Math.round(el.clientWidth * ratio)
      el.height = Math.round(el.clientHeight * ratio)
      draw()
    })
    sizes.observe(el)
    const watch = new IntersectionObserver(
      ([entry]) => {
        seen = entry.isIntersecting
        schedule()
      },
      { threshold: 0.2 },
    )
    watch.observe(el)

    const choose = (e: PointerEvent) => {
      const box = el.getBoundingClientRect()
      const x = ((e.clientX - box.left) / box.width) * WIDTH - WIDTH / 2
      const y = ((e.clientY - box.top) / box.height) * HEIGHT - HEIGHT / 2
      const r = Math.hypot(x, y)
      const turn = (((Math.atan2(y, x) + Math.PI / 2) % TAU) + TAU) % TAU
      chosen = r > 45 && r < 400 ? Math.floor((turn / TAU) * FELLOWS) % FELLOWS : -1
      if (still) draw()
    }
    const leave = (e: PointerEvent) => {
      // A tap keeps its branch lit; only a mouse can leave
      if (e.pointerType !== "mouse") return
      chosen = -1
      if (still) draw()
    }
    el.addEventListener("pointerdown", choose)
    el.addEventListener("pointermove", choose)
    el.addEventListener("pointerleave", leave)
    document.addEventListener("visibilitychange", schedule)
    return () => {
      cancelAnimationFrame(frame)
      sizes.disconnect()
      watch.disconnect()
      el.removeEventListener("pointerdown", choose)
      el.removeEventListener("pointermove", choose)
      el.removeEventListener("pointerleave", leave)
      document.removeEventListener("visibilitychange", schedule)
    }
  }, [people, still])

  return (
    <>
      <div className="qx-model">
        <div className="qx-choice">
          <span id="qx-choice">{copy.payChoice}</span>
          <div role="group" aria-labelledby="qx-choice">
            {[2, 3].map((n) => (
              <button key={n} type="button" aria-pressed={n === people} onClick={() => setPeople(n)}>
                {n}
              </button>
            ))}
          </div>
        </div>
        <p className="qx-reach" aria-live="polite">
          {copy.payReach[0]}
          <b>
            {learners + next}
            {copy.payReach[1]}
          </b>
          {copy.payReach[2]}
        </p>
        <p className="qx-small">{copy.payNote}</p>
      </div>
      <div className="qx-tree">
        <canvas ref={canvas} aria-hidden="true" />
        <dl>
          {[FELLOWS, learners, next].map((count, i) => (
            <div key={copy.payGroups[i]}>
              <dt>{copy.payGroups[i]}</dt>
              <dd>{count}</dd>
            </div>
          ))}
        </dl>
        <p className="qx-small">{copy.payHint}</p>
      </div>
    </>
  )
}
