"use client"

import { useEffect, useRef } from "react"

import type { Chart } from "./patterns"

const THREAD: Record<string, string> = {
  r: "var(--q-red)",
  g: "var(--q-green)",
  c: "var(--q-cream)",
  k: "var(--q-ink)",
}

/**
 * A cross-stitch chart drawn as SVG. Each stitch is two threads. It sews the
 * way tatreez is worked: along a row it lays every "/" half stitch, then comes
 * back crossing each one with "\", then moves to the next row. The chart sews
 * itself in once, on load or when it scrolls into view. On load it needs no
 * JavaScript, so it shows even while the page script is still downloading.
 */
export function Stitches({
  chart,
  cell = 12,
  speed = 14,
  start = "view",
  delay = 0,
  className = "",
  label,
}: {
  chart: Chart
  /** Size of one grid square in SVG units */
  cell?: number
  /** Milliseconds between half stitches */
  speed?: number
  /** Sew on page load or when scrolled into view */
  start?: "load" | "view"
  /** Wait before the first stitch, in milliseconds */
  delay?: number
  className?: string
  /** What the chart shows, for screen readers. Leave out when it is decoration. */
  label?: string
}) {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    // Charts that sew on load start from CSS alone (see the class below), so a slow script never leaves them blank
    if (start === "load") return
    const watch = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          svg.classList.add("is-sewn")
          watch.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    watch.observe(svg)
    return () => watch.disconnect()
  }, [start])

  const pad = cell * 0.2
  const threads: React.ReactNode[] = []
  let t = delay
  chart.forEach((row, y) => {
    const cells = row
      .split("")
      .map((ch, x) => [ch, x] as const)
      .filter(([ch]) => ch !== ".")
    // Out along the row with "/" ...
    cells.forEach(([ch, x]) => {
      const x0 = x * cell + pad
      const x1 = (x + 1) * cell - pad
      const y0 = y * cell + pad
      const y1 = (y + 1) * cell - pad
      threads.push(
        <path key={`a${x}-${y}`} d={`M${x0} ${y1}L${x1} ${y0}`} stroke={THREAD[ch]} pathLength={1} style={{ ["--d" as string]: `${t}ms` }} />,
      )
      t += speed
    })
    // ... and back along it with "\"
    ;[...cells].reverse().forEach(([ch, x]) => {
      const x0 = x * cell + pad
      const x1 = (x + 1) * cell - pad
      const y0 = y * cell + pad
      const y1 = (y + 1) * cell - pad
      threads.push(
        <path key={`b${x}-${y}`} d={`M${x0} ${y0}L${x1} ${y1}`} stroke={THREAD[ch]} pathLength={1} style={{ ["--d" as string]: `${t}ms` }} />,
      )
      t += speed
    })
  })

  const width = Math.max(...chart.map((r) => r.length)) * cell
  const height = chart.length * cell

  return (
    <svg
      ref={ref}
      className={`q-stitch ${start === "load" ? "is-sewn " : ""}${className}`}
      viewBox={`0 0 ${width} ${height}`}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      style={{ ["--sw" as string]: cell * 0.2 }}
    >
      {threads}
    </svg>
  )
}
