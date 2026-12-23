"use client"

import { useEffect, useRef } from "react"

import { drawGlobe } from "./ascii-globe"

const FRAME = 90

/** The character globe as a backdrop. `x`, `y` and `size` are shares of the box it fills. */
export function Globe({ x, y, size, still, className = "" }: { x: number; y: number; size: number; still?: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    const fixed = still || window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let timer = 0
    let turn = 0

    const draw = () => {
      const { clientWidth: w, clientHeight: h } = canvas
      if (!w || !h) return
      const ratio = Math.min(window.devicePixelRatio, 2)
      if (canvas.width !== Math.round(w * ratio) || canvas.height !== Math.round(h * ratio)) {
        canvas.width = Math.round(w * ratio)
        canvas.height = Math.round(h * ratio)
      }
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      drawGlobe(ctx, w, h, { x: w * x, y: h * y, r: Math.max(w, h * 0.9) * size, cell: w < 640 ? 7 : 9, turn })
    }

    const sizes = new ResizeObserver(draw)
    sizes.observe(canvas)
    const onScreen = new IntersectionObserver(([entry]) => {
      window.clearInterval(timer)
      if (fixed || !entry.isIntersecting) return
      // Typed characters look right stepping, not gliding, and it keeps the work small
      timer = window.setInterval(() => {
        turn += 0.006
        draw()
      }, FRAME)
    })
    onScreen.observe(canvas)
    return () => {
      window.clearInterval(timer)
      sizes.disconnect()
      onScreen.disconnect()
    }
  }, [x, y, size, still])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
