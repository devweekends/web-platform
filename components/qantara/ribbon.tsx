"use client"

import { useRef } from "react"

import { RIBBON_ROWS, ribbonPattern } from "./cloth-pattern"
import { useScene } from "./use-scene"

import "./world.css"

/** A tatreez border across the homepage panel, sewn in thread from the middle outwards */
export function Ribbon() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const { scene } = useScene(canvas, async (el) => {
    const { createCloth } = await import("./scenes/cloth-scene")
    // As many stitches as this width needs at this height, and some more so the ends stay out of sight
    const cols = Math.round((el.clientWidth / el.clientHeight) * (RIBBON_ROWS + 3)) + 24
    const cloth = createCloth(el, { cols, rows: RIBBON_ROWS, tones: ["#f8e8c1", "#ff8a66", "#ffcf85"], speed: cols / 6, swell: 0.5 })
    cloth.sew(ribbonPattern(cols))
    return cloth
  })
  return (
    <div className={`qw-ribbon ${scene ? "is-live" : ""}`} aria-hidden="true">
      <div className="qx-border" />
      <canvas ref={canvas} />
    </div>
  )
}
