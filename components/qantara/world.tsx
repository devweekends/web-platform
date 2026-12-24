"use client"

import { useEffect, useRef } from "react"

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
  city,
  story = 0,
  eager = false,
}: {
  /** What the globe shows, for screen readers */
  label: string
  rotate: string
  /** The name printed next to Gaza */
  home: string
  /** The name printed next to the story's city, when the story has left Gaza */
  city: string
  story?: number
  eager?: boolean
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const homeTag = useRef<HTMLSpanElement>(null)
  const cityTag = useRef<HTMLSpanElement>(null)

  const { scene, off } = useScene(canvas, async (el) => {
    const { createGlobe } = await import("./scenes/globe-scene")
    const move = (tag: HTMLSpanElement | null, at: GlobeLabel) => {
      if (!tag) return
      tag.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`
      tag.classList.toggle("is-behind", !at.visible)
    }
    return createGlobe(el, (a, b) => {
      move(homeTag.current, a)
      move(cityTag.current, b)
    })
  })

  useEffect(() => scene?.setStory(story), [scene, story])

  return (
    <div className={`qw ${scene ? "is-live" : ""}`}>
      <div className="qw-globe" dir="ltr">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={off ? "/qantara/globe-routes-mono.webp" : "/qantara/globe-mono.webp"}
          alt=""
          width={1000}
          height={1000}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
        />
        <canvas ref={canvas} role="img" aria-label={label} />
        <span ref={homeTag} className="qw-tag is-home" aria-hidden="true">
          <b>{home}</b>
        </span>
        <span ref={cityTag} className={`qw-tag ${story ? "" : "is-off"}`} aria-hidden="true">
          <b>{city}</b>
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
