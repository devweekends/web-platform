"use client"

import { useEffect, useRef, type ReactNode } from "react"

import type { GlobeLabel } from "./scenes/globe-scene"
import { useScene } from "./use-scene"

import "./world.css"

/**
 * The globe with whatever stands in front of it (`children`). A still picture of
 * the same globe is there from the first paint and the live one fades in over
 * it, in exactly the same place.
 */
export function World({
  label,
  rotate,
  home,
  city,
  story = 0,
  eager = false,
  dark = false,
  onTurn,
  children,
}: {
  /** What the globe shows, for screen readers */
  label: string
  rotate: string
  /** The name printed next to Gaza */
  home: string
  /** The name printed next to the story's city, when the story has left Gaza */
  city?: string
  story?: number
  eager?: boolean
  /** For a dark panel: the rings and small stars around the globe turn light */
  dark?: boolean
  /** Called when the visitor turns the globe */
  onTurn?: () => void
  children: ReactNode
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const homeTag = useRef<HTMLSpanElement>(null)
  const cityTag = useRef<HTMLSpanElement>(null)
  const turned = useRef(onTurn)
  useEffect(() => {
    turned.current = onTurn
  }, [onTurn])

  const { scene, off } = useScene(canvas, async (el) => {
    const { createGlobe } = await import("./scenes/globe-scene")
    const move = (tag: HTMLSpanElement | null, at: GlobeLabel) => {
      if (!tag) return
      tag.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`
      tag.classList.toggle("is-behind", !at.visible)
    }
    return createGlobe(
      el,
      (a, b) => {
        move(homeTag.current, a)
        move(cityTag.current, b)
      },
      () => turned.current?.(),
    )
  })

  useEffect(() => scene?.setStory(story), [scene, story])

  return (
    <div className={`qw ${dark ? "is-dark" : ""} ${scene ? "is-live" : ""}`}>
      <Orbit />
      <div className="qw-globe" dir="ltr">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={off ? "/qantara/globe-routes.webp" : "/qantara/globe.webp"}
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
      {children}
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

const star = (points: number, outer: number, inner: number) =>
  Array.from({ length: points * 2 }, (_, i) => {
    const r = i % 2 ? inner : outer
    const a = (Math.PI * i) / points
    return `${(Math.sin(a) * r).toFixed(1)} ${(-Math.cos(a) * r).toFixed(1)}`
  }).join("L")
const EIGHT = `M${star(8, 9, 4.2)}Z`
const FOUR = `M${star(4, 7, 2)}Z`
const LOOSE = [
  [67, 213, 1.1],
  [620, 87, 0.8],
  [679, 342, 0.6],
  [130, 72, 0.75],
  [41, 309, 1],
  [672, 184, 1.2],
  [610, 132, 0.9],
]

/** Rings and small stars around the globe. Its centre is (360, 309) and its radius 256 in this drawing. */
function Orbit() {
  return (
    <svg className="qw-orbit" viewBox="0 0 720 660" aria-hidden="true">
      <g fill="none" stroke="#143e2e">
        <circle cx="360" cy="309" r="268" strokeOpacity=".2" />
        <circle cx="360" cy="309" r="282" strokeOpacity=".2" />
        <circle className="qw-dash" cx="360" cy="309" r="276" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 8" />
      </g>
      <g className="qw-ring">
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2 + 0.2
          const big = i % 3 === 0
          const at = `translate(${(360 + Math.cos(a) * 282).toFixed(1)} ${(309 + Math.sin(a) * 282).toFixed(1)})`
          return <path key={i} transform={at} d={big ? EIGHT : FOUR} fill={big ? "#d84428" : "#65907a"} />
        })}
      </g>
      {LOOSE.map(([x, y, s], i) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
          <path className="qw-twinkle" style={{ animationDelay: `${-i * 0.9}s` }} d={i % 2 ? FOUR : EIGHT} fill={i % 3 === 1 ? "#c84329" : "#487c60"} />
        </g>
      ))}
    </svg>
  )
}
