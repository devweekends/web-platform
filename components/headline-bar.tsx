'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'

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

/** Where the application form for mentorship and Edorax early access lives */
const APPLY_URL = 'https://app.pathment.me/w/devweekends/apply/la5lIlV1A8Q9'

// Add an entry here to show a banner. Leave the array empty to hide the bar.
// With two or more entries the bar rotates and shows dots and arrows.
// Past entries, for reference:
//   { label: 'DSOC', text: 'DSOC 2026 applications are open now. Start your open source journey today.', href: '/dsoc' }
//   { label: 'Fellowship', text: 'Fellowship 2026 applications are now closed. See what comes next and how to stay involved.', href: '/blog/fellowship-2026-next-steps' }
const messages: HeadlineMessage[] = [
  {
    label: 'Now open',
    text: '500 free mentorship seats are open. Apply before all 500 spots are filled.',
    shortText: '500 free mentorship seats',
    href: '/blog/500-mentorship-seats',
    secondary: { label: 'Apply', href: APPLY_URL },
  },
  {
    label: 'New',
    text: 'Get early access to Edorax: guided courses and hands-on labs, free for Dev Weekends learners.',
    shortText: 'Early access to Edorax',
    href: '/blog/edorax-early-access',
    secondary: { label: 'Apply', href: APPLY_URL },
  },
  {
    label: 'Update',
    text: 'Qantara, the Palestinian AI Fellowship: selection is under way. We are proud to be a partner.',
    shortText: 'Qantara: selection is under way',
    href: '/qantara',
    tone: 'qantara',
  },
]

/** How long a message stays before the next one slides in */
const ROTATE_EVERY_MS = 6000
/** How long the slide between two messages takes */
const SLIDE_MS = 650

type Direction = 'next' | 'prev'

/** What is showing, what is sliding out, and which way. `epoch` changes on every move or click, which restarts the timer. */
type State = { active: number; leaving: number | null; direction: Direction; epoch: number }

/** One banner message: the main link, and an optional second link beside it */
function Row({
  message,
  animation,
  leaving = false,
  wide,
}: {
  message: HeadlineMessage
  animation: string
  leaving?: boolean
  /** Show the long text from this width up: wider than usual when controls take room beside it */
  wide: boolean
}) {
  return (
    <div
      // A message on its way out is not read and cannot be tabbed to
      aria-hidden={leaving || undefined}
      inert={leaving || undefined}
      className="dw-headline-row absolute inset-x-6 flex items-center justify-center gap-3 sm:inset-x-4"
      style={{ animation: `${animation} ${SLIDE_MS}ms ease-out both` }}
    >
      <Link href={message.href} className="flex items-center justify-center gap-2">
        <span
          className={`whitespace-nowrap rounded-full bg-white px-2.5 py-0.5 uppercase text-[10px] sm:text-[11px] font-bold tracking-[0.16em] shadow-sm ${message.tone === 'qantara' ? 'text-[#0A4A1D]' : 'text-[#0A0A0A]'} ${message.secondary ? 'hidden sm:inline-block' : ''}`}
        >
          {message.label}
        </span>
        <span className={wide ? 'hidden xl:inline' : 'hidden lg:inline'}>{message.text}</span>
        <span className={`whitespace-nowrap ${wide ? 'xl:hidden' : 'lg:hidden'}`}>{message.shortText ?? message.text}</span>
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

const focusRing = 'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white'

export function HeadlineBar() {
  const count = messages.length
  const many = count > 1
  const [state, setState] = useState<State>({ active: 0, leaving: null, direction: 'next', epoch: 0 })
  // Two separate reasons to hold still, so ending one does not end the other
  const [hovering, setHovering] = useState(false)
  const [focused, setFocused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  /** Set by the pause button, and stays until the visitor presses play */
  const [paused, setPaused] = useState(false)

  const go = useCallback(
    (target: number, direction: Direction) => {
      setState((s) =>
        target === s.active
          ? { ...s, epoch: s.epoch + 1 }
          : { active: target, leaving: s.active, direction, epoch: s.epoch + 1 }
      )
    },
    []
  )
  const next = useCallback(() => setState((s) => ({ active: (s.active + 1) % count, leaving: s.active, direction: 'next', epoch: s.epoch + 1 })), [count])
  const previous = useCallback(
    () => setState((s) => ({ active: (s.active - 1 + count) % count, leaving: s.active, direction: 'prev', epoch: s.epoch + 1 })),
    [count]
  )

  // Read in the browser, so the server's HTML is the same for everyone
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  // The slide-out row goes away once it has left
  useEffect(() => {
    if (state.leaving === null) return
    const done = window.setTimeout(() => setState((s) => (s.epoch === state.epoch ? { ...s, leaving: null } : s)), SLIDE_MS)
    return () => window.clearTimeout(done)
  }, [state.epoch, state.leaving])

  // Rotation: one timer per message. Any move or click changes `epoch`, so the
  // countdown starts again. It never runs while the bar is held, the tab is in
  // the background, or the visitor has asked for less motion.
  useEffect(() => {
    if (!many || paused || hovering || focused || reducedMotion) return
    const timer = window.setTimeout(() => {
      if (document.hidden) setState((s) => ({ ...s, epoch: s.epoch + 1 }))
      else next()
    }, ROTATE_EVERY_MS)
    return () => window.clearTimeout(timer)
  }, [many, paused, hovering, focused, reducedMotion, state.epoch, next])

  if (count === 0) return null

  const activeMessage = messages[state.active]
  const leavingMessage = state.leaving !== null ? messages[state.leaving] : null
  const enteringAnimation = state.direction === 'next' ? 'headlineEnterFromRight' : 'headlineEnterFromLeft'
  const leavingAnimation = state.direction === 'next' ? 'headlineExitToLeft' : 'headlineExitToRight'

  return (
    <div
      role={many ? 'region' : undefined}
      aria-roledescription={many ? 'carousel' : undefined}
      aria-label={many ? 'Announcements' : undefined}
      className="relative w-full border-b border-white/20 bg-[#0A0A0A] text-white"
      // Only a real mouse holds the bar: on a phone a tap would "hover" until the next tap
      onPointerEnter={(event) => event.pointerType === 'mouse' && setHovering(true)}
      onPointerLeave={() => setHovering(false)}
      // Only keyboard focus holds it, not a tap that leaves a button focused
      onFocus={(event) => event.target.matches(':focus-visible') && setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false)
      }}
    >
      {/* The bar is black. A partner's colour fades in over it while that partner's message shows. */}
      <div
        aria-hidden="true"
        className={`dw-headline-tone absolute inset-0 bg-[linear-gradient(135deg,#0a4a1d_0%,#007622_100%)] transition-opacity duration-500 ${
          activeMessage.tone === 'qantara' ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative flex min-h-11 items-center justify-center overflow-hidden py-2 text-center text-[13px] sm:text-sm font-semibold tracking-wide">
          {leavingMessage && (
            <Row
              key={`leaving-${state.leaving}`}
              message={leavingMessage}
              animation={leavingAnimation}
              leaving
              wide={many}
            />
          )}

          <Row key={`active-${state.active}`} message={activeMessage} animation={enteringAnimation} wide={many} />
        </div>
      </div>

      {many && (
        <>
          <button
            type="button"
            aria-label="Previous announcement"
            onClick={previous}
            className={`dw-headline-control absolute inset-y-0 left-0 z-10 flex w-10 items-center justify-center text-white/80 transition-colors hover:text-white ${focusRing}`}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          {/* From small screens up: the dots are buttons, beside the next arrow */}
          <div className="absolute inset-y-0 right-0 z-10 flex items-center">
            {!reducedMotion && (
              <button
                type="button"
                aria-label={paused ? 'Play announcements' : 'Pause announcements'}
                onClick={() => setPaused((p) => !p)}
                className={`dw-headline-control hidden h-full w-8 items-center justify-center text-white/80 transition-colors hover:text-white sm:flex ${focusRing}`}
              >
                {paused ? <Play className="h-3.5 w-3.5" aria-hidden="true" /> : <Pause className="h-3.5 w-3.5" aria-hidden="true" />}
              </button>
            )}
            <div role="group" aria-label="Choose an announcement" className="hidden items-center sm:flex">
              {messages.map((message, index) => (
                <button
                  key={message.href}
                  type="button"
                  aria-label={`Announcement ${index + 1} of ${count}: ${message.shortText ?? message.label}`}
                  aria-current={index === state.active ? 'true' : undefined}
                  onClick={() => go(index, index > state.active ? 'next' : 'prev')}
                  className={`dw-headline-dot flex h-10 w-6 items-center justify-center ${focusRing}`}
                >
                  <span
                    aria-hidden="true"
                    className={`block h-1.5 rounded-full bg-white transition-all duration-300 ${
                      index === state.active ? 'w-4' : 'w-1.5 opacity-45'
                    }`}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              aria-label="Next announcement"
              onClick={() => next()}
              className={`dw-headline-control flex h-full w-10 items-center justify-center text-white/80 transition-colors hover:text-white ${focusRing}`}
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* On phones there is no room beside the text for dots that are big enough to tap, so they only show where you are. The arrows do the moving. */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[2px] flex justify-center gap-1.5 sm:hidden">
            {messages.map((message, index) => (
              <span
                key={message.href}
                className={`block h-1.5 rounded-full bg-white transition-all duration-300 ${index === state.active ? 'w-4' : 'w-1.5 opacity-60'}`}
              />
            ))}
          </div>
        </>
      )}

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
