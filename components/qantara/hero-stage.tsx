"use client"

import { useState, type ReactNode } from "react"

import type { QantaraCopy } from "./content"
import { World } from "./world"

type Copy = Pick<QantaraCopy, "globe" | "rotate" | "stories" | "storyKicker" | "storyNote">

/**
 * The globe and the three-part story under it. The story moves on by itself
 * every seven seconds until the visitor picks a city or turns the globe. The timer is the CSS
 * progress line, so pausing motion or pointing at the story pauses it too.
 */
export function HeroStage({ copy, intro, fellows }: { copy: Copy; intro: ReactNode; fellows: ReactNode }) {
  const [story, setStory] = useState(0)
  const [picked, setPicked] = useState(false)

  return (
    <>
      <div className="qx-shell qx-opener">
        {intro}
        <World eager label={copy.globe} rotate={copy.rotate} home={copy.stories[0].city} city={copy.stories[story].city} story={story} onTurn={() => setPicked(true)}>
          {fellows}
        </World>
      </div>
      <div className="qx-shell qx-scenario">
        <h2 className="qx-kicker">{copy.storyKicker}</h2>
        <div className={`qx-stories ${picked ? "is-picked" : ""}`}>
          {copy.stories.map((item, i) => (
            <button
              key={item.city}
              type="button"
              aria-pressed={i === story}
              onClick={() => {
                setPicked(true)
                setStory(i)
              }}
            >
              <span className="qx-progress" onAnimationEnd={() => setStory((i + 1) % copy.stories.length)} />
              <b>{item.city}</b>
              <span className="qx-storyText">{item.text}</span>
            </button>
          ))}
        </div>
        <p className="qx-small">{copy.storyNote}</p>
      </div>
    </>
  )
}
