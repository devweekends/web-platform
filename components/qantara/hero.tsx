import type { ReactNode } from "react"

import { Bridge } from "./bridge"
import type { QantaraCopy } from "./content"
import { arabic } from "./fonts"
import { Keffiyeh } from "./keffiyeh"
import { MotionButton, MotionRoot } from "./motion"
import { Stage } from "./stage"

import "./qantara.css"

/** The black panel with the globe behind the bridge. It opens the Qantara page and is the homepage's Qantara section. */
export function QantaraHero({
  copy: t,
  heading: Heading,
  eager,
  withStory,
  language,
  actions,
  children,
}: {
  copy: QantaraCopy
  heading: "h1" | "h2"
  eager?: boolean
  /** Shows the story of one project under the bridge */
  withStory?: boolean
  /** Link to the page in the other language */
  language?: ReactNode
  actions: ReactNode
  /** Shown inside the panel, under the bridge */
  children?: ReactNode
}) {
  return (
    <MotionRoot className="mx-auto max-w-[1392px] overflow-hidden rounded-[28px] bg-[#0A0A0A] text-white">
      <div className="mx-auto max-w-[1200px] px-6 pb-10 pt-8 sm:pb-16 sm:pt-12">
        <div className="flex items-center justify-between gap-4">
          <p className="flex items-center gap-3 text-[13px] font-semibold uppercase tracking-[0.14em] text-[#A3A3A3]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/qantara/flag-palestine.svg" width={27} height={18} alt="" />
            {t.place}
          </p>
          <div className="flex items-center gap-4">
            {language}
            <MotionButton pause={t.pause} play={t.play} />
          </div>
        </div>
        <Stage
          copy={{ globe: t.globe, rotate: t.rotate, stories: t.stories, storyKicker: t.storyKicker, storyNote: t.storyNote }}
          eager={eager}
          withStory={withStory}
          intro={
            <div className="relative z-10 min-w-0 lg:pb-16">
              <Heading className="text-[clamp(42px,6vw,86px)] font-semibold leading-none tracking-[-0.045em]">
                {t.name}{" "}
                <span lang={t.other.lang} className={`whitespace-nowrap font-semibold !tracking-normal ${t.lang === "en" ? arabic.className : ""}`}>
                  {t.nameOther}
                </span>{" "}
                <span className="mt-1 block text-[#8A8A8A]">{t.title}</span>
              </Heading>
              <p className="mt-7 max-w-[48ch] text-[17px] leading-[1.65] text-[#C7C7C7] sm:text-[19px]">{t.intro}</p>
              <div className="mt-9 flex flex-wrap gap-3">{actions}</div>
              <p className="mt-5 max-w-[60ch] text-[15px] [text-wrap:pretty] leading-[1.6] text-[#A3A3A3]">{t.status}</p>
            </div>
          }
          bridge={<Bridge caption={t.bridge} />}
        />
        {children}
      </div>
      <Keffiyeh />
    </MotionRoot>
  )
}
