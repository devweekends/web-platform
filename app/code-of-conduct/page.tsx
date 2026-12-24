import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"

import { container, PageHero } from "@/components/site/page-kit"
import { withSocial } from "@/lib/seo"

export const metadata: Metadata = withSocial({
  alternates: { canonical: "/code-of-conduct" },
  title: "Code of conduct",
  description:
    "What we expect from everyone at Dev Weekends events and in our online spaces, what we don't accept, and how to report a problem.",
})

const expected = [
  "Be patient with beginners and answer the question that was asked.",
  "Criticize code and ideas, never the person.",
  "Ask before you take someone's photo or share their work.",
  "Stop when someone asks you to stop.",
]

const notAccepted = [
  "Insults, threats or jokes about someone's gender, religion, ethnicity, nationality, language, disability, age, appearance or sexual orientation",
  "Sexual comments, images or unwanted contact, in person or in messages",
  "Following, intimidating or repeatedly contacting someone who doesn't want it",
  "Sharing someone's private information without their permission",
  "Weapons at any event",
  "Punishing someone for making a report",
]

const next = [
  "We reply within 24 hours, and right away during an event.",
  "We listen to the person who reported it and to anyone who saw it.",
  "We decide what to do and tell the person who reported it.",
]

const link = "font-medium text-[#0A0A0A] underline underline-offset-4"

/** Heading on the left, text on the right; stacked on a phone */
function Part({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section
      id={id}
      className="grid scroll-mt-32 gap-6 border-t border-[#E6E6E6] py-12 first:border-t-0 md:grid-cols-[1fr_1.6fr] md:gap-12 md:py-16"
    >
      <h2 className="text-[clamp(26px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.03em]">{title}</h2>
      <div className="max-w-[62ch] space-y-5 text-[17px] leading-[1.65] text-[#404040]">{children}</div>
    </section>
  )
}

export default function CodeOfConductPage() {
  return (
    <main>
      <PageHero
        title="Dev Weekends code of conduct"
        intro="Dev Weekends is for anyone who wants to learn software engineering. Everyone here should be able to ask a question, make a mistake and learn without being insulted or harassed. This applies to participants, mentors, organizers, speakers and sponsors, at our events and in our online spaces."
      />

      <div className={`${container} py-6 md:py-10`}>
        <Part id="expect" title="What we expect">
          <ul className="list-disc space-y-3 pl-5">
            {expected.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Part>

        <Part id="not-accepted" title="What we don't accept">
          <ul className="list-disc space-y-3 pl-5">
            {notAccepted.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Part>

        <Part id="report" title="How to report a problem">
          <p>
            Write to the{" "}
            <a href="mailto:info@devweekends.com" className={link}>
              Dev Weekends contact email
            </a>{" "}
            on this website, or speak to Zeeshan Adil, who founded Dev Weekends. You can report something that happened to
            you or to someone else. If someone is in danger, call the local emergency number first.
          </p>
          <p>
            If your report is about Zeeshan, don&apos;t use the email, because he can read it. Tell any other mentor on our{" "}
            <Link href="/team" className={link}>
              team page
            </Link>
            . The person named in a report never handles it.
          </p>
          <p>
            We&apos;ll add two more people to contact here before our first in-person event of 2027, and their names will be
            on the wall at the event.
          </p>
        </Part>

        <Part id="next" title="What happens next">
          <ol className="list-decimal space-y-3 pl-5">
            {next.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
          <p>
            We share the report only with the people who need it to act. Depending on what happened, we may give a warning,
            ask someone to leave an event, or remove them from the community for a time or permanently.
          </p>
        </Part>
      </div>
    </main>
  )
}
