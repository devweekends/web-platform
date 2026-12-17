"use client"

import { useEffect, useRef } from "react"

type Pt = [number, number]

const cubic = (a: Pt, b: Pt, c: Pt, d: Pt, t: number): Pt => {
  const u = 1 - t
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ]
}

/**
 * A running stitch along a curve: short dashes of thread that appear one after
 * another, as if someone is sewing the line while you watch. Used for the arch
 * of the bridge. Three cross stitches wait on the far side.
 */
export function BridgeArch() {
  const ref = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = ref.current
    if (!svg) return
    const watch = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          svg.classList.add("is-sewn")
          watch.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    watch.observe(svg)
    return () => watch.disconnect()
  }, [])

  const a: Pt = [40, 196]
  const b: Pt = [300, -60]
  const c: Pt = [740, -60]
  const d: Pt = [1000, 196]
  const count = 46
  const stitches = Array.from({ length: count }, (_, i) => {
    const p = cubic(a, b, c, d, i / count)
    const q = cubic(a, b, c, d, (i + 0.55) / count)
    return <path key={i} d={`M${p[0].toFixed(1)} ${p[1].toFixed(1)}L${q[0].toFixed(1)} ${q[1].toFixed(1)}`} pathLength={1} style={{ ["--d" as string]: `${i * 42}ms` }} />
  })
  const after = count * 42 + 150
  const people = [1060, 1104, 1148].map((x, i) => {
    const s = 13
    return (
      <g key={x} className="q-person" style={{ ["--d" as string]: `${after + i * 220}ms` }}>
        <path d={`M${x} ${190 - s}l${s} ${-s}`} pathLength={1} />
        <path d={`M${x} ${190 - 2 * s}l${s} ${s}`} pathLength={1} />
      </g>
    )
  })

  return (
    <svg ref={ref} className="q-arch" viewBox="0 0 1200 200" aria-hidden="true">
      <path className="q-ground" d="M0 196H1200" />
      <g className="q-run">{stitches}</g>
      {people}
    </svg>
  )
}
