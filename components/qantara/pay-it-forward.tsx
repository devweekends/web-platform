"use client"

import { useCallback, useEffect, useRef, useState } from "react"

const words = ["", "one person", "two people", "three people"]
const SVG_NS = "http://www.w3.org/2000/svg"

/**
 * A mentorship tree: pick how many people each fellow helps and watch three
 * rounds grow. The drawing is built by hand into the SVG so each branch can
 * carry its own animation delay.
 */
export function PayItForward() {
  const [fan, setFan] = useState(2)
  const [count, setCount] = useState(0)
  const [bump, setBump] = useState(0)
  const svgRef = useRef<SVGSVGElement>(null)
  const started = useRef(false)
  const timer = useRef(0)

  const vals = [fan, fan * fan, fan * fan * fan]
  const total = vals[0] + vals[1] + vals[2]

  const grow = useCallback((n: number) => {
    const canvas = svgRef.current
    if (!canvas) return
    started.current = true
    canvas.replaceChildren()
    const el = (name: string, attrs: Record<string, string | number>) => {
      const node = document.createElementNS(SVG_NS, name)
      for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v))
      return node
    }
    const level = (d: number) =>
      Array.from({ length: n ** d }, (_, i) => [290 + ((i + 0.5) / n ** d - 0.5) * (n === 2 ? 485 : 553), 20 + 84 * d])
    const dot = ([cx, cy]: number[], d: number) => {
      const c = el("circle", { cx, cy, r: [14, 12, 10, n === 3 ? 6.5 : 9][d] })
      c.style.setProperty("--d", d * 0.72 + "s")
      canvas.append(c)
      return c
    }
    const first = dot(level(0)[0], 0)
    first.style.fill = "#ff5259"
    for (let depth = 1; depth <= 3; depth++) {
      const parents = level(depth - 1)
      const kids = level(depth)
      kids.forEach(([x, y], i) => {
        const [px, py] = parents[Math.floor(i / n)]
        const path = el("path", { d: `M${px} ${py} C${px} ${py + 47} ${x} ${y - 47} ${x} ${y}`, pathLength: 1 })
        path.style.setProperty("--d", (depth - 1) * 0.72 + 0.12 + "s")
        canvas.insertBefore(path, canvas.firstChild)
        const pulse = path.cloneNode() as SVGPathElement
        pulse.classList.add("q-trace")
        pulse.style.setProperty("--d", 2.6 + (depth - 1) * 0.79 + "s")
        canvas.insertBefore(pulse, canvas.querySelector("circle"))
      })
      kids.forEach((p) => dot(p, depth))
    }

    // Count up round by round, in step with the branches
    window.clearTimeout(timer.current)
    const still = canvas.closest(".qx")?.hasAttribute("data-still")
    const v = [n, n * n, n * n * n]
    const sums = [0, v[0], v[0] + v[1], v[0] + v[1] + v[2]]
    if (still) {
      setCount(sums[3])
      return
    }
    let round = 0
    const step = () => {
      setCount(sums[round])
      setBump((b) => b + 1)
      if (round < 3) {
        round++
        timer.current = window.setTimeout(step, 720)
      }
    }
    step()
  }, [])

  // Grow the first time the tree scrolls into view
  useEffect(() => {
    const canvas = svgRef.current
    if (!canvas) return
    const watch = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          grow(2)
          watch.disconnect()
        }
      },
      { threshold: 0.12 },
    )
    watch.observe(canvas)
    return () => {
      watch.disconnect()
      window.clearTimeout(timer.current)
    }
  }, [grow])

  return (
    <section id="pay-it-forward" className="q-dark">
      <div className="q-wrap q-block q-two">
        <div data-reveal>
          <p className="q-eyebrow">Pay it forward</p>
          <h2>One day, you will be the mentor someone needed</h2>
          <p className="q-lead">
            Qantara asks every fellow to help two or three future learners when they are ready. Review a first pull request, debug a
            failing test together or run a practice interview. Nothing is paid back in money.
          </p>
          <p className="q-lead">
            Say you help <strong>{words[fan]}</strong>. How many more could they reach by doing the same?
          </p>
          <fieldset>
            <legend>Learners per mentor</legend>
            <div className="q-choices">
              {[1, 2, 3].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={fan === n}
                  onClick={() => {
                    setFan(n)
                    grow(n)
                  }}
                >
                  {n}
                </button>
              ))}
            </div>
          </fieldset>
          <a className="q-btn q-light" href="mailto:info@devweekends.com?subject=Mentoring%20for%20Qantara">
            Become a mentor
          </a>
        </div>
        <div className="q-model" data-reveal>
          <svg
            ref={svgRef}
            className="q-tree"
            role="img"
            aria-label={`One mentor reaches ${vals.join(", then ")} new learners in three rounds.`}
            viewBox="0 0 580 292"
          />
          <div className="q-result" aria-label={`${total} learners reached across three rounds`}>
            <strong key={bump} className="q-bump">
              {count}
            </strong>{" "}
            learners reached
          </div>
          <div className="q-math">{vals.join(" + ")} learners across three rounds</div>
          <small>An example of how mentorship can spread. Each person helps a new group once.</small>
          <button type="button" className="q-replay" onClick={() => grow(fan)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 10a8.5 8.5 0 1 1 1.2 7M4 4v6h6" />
            </svg>
            Replay animation
          </button>
        </div>
      </div>
    </section>
  )
}
