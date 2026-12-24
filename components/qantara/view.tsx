import Link from "next/link"

import { CountUp } from "@/components/home/count-up"
import { LINKS, qantaraPartners } from "@/components/home/data"
import { LogoMark } from "@/components/home/logo-mark"
import { SmartLink } from "@/components/home/smart-link"
import { Button, Eyebrow, Panel, Section, SectionHeading } from "@/components/site/page-kit"

import { Coast } from "./coast"
import { copy, type QantaraCopy } from "./content"
import { arabic } from "./fonts"
import { QantaraHero } from "./hero"
import { motifs } from "./patterns"
import { WhatsAppShare } from "./share"
import { Stitches } from "./stitches"

/** Bars like the week under the Dev Weekends logo: here, the months so far stand tall */
function Months({ done, of }: { done: number; of: number }) {
  return (
    <span aria-hidden="true" className="flex h-[22px] items-end gap-1">
      {Array.from({ length: of }, (_, i) => (
        <span key={i} className={`w-2 rounded-[1px] ${i < done ? "h-full bg-[#0A0A0A]" : "h-3 bg-[#C4C4C4]"}`} />
      ))}
    </span>
  )
}

const payTone = ["bg-white", "bg-[#A3A3A3]", "bg-[#5C5C5C]"]

/** The whole Qantara page. English and Arabic are the same layout with different words. */
export function QantaraView({ lang }: { lang: "en" | "ar" }) {
  const t: QantaraCopy = copy[lang]
  return (
    <div className={`qx bg-white text-[#0A0A0A] ${lang === "ar" ? arabic.className : ""}`} lang={t.lang} dir={t.dir}>
      <div className="px-3 pt-2 sm:px-6">
        <QantaraHero
          copy={t}
          heading="h1"
          eager
          language={
            <Link
              href={t.other.href}
              hrefLang={t.other.lang}
              lang={t.other.lang}
              className="inline-flex min-h-11 items-center px-1 text-[15px] font-semibold underline-offset-4 hover:underline"
            >
              {t.other.label}
            </Link>
          }
          actions={
            <>
              <Button href={LINKS.qantara} variant="onDark">
                {t.partnerPage}
              </Button>
              <Button href="#journey" variant="onDarkSecondary">
                {t.seeCurriculum}
              </Button>
            </>
          }
        />
      </div>

      <Section id="program">
        <SectionHeading eyebrow={t.perksKicker} title={t.perksTitle} />
        <ul className="grid grid-cols-2 gap-x-7 gap-y-10 lg:grid-cols-4">
          {t.perks.map((perk) => (
            <li key={perk.title} className="border-t border-[#0A0A0A] pt-5">
              <p dir="ltr" className="text-[clamp(44px,5vw,68px)] font-semibold leading-none tracking-[-0.045em] rtl:text-right">
                {perk.big}
              </p>
              <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em]">{perk.title}</h3>
              <p className="mt-2 text-base leading-[1.6] text-[#5C5C5C]">{perk.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <section id="build" className="qx-coast">
        <Coast />
        <div className="mx-auto max-w-[1200px] px-6 pt-14 lg:pt-20">
          <div className="lg:w-[46%]">
            <Eyebrow>{t.place}</Eyebrow>
            <h2 className="mt-3.5 text-[clamp(40px,5.6vw,76px)] font-semibold leading-[1.02] tracking-[-0.045em]">{t.closeTitle}</h2>
            <p className="mt-6 max-w-[44ch] text-lg leading-[1.65] text-[#404040]">{t.closeText}</p>
            <div className="mt-8">
              <Button href={LINKS.qantara}>{t.partnerPage}</Button>
            </div>
          </div>
        </div>
      </section>

      <Section id="journey" tone="gray">
        <SectionHeading eyebrow={t.journeyKicker} title={t.journeyTitle} intro={t.journeyText} />
        <ol className="border-b border-[#D4D4D4]">
          {t.months.map((month, i) => (
            <li key={month.title} className="grid gap-x-8 gap-y-3 border-t border-[#D4D4D4] py-7 lg:grid-cols-[150px_72px_1fr_1.3fr] lg:items-center">
              <div className="flex items-end gap-3.5">
                <Months done={i + 1} of={t.months.length} />
                <span className="text-[15px] font-semibold leading-none text-[#5C5C5C]">
                  {t.month} {i + 1}
                </span>
              </div>
              <Stitches chart={motifs[i]} cell={12} speed={7} className="w-[60px]" />
              <h3 className="text-2xl font-semibold leading-[1.2] tracking-[-0.025em]">{month.title}</h3>
              <p className="text-base leading-[1.6] text-[#5C5C5C]">{month.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-5 text-sm text-[#5C5C5C]">{t.stitchNote}</p>
      </Section>

      <div id="pay" className="scroll-mt-24">
        <Panel className="grid items-end gap-14 lg:grid-cols-2 lg:gap-[72px]">
          <div>
            <Eyebrow onDark>{t.payKicker}</Eyebrow>
            <h2 className="mt-3.5 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.05] tracking-[-0.04em]">
              {t.payTitle} <span className="block text-[#8A8A8A]">{t.payTitleMore}</span>
            </h2>
            <p className="mt-5 max-w-[46ch] text-[17px] leading-[1.65] text-[#C7C7C7]">{t.payText}</p>
          </div>
          <div>
            <ul className="flex flex-wrap gap-x-7 gap-y-8">
              {t.payGroups.map((group, i) => (
                <li key={group.title} className={i === 2 ? "min-w-0" : "w-[124px]"}>
                  <span aria-hidden="true" className="flex h-[120px] gap-1.5">
                    {Array.from({ length: 3 ** i }, (_, bar) => (
                      <span key={bar} className={`w-[18px] rounded-[2px] ${payTone[i]}`} />
                    ))}
                  </span>
                  <p className="mt-4 text-xl font-semibold tracking-[-0.02em]">{group.title}</p>
                  <p className="mt-1 text-[15px] leading-[1.5] text-[#A3A3A3]">{group.text}</p>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm text-[#A3A3A3]">{t.payNote}</p>
          </div>
          <div className="grid gap-8 border-t border-[#2B2B2B] pt-10 lg:col-span-2 lg:grid-cols-[1fr_1.4fr] lg:gap-[72px]">
            <p className="max-w-[46ch] text-base leading-[1.65] text-[#C7C7C7]">{t.communityText}</p>
            <dl className="flex flex-wrap gap-x-12 gap-y-6">
              {t.community.map((item) => (
                <div key={item.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-2 text-[15px] text-[#A3A3A3]">{item.label}</dt>
                  <dd dir="ltr" className="text-[40px] font-semibold leading-none tracking-[-0.04em] rtl:text-right">
                    <CountUp value={item.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Panel>
      </div>

      <Section id="apply">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <div>
            <Eyebrow>{t.applyKicker}</Eyebrow>
            <h2 className="mt-3.5 text-[clamp(32px,4vw,52px)] font-semibold leading-[1.05] tracking-[-0.04em]">{t.applyTitle}</h2>
            <p className="mt-5 max-w-[52ch] text-[17px] leading-[1.65] text-[#404040]">{t.applyText}</p>
            <WhatsAppShare>{t.share}</WhatsAppShare>
            <figure className="mt-7">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero/community-session-1080.webp"
                alt={t.photoAlt}
                width={1080}
                height={864}
                loading="lazy"
                decoding="async"
                className="aspect-[5/3] w-full rounded-[20px] object-cover grayscale"
              />
              <figcaption className="mt-3 text-sm text-[#5C5C5C]">{t.photoCaption}</figcaption>
            </figure>
          </div>
          <ol className="flex flex-col gap-3">
            {t.steps.map((step, i) => (
              <li key={step.title} className="flex gap-5 rounded-[20px] bg-[#F7F7F7] p-7">
                <span aria-hidden="true" className="w-7 shrink-0 text-[28px] font-semibold leading-[1.1] text-[#6B6B6B]">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-2 text-base leading-[1.6] text-[#5C5C5C]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section id="faq" tone="gray">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-[72px]">
          <div>
            <SectionHeading eyebrow={t.faqKicker} title={t.faqTitle} />
            <Button href={LINKS.qantara}>{t.partnerPage}</Button>
          </div>
          <div className="border-b border-[#D4D4D4]">
            {t.faqs.map((item) => (
              <details key={item.q} className="border-t border-[#D4D4D4]">
                <summary className="cursor-pointer py-5 text-xl font-semibold tracking-[-0.02em]">{item.q}</summary>
                <p className="max-w-[60ch] pb-6 text-base leading-[1.65] text-[#5C5C5C]">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      <Section id="partners">
        <Eyebrow>{t.partners}</Eyebrow>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {qantaraPartners.map((partner) => (
            <li key={partner.name}>
              <SmartLink
                href={partner.href}
                aria-label={partner.name}
                className="group flex h-20 items-center justify-center overflow-hidden rounded-[20px] border border-[#E6E6E6] px-5 text-[15px] font-semibold transition-colors hover:bg-[#F7F7F7]"
              >
                <LogoMark org={partner} muted={false} compact />
              </SmartLink>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  )
}
