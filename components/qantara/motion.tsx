"use client"

import { useSyncExternalStore, type ReactNode } from "react"

/**
 * One switch for everything that moves on the Qantara page. It starts from the
 * visitor's reduced motion setting, and the button in the page can change it
 * either way for this visit.
 */
let choice: "still" | "moving" | undefined
const listeners = new Set<() => void>()
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)")

function subscribe(listener: () => void) {
  const media = reduced()
  listeners.add(listener)
  media.addEventListener("change", listener)
  return () => {
    listeners.delete(listener)
    media.removeEventListener("change", listener)
  }
}

export const useStill = () =>
  useSyncExternalStore(
    subscribe,
    () => (choice ? choice === "still" : reduced().matches),
    () => false,
  )

const useChoice = () =>
  useSyncExternalStore(
    subscribe,
    () => choice,
    () => undefined,
  )

/** Wraps the page, so the CSS animations follow the same switch as the canvases */
export function MotionRoot({ className, lang, dir, children }: { className: string; lang?: string; dir?: string; children: ReactNode }) {
  const picked = useChoice()
  return (
    <div className={`${className} ${picked ? `is-${picked}` : ""}`} lang={lang} dir={dir}>
      {children}
    </div>
  )
}

export function MotionButton({ pause, play }: { pause: string; play: string }) {
  const still = useStill()
  const toggle = () => {
    choice = still ? "moving" : "still"
    listeners.forEach((listener) => listener())
  }
  return (
    <button type="button" className="qx-round" onClick={toggle} aria-label={still ? play : pause} title={still ? play : pause}>
      <svg viewBox="0 0 16 16" aria-hidden="true">
        {still ? <path d="M4 2 14 8 4 14Z" fill="currentColor" /> : <path d="M5 2V14M11 2V14" stroke="currentColor" strokeWidth="2" />}
      </svg>
    </button>
  )
}
