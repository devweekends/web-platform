"use client"

import { useEffect, useRef, useState, type RefObject } from "react"

import { useStill } from "./motion"

type SceneHandle = { setStill: (still: boolean) => void; dispose: () => void }

/** Lets the text and the still picture paint before Three.js starts working */
const whenIdle = () =>
  new Promise<void>((done) => {
    if ("requestIdleCallback" in window) window.requestIdleCallback(() => done(), { timeout: 700 })
    else setTimeout(done, 150)
  })

/**
 * Starts a 3D scene when its canvas is nearly on screen and ends it when the
 * component goes away. `load` should import() its scene, so Three.js is only
 * downloaded by visitors who get this far. `off` means there will be no scene
 * (no WebGL, or the visitor is saving data) and the still picture stays.
 */
export function useScene<T extends SceneHandle>(canvas: RefObject<HTMLCanvasElement | null>, load: (canvas: HTMLCanvasElement) => Promise<T>) {
  const still = useStill()
  const [scene, setScene] = useState<T | null>(null)
  const [off, setOff] = useState(false)
  const loader = useRef(load)

  useEffect(() => {
    const el = canvas.current
    if (!el) return
    let gone = false
    let running: T | undefined
    const start = async () => {
      try {
        if ((navigator as { connection?: { saveData?: boolean } }).connection?.saveData) throw new Error("saving data")
        await whenIdle()
        if (gone) return
        running = await loader.current(el)
        if (gone) running.dispose()
        else setScene(() => running as T)
      } catch {
        if (!gone) setOff(true)
      }
    }
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        near.disconnect()
        void start()
      },
      { rootMargin: "400px 0px" },
    )
    near.observe(el)
    return () => {
      gone = true
      near.disconnect()
      running?.dispose()
      setScene(null)
    }
  }, [canvas])

  useEffect(() => scene?.setStill(still), [scene, still])

  return { scene, off }
}
