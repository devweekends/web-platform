"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import type { Project } from "./projects"
import type { Winner } from "./sky-scene"

/** The pinned opening: title first, then the three winners as the page scrolls */
export function Opening({ projects, winners, children }: { projects: Project[]; winners: Winner[]; children: ReactNode }) {
  const section = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] })

  const titleOpacity = useTransform(scrollYProgress, [0.04, 0.24], [1, 0])
  const titleScale = useTransform(scrollYProgress, [0, 0.24], [1, 1.12])
  const titleEvents = useTransform(scrollYProgress, (v) => (v > 0.2 ? "none" : "auto"))
  const podiumOpacity = useTransform(scrollYProgress, [0.66, 0.8], [0, 1])
  const podiumY = useTransform(scrollYProgress, [0.66, 0.8], [24, 0])

  useEffect(() => {
    let stop: (() => void) | undefined
    let gone = false
    // Three.js loads after the page, so the title never waits for it
    import("./sky-scene")
      .then(({ mountSky }) => {
        if (gone || !canvas.current) return
        return mountSky({
          canvas: canvas.current,
          projects,
          winners,
          progress: () => scrollYProgress.get(),
          still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
        })
      })
      .then((cleanup) => {
        if (gone) cleanup?.()
        else stop = cleanup
      })
      // No WebGL: the title still stands on its own
      .catch(() => undefined)
    return () => {
      gone = true
      stop?.()
    }
  }, [projects, winners, scrollYProgress])

  return (
    <section ref={section} className="relative h-[300svh] motion-reduce:h-auto">
      <div className="aw-ground sticky top-[112px] h-[calc(100svh-112px)] overflow-hidden motion-reduce:static">
        <canvas ref={canvas} aria-hidden="true" className="absolute inset-0 h-full w-full" />
        <motion.div
          style={still ? undefined : { opacity: titleOpacity, scale: titleScale, pointerEvents: titleEvents }}
          className="relative flex h-full flex-col items-center justify-center px-6 text-center"
        >
          {children}
        </motion.div>
        <motion.p
          aria-hidden="true"
          style={{ opacity: podiumOpacity, y: podiumY }}
          className="pointer-events-none absolute inset-x-0 aw-display top-[7%] text-center text-[clamp(38px,5vw,76px)] leading-none motion-reduce:hidden"
        >
          The three <span className="text-[#1369E6]">winners</span>
        </motion.p>
      </div>
    </section>
  )
}
