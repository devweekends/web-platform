import Link from "next/link"
import { Fraunces, IBM_Plex_Sans_Arabic, Reem_Kufi } from "next/font/google"
import type { ReactNode } from "react"

import { CountUp } from "@/components/home/count-up"
import { LINKS, qantaraPartners } from "@/components/home/data"

import { Coast } from "./coast"
import { copy, type QantaraCopy } from "./content"
import { Curriculum } from "./curriculum"
import { Fellows } from "./fellows"
import { HeroStage } from "./hero-stage"
import { MotionButton, MotionRoot } from "./motion"
import { motifs } from "./patterns"
import { PayForward } from "./pay-forward"
import { WhatsAppShare } from "./share"
import { Stitches } from "./stitches"

import "./qantara.css"

const serif = Fraunces({ subsets: ["latin"], variable: "--q-serif", display: "swap" })
const arabicDisplay = Reem_Kufi({ subsets: ["arabic"], weight: ["500", "600"], variable: "--q-ar-display", display: "swap", preload: false })
const arabicText = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--q-ar-text",
  display: "swap",
  preload: false,
})

/** The program's own page at EmpactUs, which runs applications and selection */
function PartnerPage({ children }: { children: ReactNode }) {
  return (
    <a className="qx-button" href={LINKS.qantara} target="_blank" rel="noopener">
      {children}
    </a>
  )
}

function Partners({ title }: { title: string }) {
  const all = [{ name: "Dev Weekends", href: "/", logo: "/brand/dw-wordmark-black.png" }, ...qantaraPartners]
  return (
    <section id="partners" className="qx-shell qx-partners" aria-labelledby="qx-partners">
      <h2 id="qx-partners" className="qx-kicker">
        {title}
      </h2>
      <ul>
        {all.map((partner) => {
          // eslint-disable-next-line @next/next/no-img-element
          const logo = <img src={partner.logo as string} alt={partner.name} loading="lazy" decoding="async" />
          return (
            <li key={partner.name}>
              {partner.href === "/" ? (
                <Link href="/">{logo}</Link>
              ) : (
                <a href={partner.href ?? undefined} target="_blank" rel="noopener">
                  {logo}
                </a>
              )}
            </li>
          )
        })}
      </ul>
    </section>
  )
}

/** The whole Qantara page. English and Arabic are the same layout with different words. */
export function QantaraView({ lang }: { lang: "en" | "ar" }) {
  const t: QantaraCopy = copy[lang]
  return (
    <MotionRoot className={`qx ${serif.variable} ${arabicDisplay.variable} ${arabicText.variable}`} lang={t.lang} dir={t.dir}>
      <div className="qx-shell qx-bar">
        <nav aria-label={t.navLabel}>
          {Object.entries(t.nav).map(([id, label]) => (
            <a key={id} href={`#${id}`}>
              {label}
            </a>
          ))}
        </nav>
        <Link href={t.other.href} hrefLang={t.other.lang} lang={t.other.lang} className="qx-lang">
          {t.other.label}
        </Link>
        <MotionButton pause={t.pause} play={t.play} />
      </div>

      <section id="hero" className="qx-hero" aria-labelledby="qx-title">
        <HeroStage
          copy={{ globe: t.globe, rotate: t.rotate, stories: t.stories, storyKicker: t.storyKicker, storyNote: t.storyNote }}
          intro={
            <div className="qx-intro">
              <p className="qx-place">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/qantara/flag-palestine.svg" width={29} height={18} alt="" />
                {t.place}
              </p>
              <h1 id="qx-title">
                {t.name} <span>{t.title}</span>
              </h1>
              <p className="qx-lead">{t.intro}</p>
              <p className="qx-status">{t.status}</p>
              <div className="qx-actions">
                <PartnerPage>{t.partnerPage}</PartnerPage>
                <a className="qx-textlink" href="#journey">
                  {t.seeCurriculum}
                </a>
              </div>
            </div>
          }
          fellows={<Fellows />}
        />
      </section>

      <div className="qx-border" aria-hidden="true" />

      <section id="program" className="qx-shell qx-block" aria-labelledby="qx-program">
        <p className="qx-kicker">{t.perksKicker}</p>
        <h2 id="qx-program">{t.perksTitle}</h2>
        <ul className="qx-perks">
          {t.perks.map((perk, i) => (
            <li key={perk.title}>
              <Stitches chart={motifs[i]} cell={12} speed={7} delay={i * 140} />
              <h3>{perk.title}</h3>
              <p>{perk.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="journey" className="qx-dark" aria-labelledby="qx-journey">
        <div className="qx-shell qx-block">
          <p className="qx-kicker">{t.journeyKicker}</p>
          <h2 id="qx-journey">{t.journeyTitle}</h2>
          <Curriculum copy={{ month: t.month, months: t.months, loomNote: t.loomNote, journeyText: t.journeyText }} />
        </div>
      </section>

      <section id="pay" className="qx-shell qx-block" aria-labelledby="qx-pay">
        <div className="qx-pay">
          <div>
            <p className="qx-kicker">{t.payKicker}</p>
            <h2 id="qx-pay">{t.payTitle}</h2>
            <p>{t.payText}</p>
          </div>
          <PayForward
            copy={{ payChoice: t.payChoice, payReach: t.payReach, payNote: t.payNote, payGroups: t.payGroups, payHint: t.payHint }}
          />
        </div>
        <div className="qx-community">
          <p>{t.communityText}</p>
          <dl>
            {t.community.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd dir="ltr">
                  <CountUp value={item.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="apply" className="qx-tint" aria-labelledby="qx-apply">
        <div className="qx-shell qx-block qx-columns">
          <div>
            <p className="qx-kicker">{t.applyKicker}</p>
            <h2 id="qx-apply">{t.applyTitle}</h2>
            <p>{t.applyText}</p>
            <div className="qx-actions">
              <PartnerPage>{t.partnerPage}</PartnerPage>
              <WhatsAppShare>{t.share}</WhatsAppShare>
            </div>
          </div>
          <ol className="qx-steps">
            {t.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="qx-shell qx-block qx-columns qx-faq" aria-labelledby="qx-faq">
        <div>
          <p className="qx-kicker">{t.faqKicker}</p>
          <h2 id="qx-faq">{t.faqTitle}</h2>
          <a className="qx-textlink" href={LINKS.qantara} target="_blank" rel="noopener">
            {t.partnerPage}
          </a>
        </div>
        <div>
          {t.faqs.map((item) => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="closing" className="qx-coast" aria-labelledby="qx-closing">
        <Coast />
        <div className="qx-shell">
          <div className="qx-closing">
            <p className="qx-kicker">{t.place}</p>
            <h2 id="qx-closing">{t.closeTitle}</h2>
            <p>{t.closeText}</p>
            <div className="qx-actions">
              <PartnerPage>{t.partnerPage}</PartnerPage>
              <a className="qx-textlink" href="#pay">
                {t.nav.pay}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="qx-border" aria-hidden="true" />
      <Partners title={t.partners} />
    </MotionRoot>
  )
}
