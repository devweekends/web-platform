"use client"

import { useEffect, useRef, useState } from "react"

import { CLOTH, monthPattern } from "./cloth-pattern"
import type { QantaraCopy } from "./content"
import { motifs } from "./patterns"
import { Stitches } from "./stitches"
import { useScene } from "./use-scene"

type Copy = Pick<QantaraCopy, "month" | "months" | "loomNote" | "journeyText">

/** Six months, six tatreez motifs: opening a month sews its pattern into the cloth */
export function Curriculum({ copy }: { copy: Copy }) {
  const [month, setMonth] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  const edgeSewn = useRef(false)

  const { scene } = useScene(canvas, async (el) => {
    const { createCloth } = await import("./scenes/cloth-scene")
    edgeSewn.current = false
    return createCloth(el, { cols: CLOTH, rows: CLOTH, tones: ["#dc583f", "#f8e8c1", "#f7825d"], linen: "#173f34", speed: 13 })
  })

  useEffect(() => {
    if (!scene) return
    scene.sew(monthPattern(month, edgeSewn.current))
    edgeSewn.current = true
  }, [scene, month])

  return (
    <div className="qx-columns">
      <div className="qx-loom">
        <div className={`qx-cloth ${scene ? "is-live" : ""}`}>
          {/* The same motif as a flat drawing, until the cloth is ready or when there is no WebGL */}
          <Stitches key={month} chart={motifs[month]} cell={12} speed={6} />
          <canvas ref={canvas} aria-hidden="true" />
        </div>
        <p className="qx-small">{copy.loomNote}</p>
      </div>
      <div>
        <p>{copy.journeyText}</p>
        <ol className="qx-months">
          {copy.months.map((item, i) => (
            <li key={item.title} className={i === month ? "is-open" : ""}>
              <h3>
                <button type="button" aria-expanded={i === month} aria-controls={`month-${i + 1}`} onClick={() => setMonth(i)}>
                  <span>
                    {copy.month} {i + 1}
                  </span>
                  {item.title}
                </button>
              </h3>
              <div id={`month-${i + 1}`} className="qx-fold">
                <p>{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
