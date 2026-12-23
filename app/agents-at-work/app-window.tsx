"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import { Globe } from "./globe"

/** A winner's app over the character globe, rising into place and running off the bottom edge */
export function AppWindow({ src, alt, sizes, className }: { src: string; alt: string; sizes: string; className: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const still = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const y = useTransform(scrollYProgress, [0, 0.5, 1], ["22%", "0%", "-5%"])

  return (
    <div ref={ref} className={`aw-ground relative overflow-hidden rounded-xl px-[8%] pt-[8%] ${className}`}>
      <Globe x={0.86} y={0.8} size={0.5} still className="opacity-60" />
      <motion.div style={still ? undefined : { y }} className="relative overflow-hidden rounded-lg shadow-[0_0_0_1px_rgba(28,44,84,0.12),0_30px_60px_-20px_rgba(28,44,84,0.35)]">
        <Image src={src} alt={alt} width={1600} height={1000} sizes={sizes} className="block h-auto w-full" />
      </motion.div>
    </div>
  )
}
