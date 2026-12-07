'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

type HeadlineMessage = {
  label: string
  text: string
  href: string
  /** Shown instead of `text` on phones, where the bar has one line */
  shortText?: string
  /** A second link beside the message, for example the partner's own page */
  secondary?: { label: string; href: string }
  /** The bar's colour while this message shows. Dev Weekends' own news is black; a partner can bring its colour. */
  tone?: 'dark' | 'qantara'
}

/** Where the application form for mentorship and EdoraX early access lives */
const APPLY_URL = 'https://app.pathment.me/w/devweekends/apply/la5lIlV1A8Q9'

// Add an entry here to show a banner. Leave the array empty to hide the bar.
// Past entries, for reference:
//   { label: 'DSOC', text: 'DSOC 2026 applications are open now. Start your open source journey today.', href: '/dsoc' }
//   { label: 'Fellowship', text: 'Fellowship 2026 applications are now closed. See what comes next and how to stay involved.', href: '/blog/fellowship-2026-next-steps' }
const messages: HeadlineMessage[] = [
  {
    label: 'Live now',
    text: 'Qantara, the Palestinian AI Fellowship, is live. Applications are open. We are proud to be a partner.',
    shortText: 'Qantara is live. Apply now!',
    href: '/qantara',
    secondary: { label: 'Apply', href: 'https://empactus.org.uk/qantara-the-palestinian-ai-fellowship/' },
    tone: 'qantara',
  },
  {
    label: 'New',
    text: 'Get early access to EdoraX: guided courses and hands-on labs, free for Dev Weekends learners.',
    shortText: 'Early access to EdoraX',
    href: '/blog/edorax-early-access',
    secondary: { label: 'Apply', href: APPLY_URL },
  },
  {
    label: 'Now open',
    text: '500 new mentorship seats are open. Apply before all 500 spots are filled.',
    shortText: '500 mentorship seats are open',
    href: '/blog/500-mentorship-seats',
    secondary: { label: 'Apply', href: APPLY_URL },
  },
]

/** Seconds a message stays before the next one slides in */
const ROTATE_EVERY_MS = 6000

/** One banner message: the main link, and an optional second link beside it */
function Row({ message, animation }: { message: HeadlineMessage; animation: string }) {
  return (
    <div
      className="dw-headline-row absolute inset-x-4 flex items-center justify-center gap-3"
      style={{ animation: `${animation} 650ms ease-out both` }}
    >
      <Link href={message.href} className="flex items-center justify-center gap-2">
        <span
          className={`whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 uppercase text-[10px] sm:text-[11px] font-bold tracking-[0.16em] shadow-sm ${message.tone === 'qantara' ? 'text-[#0A4A1D]' : 'text-[#0A0A0A]'} ${message.secondary ? 'hidden sm:inline-block' : ''}`}
        >
          {message.label}
        </span>
        <span className="hidden lg:inline">{message.text}</span>
        <span className="whitespace-nowrap lg:hidden">{message.shortText ?? message.text}</span>
      </Link>
      {message.secondary && (
        <a
          href={message.secondary.href}
          target="_blank"
          rel="noopener"
          className="whitespace-nowrap font-bold underline underline-offset-4 decoration-white/60 hover:decoration-white"
        >
          {message.secondary.label} <span aria-hidden="true">↗</span>
        </a>
      )}
    </div>
  )
}

export function HeadlineBar() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null)
  // While someone is pointing at the bar or has a link in it focused, it stays put
  const paused = useRef(false)

  useEffect(() => {
    if (messages.length < 2) return
    let settle = 0
    const interval = window.setInterval(() => {
      if (paused.current || document.hidden) return
      setActiveIndex((current) => {
        setLeavingIndex(current)
        return (current + 1) % messages.length
      })
      window.clearTimeout(settle)
      settle = window.setTimeout(() => setLeavingIndex(null), 650)
    }, ROTATE_EVERY_MS)

    return () => {
      window.clearInterval(interval)
      window.clearTimeout(settle)
    }
  }, [])

  if (messages.length === 0) return null

  const activeMessage = messages[activeIndex]
  const leavingMessage = leavingIndex !== null ? messages[leavingIndex] : null
  // Every message arrives from the right and leaves to the left, like a ticker
  const enteringAnimation = 'headlineEnterFromRight'
  const leavingAnimation = 'headlineExitToLeft'

  return (
    <div
      className="relative w-full border-b border-white/20 bg-[#0A0A0A] text-white"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      {/* The bar is black. A partner's colour fades in over it while that partner's message shows. */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 bg-[linear-gradient(135deg,#0a4a1d_0%,#007622_100%)] transition-opacity duration-500 ${
          activeMessage.tone === 'qantara' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-10 items-center justify-center overflow-hidden py-2 text-center text-[11px] sm:text-sm font-semibold tracking-wide">
          {leavingMessage && (
            <Row key={`leaving-${leavingIndex}`} message={leavingMessage} animation={leavingAnimation} />
          )}

          <Row key={`active-${activeIndex}`} message={activeMessage} animation={enteringAnimation} />
        </div>
      </div>
      <style jsx global>{`
        /* No sliding for visitors who ask for less motion: the message just changes */
        @media (prefers-reduced-motion: reduce) {
          .dw-headline-row {
            animation: none !important;
          }
        }

        @keyframes headlineEnterFromLeft {
          from {
            transform: translateX(-120%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes headlineEnterFromRight {
          from {
            transform: translateX(120%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes headlineExitToRight {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(120%);
            opacity: 0;
          }
        }

        @keyframes headlineExitToLeft {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(-120%);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  )
}
