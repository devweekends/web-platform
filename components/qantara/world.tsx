"use client"

import { useRef } from "react"

import type { GlobeLabel } from "./scenes/globe-scene"
import { useScene } from "./use-scene"

/**
 * The globe, standing behind the bridge. A still picture of the same globe is
 * there from the first paint and the live one fades in over it, in exactly the
 * same place.
 */
export function World({
  label,
  rotate,
  home,
  eager = false,
}: {
  /** What the globe shows, for screen readers */
  label: string
  rotate: string
  /** The name printed next to Gaza */
  home: string
  eager?: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const tag = useRef<HTMLSpanElement>(null)

  const scene = useScene(canvas, async (el) => {
    const { createGlobe } = await import("./scenes/globe-scene")
    return createGlobe(el, (at: GlobeLabel) => {
      if (!tag.current) return
      tag.current.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`
      tag.current.classList.toggle("is-behind", !at.visible)
    })
  })

  return (
    <div className={`qw ${scene ? "is-live" : ""}`}>
      <div className="qw-globe" dir="ltr">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/qantara/globe-mono.webp"
          alt=""
          width={1000}
          height={1000}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
        />
        <canvas ref={canvas} role="img" aria-label={label} />
        <span ref={tag} className="qw-tag" aria-hidden="true">
          <b>{home}</b>
        </span>
      </div>
      {scene && (
        <button type="button" className="qx-round qw-rotate" onClick={() => scene.rotate()} aria-label={rotate} title={rotate}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="7.7" />
            <path d="M3 9c-6 5 4 7 13 5 5-1 9-4 5-6m-5 4v2.6l2 1.4" />
          </svg>
        </button>
      )}
    </div>
  )
}
