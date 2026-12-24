"use client"

import { useEffect, useRef, useState } from "react"

import type { CoastLayer } from "./art/coast"
import { useStill } from "./motion"

type Art = { defs: string; layers: CoastLayer[] }

/**
 * The Palestinian coast behind "What would you build?". Every layer is its own element,
 * so moving one only slides a picture that is already painted. The drawing is
 * made in the browser when the visitor gets close, because as a file it would
 * be over 500 KB.
 */
export function Coast() {
  const root = useRef<HTMLDivElement>(null)
  const [art, setArt] = useState<Art | null>(null)
  const [narrow, setNarrow] = useState(false)
  const still = useStill()

  useEffect(() => {
    const el = root.current
    if (!el) return
    let gone = false
    const media = window.matchMedia("(max-width: 860px)")
    const fit = () => setNarrow(media.matches)
    fit()
    media.addEventListener("change", fit)
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        import("./art/coast").then(({ drawCoast }) => !gone && setArt(drawCoast())).catch(() => undefined)
      },
      { rootMargin: "900px 0px" },
    )
    near.observe(el)
    return () => {
      gone = true
      media.removeEventListener("change", fit)
      near.disconnect()
    }
  }, [])

  useEffect(() => {
    const el = root.current
    if (!el || !art) return
    const layer = (name: string) => el.querySelector<SVGElement>(`[data-layer="${name}"]`)
    const parts = Object.fromEntries(["sun", "clouds", "town", "viaduct", "swifts", "near", "sails"].map((name) => [name, layer(name)]))
    const birds = [...el.querySelectorAll(".qc-bird")]
    if (still) {
      Object.values(parts).forEach((part) => part?.style.removeProperty("transform"))
      return
    }
    const target = { x: 0, y: 0 }
    const at = { x: 0, y: 0 }
    let frame = 0
    let scroll = 0
    let width = 1
    const move = (name: string, x: number, y: number) => {
      const part = parts[name]
      if (part) part.style.transform = `translate3d(${(x * width).toFixed(2)}px, ${(y * width).toFixed(2)}px, 0)`
    }
    const measure = () => {
      const box = el.getBoundingClientRect()
      scroll = Math.max(0, Math.min(1, -box.top / window.innerHeight))
      // The drawing's units in pixels
      width = Math.max(box.width / 1440, 0.5)
    }
    const loop = (now: number) => {
      const t = now / 1000
      at.x += (target.x - at.x) * 0.06
      at.y += (target.y - at.y) * 0.06
      move("sun", -6 * at.x, 60 * scroll + 4 * Math.sin(0.46 * t))
      move("clouds", 40 * Math.sin(0.16 * t), 35 * scroll)
      move("town", 7 * at.x, 5 * at.y + 19 * scroll)
      move("viaduct", -4 * at.x, -4 * at.y + 10 * scroll)
      move("swifts", 55 * Math.sin(0.24 * t) + 15 * at.x, 18 * Math.cos(0.4 * t) + 37 * scroll)
      move("near", -18 * at.x, -8 * at.y)
      move("sails", -34 * Math.sin(0.24 * t), 2 * Math.cos(2 * t))
      birds.forEach((bird, i) => {
        const glide = `translate(${12 * Math.sin(0.36 * t + 7 * i)} ${13 * Math.sin(0.54 * t + i)})`
        bird.setAttribute("transform", `${glide} rotate(${16 * Math.cos(0.65 * t + i)}) scale(1 ${0.7 + 0.42 * Math.sin(5 * t + i)})`)
      })
      frame = requestAnimationFrame(loop)
    }
    const point = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      target.x = e.clientX / window.innerWidth - 0.5
      target.y = e.clientY / window.innerHeight - 0.5
    }
    const watch = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame)
      if (!entry.isIntersecting) return
      measure()
      frame = requestAnimationFrame(loop)
    })
    watch.observe(el)
    window.addEventListener("scroll", measure, { passive: true })
    window.addEventListener("resize", measure)
    window.addEventListener("pointermove", point, { passive: true })
    return () => {
      cancelAnimationFrame(frame)
      watch.disconnect()
      window.removeEventListener("scroll", measure)
      window.removeEventListener("resize", measure)
      window.removeEventListener("pointermove", point)
    }
  }, [art, still])

  return (
    <div ref={root} className={`qx-vista ${art ? "is-drawn" : ""}`} dir="ltr" aria-hidden="true">
      {art && (
        <>
          <svg width="0" height="0" dangerouslySetInnerHTML={{ __html: art.defs }} />
          {art.layers
            .filter((layer) => !(narrow && layer.name === "fader"))
            .map((layer) => (
              <svg
                key={layer.name}
                data-layer={layer.name}
                viewBox={narrow ? "674 43 766 677" : "0 0 1440 720"}
                preserveAspectRatio="xMaxYMax slice"
                dangerouslySetInnerHTML={{ __html: layer.svg }}
              />
            ))}
        </>
      )}
    </div>
  )
}
