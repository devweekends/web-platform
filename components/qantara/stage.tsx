"use client"

import { useState, type ReactNode } from "react"

import type { QantaraCopy } from "./content"
import { World } from "./world"

/**
 * The globe behind the bridge, and under it the story of one project. Choosing
 * a city turns the globe there and lights the route from Gaza.
 */
export function Stage({
  copy: t,
  eager,
  withStory,
  intro,
  bridge,
}: {
  copy: Pick<QantaraCopy, "globe" | "rotate" | "stories" | "storyKicker" | "storyNote">
  eager?: boolean
  withStory?: boolean
  intro: ReactNode
  bridge: ReactNode
}) {
  const [story, setStory] = useState(0)
  return (
    <>
      <div className="mt-8 grid items-end gap-10 sm:mt-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-12">
        {intro}
        <World eager={eager} label={t.globe} rotate={t.rotate} home={t.stories[0].city} city={t.stories[story].city} story={story} />
      </div>
      {bridge}
      {withStory && (
        <div className="mt-12 sm:mt-16">
          <h2 className="text-2xl font-semibold tracking-[-0.025em]">{t.storyKicker}</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            {t.stories.map((item, i) => (
              <button
                key={item.city}
                type="button"
                aria-pressed={i === story}
                onClick={() => setStory(i)}
                className={`rounded-[20px] border p-6 text-start transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-white ${
                  i === story ? "border-white bg-white text-[#0A0A0A]" : "border-[#3D3D3D] text-white hover:bg-white/10"
                }`}
              >
                <span className="block text-xl font-semibold tracking-[-0.02em]">{item.city}</span>
                <span className={`mt-2 block text-base leading-[1.6] ${i === story ? "text-[#404040]" : "text-[#C7C7C7]"}`}>{item.text}</span>
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#A3A3A3]">{t.storyNote}</p>
        </div>
      )}
    </>
  )
}
