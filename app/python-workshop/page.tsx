import type { Metadata } from "next"
import Link from "next/link"

import { container, PageHero } from "@/components/site/page-kit"
import { withSocial } from "@/lib/seo"

export const metadata: Metadata = withSocial({
  alternates: { canonical: "/python-workshop" },
  title: "Build your first Python tool",
  description:
    "A free one-day Python workshop by Dev Weekends for people who have written little or no code. Lahore, Saturday, July 10, 2027.",
})

const details = [
  { label: "When", text: "Saturday, July 10, 2027, 9:00 AM to 5:30 PM" },
  { label: "Where", text: "Lahore. We'll share the exact venue with everyone who gets a seat." },
  { label: "Seats", text: "25" },
  { label: "Bring", text: "a laptop and its charger. We'll help you install Python in the first half hour." },
]

export default function PythonWorkshopPage() {
  return (
    <main>
      <PageHero
        title="Build your first Python tool"
        intro="A free one-day Python workshop by Dev Weekends for people who have written little or no code."
      />

      <section id="details" className={`${container} grid gap-12 py-14 md:grid-cols-2 md:gap-16 md:py-20`}>
        <dl className="border-t border-[#E6E6E6]">
          {details.map((detail) => (
            <div key={detail.label} className="grid grid-cols-[72px_1fr] gap-4 border-b border-[#E6E6E6] py-5 text-[17px] leading-[1.6]">
              <dt className="font-semibold">{detail.label}:</dt>
              <dd className="text-[#404040]">{detail.text}</dd>
            </div>
          ))}
        </dl>

        <div className="max-w-[60ch] space-y-5 text-[17px] leading-[1.65] text-[#404040]">
          <p>
            You&apos;ll spend the day writing a small program that reads a file, sorts out messy data and prints a report.
            We&apos;re planning for three mentors in the room to help. You&apos;ll take home working code and a list of what
            to learn next.
          </p>
          <p>
            Lunch and tea are included, and there is a prayer break. Everyone who joins agrees to follow our{" "}
            <Link href="/code-of-conduct" className="font-medium text-[#0A0A0A] underline underline-offset-4">
              code of conduct
            </Link>
            .
          </p>
          <p className="rounded-[16px] bg-[#F7F7F7] p-5 text-[#0A0A0A]">
            Sign-up isn&apos;t open yet. We&apos;ll confirm the venue and add the form here when it opens.
          </p>
        </div>
      </section>
    </main>
  )
}
