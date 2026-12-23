"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react"

import { SmartLink } from "@/components/home/smart-link"

import type { Project } from "./projects"

const WIDTH = 340

/**
 * Every project by name. On a desktop, pointing at a name shows what it is
 * beside it; on smaller screens each name carries its description.
 */
export function ProjectIndex({ projects }: { projects: Project[] }) {
  const [shown, setShown] = useState<Project | null>(null)
  const [above, setAbove] = useState(false)
  const still = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { duration: 0.35, bounce: 0 }
  const sx = useSpring(x, spring)
  const sy = useSpring(y, spring)

  // The card hangs under the name being pointed at, or above it near the foot of the screen
  const point = (project: Project, event: React.PointerEvent) => {
    if (event.pointerType !== "mouse") return
    const name = event.currentTarget.getBoundingClientRect()
    const height = project.image ? 300 : 120
    const over = name.bottom + height > window.innerHeight
    const left = Math.min(Math.max(name.left + name.width / 2 - WIDTH / 2, 16), document.documentElement.clientWidth - WIDTH - 16)
    const top = over ? name.top : name.bottom
    x.set(left)
    y.set(top)
    // Appear in place, rather than flying in from the last name
    if (!shown || still || over !== above) {
      sx.jump(left)
      sy.jump(top)
    }
    setAbove(over)
    setShown(project)
  }

  // The card is fixed to the screen, so it can't follow a name that scrolls away
  useEffect(() => {
    if (!shown) return
    const hide = () => setShown(null)
    window.addEventListener("scroll", hide, { passive: true })
    return () => window.removeEventListener("scroll", hide)
  }, [shown])

  return (
    <div onPointerLeave={() => setShown(null)}>
      <ul className="aw-index grid gap-x-10 sm:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center lg:gap-x-9 lg:gap-y-0">
        {projects.map((project) => (
          <li key={project.repo} className="border-t border-black/10 lg:border-0">
            <SmartLink
              href={project.repo}
              onPointerEnter={(event) => point(project, event)}
              className="block py-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1369E6] lg:py-2"
            >
              <span className="aw-display block text-[28px] leading-[1.2] lg:text-[clamp(30px,2.8vw,42px)]">{project.name}</span>
              <span className="mt-1 block text-base leading-[1.5] text-[#5A5D64] lg:sr-only">{project.about}</span>
            </SmartLink>
          </li>
        ))}
      </ul>

      <motion.div aria-hidden="true" style={{ x: sx, y: sy, width: WIDTH }} className="pointer-events-none fixed left-0 top-0 z-40 hidden lg:block">
        <AnimatePresence>
          {shown && (
            <motion.div
              key={shown.repo}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.12 } }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className={`absolute inset-x-0 overflow-hidden rounded-lg bg-white ${above ? "bottom-1 origin-bottom" : "top-1 origin-top"} shadow-[0_0_0_1px_rgba(28,44,84,0.1),0_24px_50px_-16px_rgba(28,44,84,0.35)]`}
            >
              {shown.image && <Image src={shown.image} alt="" width={680} height={425} className="block aspect-[16/10] w-full object-cover object-top" />}
              <p className={`px-5 py-4 text-[17px] leading-[1.45] ${shown.image ? "" : "aw-ground py-8"}`}>{shown.about}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
