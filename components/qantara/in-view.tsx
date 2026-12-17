"use client"

import { useEffect, useRef, type ReactNode } from "react"

/**
 * Adds `is-in` to its element the first time it scrolls into view, so CSS can
 * play a one-off animation (a line drawing, steps appearing). Visitors who ask
 * for less motion get the finished state straight away.
 */
export function InView({
  as: Tag = "div",
  className = "",
  threshold = 0.25,
  children,
  ...rest
}: {
  as?: "div" | "section" | "ol"
  className?: string
  threshold?: number
  children: ReactNode
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in")
      return
    }
    const watch = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in")
          watch.disconnect()
        }
      },
      { threshold },
    )
    watch.observe(el)
    return () => watch.disconnect()
  }, [threshold])
  return (
    // @ts-expect-error the ref fits every tag allowed in `as`
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}
