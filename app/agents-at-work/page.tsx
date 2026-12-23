import { Inter } from "next/font/google"
import Image from "next/image"

import { SmartLink } from "@/components/home/smart-link"
import { container } from "@/components/site/page-kit"
import { withSocial } from "@/lib/seo"

import { AppWindow } from "./app-window"
import { Globe } from "./globe"
import { Opening } from "./opening"
import { ProjectIndex } from "./project-index"
import { projects } from "./projects"
import "./winners.css"

const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--aw-font", display: "swap" })

export const metadata = withSocial({
  alternates: { canonical: "/agents-at-work" },
  title: "Agents at Work: the winners",
  description:
    "The winners of Agents at Work, a 24-hour AI hackathon by Olostep and Dev Weekends: MoatMap, Findaly and Orbio, plus Zaiqa for the best social post.",
  openGraph: {
    images: [{ url: "/agents-at-work/og.jpg", width: 1600, height: 900, alt: "Agents at Work winners: MoatMap, Findaly and Orbio" }],
  },
  twitter: { images: ["/agents-at-work/og.jpg"] },
})

type Entry = {
  place: number
  name: string
  makers: string
  image: string
  alt: string
  text: string
  olostep: string
  links: { label: string; href: string }[]
}

const winners: Entry[] = [
  {
    place: 1,
    name: "MoatMap",
    makers: "Ameer Hamza and Abdul Mannan",
    image: "/agents-at-work/moatmap.jpg",
    alt: "MoatMap home page: See what your market is missing. Turn it into growth.",
    text: "Paste your startup’s URL and MoatMap finds your real competitors, what their customers complain about and how their pricing has changed. You get the gaps worth going after, with a source for every claim.",
    olostep: "Search, Scrape, Map and Answers",
    links: [
      { label: "Try MoatMap", href: "https://moat-map.vercel.app" },
      { label: "Code", href: "https://github.com/Ameer-Hamza289/moat-map" },
      { label: "LinkedIn post", href: "https://lnkd.in/p/dP-TJDvi" },
    ],
  },
  {
    place: 2,
    name: "Findaly",
    makers: "Ali Shair",
    image: "/agents-at-work/findaly.jpg",
    alt: "Findaly home page: Find customers who already need what you sell.",
    text: "Tell it what you sell. Findaly looks for companies that need it now, and shows the exact words that prove it.",
    olostep: "Search and Scrape",
    links: [
      { label: "Code", href: "https://github.com/alishair7071/findaly" },
      { label: "LinkedIn post", href: "https://lnkd.in/p/dtcG2Cyd" },
    ],
  },
  {
    place: 3,
    name: "Orbio",
    makers: "Muhammad Waqar",
    image: "/agents-at-work/orbio.jpg",
    alt: "Orbio home page: AI content engine for your startup.",
    text: "Orbio finds real people describing the problem your product solves, then turns their stories into posts, images and carousels.",
    olostep: "Map, Search, Scrape and Answers",
    links: [
      { label: "Try Orbio", href: "https://orbio.waqar.live" },
      { label: "Code", href: "https://github.com/waqar2403/orbio" },
      {
        label: "LinkedIn post",
        href: "https://www.linkedin.com/posts/im-waqar_16-hours-of-building-and-1-night-later-my-ugcPost-7537943966428585984-kSea/",
      },
    ],
  },
]

const podium = winners.map(({ place, name, image }) => ({ place, name, image }))
const others = projects.filter((project) => !winners.some((winner) => winner.name === project.name))

const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1369E6]"
const link = `aw-link inline-flex min-h-11 items-center text-[17px] font-medium text-[#1369E6] ${focus}`
const body = "text-[18px] leading-[1.6] text-[#3A3C42] [text-wrap:pretty]"
const heading = "aw-display text-[clamp(52px,6.8vw,100px)] leading-[1]"

function Links({ of, links }: { of: string; links: Entry["links"] }) {
  return (
    <div className="mt-5 flex flex-wrap gap-x-7">
      {links.map((item) => (
        <SmartLink key={item.label} href={item.href} aria-label={item.label.includes(of) ? item.label : `${item.label}: ${of}`} className={link}>
          {item.label}
        </SmartLink>
      ))}
    </div>
  )
}

function Story({ winner }: { winner: Entry }) {
  return (
    <>
      <p className={`max-w-[50ch] ${body}`}>{winner.text}</p>
      <p className="mt-4 text-base text-[#5A5D64]">Built on Olostep {winner.olostep}.</p>
      <Links of={winner.name} links={winner.links} />
    </>
  )
}

export default function AgentsAtWorkPage() {
  const [first, ...runnersUp] = winners

  return (
    <div className={`aw bg-white ${inter.variable}`}>
      <Opening projects={others} winners={podium}>
        <Image src="/agents-at-work/olostep.svg" alt="Olostep" width={134} height={40} priority unoptimized className="h-10 w-auto md:h-11" />
        <h1 className="aw-display dw-rise mt-6 text-[clamp(46px,7vw,104px)] leading-[1]">
          Agents at Work <span className="text-[#1369E6] sm:block">has its winners</span>
        </h1>
        <p className="dw-rise-late mt-7 max-w-[44ch] text-balance text-[clamp(17px,1.4vw,20px)] leading-[1.55] text-[#3A3C42]">
          58 submissions came out of a <span className="whitespace-nowrap">24-hour</span> AI hackathon by Olostep and Dev Weekends, in Lahore and online.
        </p>
        <a
          href="#winners"
          className={`aw-press dw-rise-late mt-8 inline-flex min-h-[52px] items-center rounded-full bg-[#1369E6] px-7 text-[17px] font-medium text-white hover:bg-[#0F57C2] ${focus}`}
        >
          Meet the winners
        </a>
        <p className="dw-rise-late mt-6 text-base text-[#5A5D64]">
          Organized by Junaid,{" "}
          <SmartLink href="https://x.com/junaiddshaukat" className={`aw-link inline-block py-2 text-[#1C1C1E] ${focus}`}>
            @junaiddshaukat
          </SmartLink>
        </p>
      </Opening>

      <section id="winners" aria-label="The three winners" className="scroll-mt-28">
        <div className={`${container} pb-28 pt-10 md:pb-40`}>
          <p className="mb-10 text-center text-[17px] text-[#5A5D64] md:mb-14">Winners will get an interview for a potential role at Olostep.</p>
          <article>
            <AppWindow src={first.image} alt={first.alt} sizes="(min-width: 1200px) 980px, 84vw" className="aspect-[4/3] md:aspect-[2/1]" />
            <div data-reveal className="mt-10 grid gap-x-16 gap-y-6 md:mt-14 md:grid-cols-2">
              <div>
                <h2 className={heading}>{first.name}</h2>
                <p className="mt-4 text-[19px]">First place, {first.makers}</p>
              </div>
              <div className="md:pt-4">
                <Story winner={first} />
              </div>
            </div>
          </article>

          {runnersUp.map((winner, i) => (
            <article key={winner.name} className="mt-28 grid items-center gap-x-16 gap-y-10 md:mt-44 md:grid-cols-12">
              <AppWindow
                src={winner.image}
                alt={winner.alt}
                sizes="(min-width: 768px) 600px, 84vw"
                className={`aspect-[4/3] md:col-span-7 ${i === 0 ? "md:order-2" : ""}`}
              />
              <div data-reveal className="md:col-span-5">
                <h2 className={heading}>{winner.name}</h2>
                <p className="mb-6 mt-4 text-[19px]">
                  {i === 0 ? "Second" : "Third"} place, {winner.makers}
                </p>
                <Story winner={winner} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <div className={`${container} grid items-center gap-x-16 gap-y-8 pb-28 md:grid-cols-12 md:pb-44`}>
          <p className="aw-display text-[clamp(120px,18vw,260px)] leading-[0.9] text-[#1369E6] md:col-span-7">$100</p>
          <div data-reveal className="md:col-span-5">
            <h2 className="aw-display text-[clamp(36px,4vw,58px)] leading-[1.08]">Zaiqa wins best social post</h2>
            <p className="mb-5 mt-4 text-[19px] leading-[1.45]">Muhammad Tayyab, Muhammad Subhan and Muhammad Faraz</p>
            <p className={`max-w-[50ch] ${body}`}>
              Zaiqa reads restaurant reviews, Roman Urdu included. It tells diners what to order, and tells owners why customers are leaving, dish by dish.
            </p>
            <Links
              of="Zaiqa"
              links={[
                { label: "See the winning post", href: "https://lnkd.in/p/dUiUPAFA" },
                { label: "Code", href: "https://github.com/TayabAmir/Zaiqa" },
              ]}
            />
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-mt-28 border-t border-black/10">
        <div className={`${container} py-24 md:py-36`}>
          <div data-reveal className="mx-auto mb-12 max-w-[760px] text-center md:mb-16">
            <h2 className="aw-display text-[clamp(42px,5.6vw,82px)] leading-[1.04]">
              {projects.length} projects <span className="text-[#1369E6]">in 24 hours</span>
            </h2>
            <p className={`mx-auto mt-5 max-w-[54ch] ${body}`}>Pick a name to see its code.</p>
          </div>
          <ProjectIndex projects={projects} />
        </div>
      </section>

      <section className="aw-ground relative overflow-hidden">
        <Globe x={0.82} y={1} size={0.4} />
        <div className={`${container} relative pb-[340px] pt-24 md:pb-[380px] md:pt-32`}>
          <h2 className="aw-display max-w-[14ch] text-[clamp(46px,7vw,104px)] leading-[1]">
            Thank you to everyone <span className="text-[#1369E6]">who shipped</span>
          </h2>
          <p className={`mt-7 max-w-[40ch] ${body}`}>All {projects.length} projects run on live web data from Olostep.</p>
          <SmartLink href="https://www.olostep.com" className={`mt-3 ${link}`}>
            Try Olostep
          </SmartLink>
        </div>
      </section>
    </div>
  )
}
