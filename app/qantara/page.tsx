import Image from "next/image"
import Link from "next/link"
import { Noto_Kufi_Arabic, Space_Grotesk } from "next/font/google"

import { LINKS, qantaraPartners } from "@/components/home/data"
import { CountUp } from "@/components/home/count-up"
import { QantaraGlobe } from "@/components/qantara/globe"
import { PayItForward } from "@/components/qantara/pay-it-forward"
import { SixMonths } from "@/components/qantara/six-months"
import { withSocial } from "@/lib/seo"

import "./qantara.css"

const display = Space_Grotesk({ subsets: ["latin"], weight: "700", variable: "--q-display", display: "swap" })
const arabic = Noto_Kufi_Arabic({ subsets: ["arabic"], weight: "700", variable: "--q-arabic", display: "swap" })

export const metadata = withSocial({
  alternates: { canonical: "/qantara" },
  title: "Qantara: The Palestinian AI Fellowship",
  description:
    "Qantara is a fully funded, six-month AI fellowship for young engineers in Gaza, run by EmpactUs with partners. $0 cost, a $300 monthly stipend, a laptop if needed and a virtual career fair. Dev Weekends mentors the fellows.",
})

/** The EmpactUs application form */
const APPLY = "https://empower.empactus.org.uk/join/qantara"

const facts = [
  { value: "$0", label: "Cost to fellows. Nothing to pay, ever." },
  { value: "$300", label: "Stipend every month of the fellowship", money: true },
  { value: "6 months", label: "Of mentored learning and building" },
  { value: "Laptop", label: "Provided if you do not have one" },
  { value: "Workspace", label: "With electricity and internet" },
]

const whoCanApply = [
  "You live in Gaza, Palestine.",
  "You are between 18 and 30.",
  "You can hold a conversation in English.",
  "You are a student or an early-career engineer. Self-taught counts.",
  "You can commit to the full six months and will help two or three future learners later.",
]

const steps = [
  { title: "Fill in the form on EmpactUs", text: "It takes 30 to 60 minutes. You do not need to be an advanced programmer." },
  { title: "Short assessments, if shortlisted", text: "Analytical reasoning, a basic technical check and an English readiness check." },
  { title: "An interview", text: "Or a follow-up conversation, so the team can get to know how you think." },
  { title: "Start the fellowship", text: "Six months with mentors, a monthly stipend and a project of your own." },
]

const numbers = [
  { value: "30,000+", label: "Community members" },
  { value: "2,100+", label: "Fellows trained" },
  { value: "30", label: "Countries represented" },
]

const faqs = [
  {
    q: "What does the fellowship cover?",
    a: "Training and mentorship are free. Fellows receive a $300 stipend every month, a laptop if they need one and access to a workspace with electricity and internet.",
  },
  {
    q: "Who runs applications?",
    a: "EmpactUs. Apply on the EmpactUs form, and send questions about eligibility or selection to them. Dev Weekends provides the mentors and the learning.",
  },
  {
    q: "How are fellows selected?",
    a: "EmpactUs may invite shortlisted applicants to analytical reasoning, technical and English assessments, and then to an interview or follow-up conversation.",
  },
  {
    q: "Do I have to pay anything back?",
    a: "No. Paying it forward means sharing your time and skills when you can, for example by helping a new learner debug a project or running a practice interview.",
  },
  {
    q: "Does Qantara guarantee a job?",
    a: "No. The fellowship helps you build a portfolio, practice interviews and meet employers at the virtual career fair. Each employer makes its own hiring decisions.",
  },
]

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  )
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  )
}

/** One copy of the partner logos. The belt shows two so it can loop without a gap. */
function PartnerLogos({ hidden }: { hidden?: boolean }) {
  const all = [
    { name: "Dev Weekends", href: "/", logo: "/brand/dw-wordmark-black.png", className: "q-dw" },
    ...qantaraPartners.map((p) => ({
      name: p.name,
      href: p.href ?? "#",
      logo: p.logo as string,
      className: p.logo?.endsWith("hoopo.svg") ? "q-hoopo" : p.tall ? "q-tall" : "",
    })),
  ]
  return (
    <ul className="q-logos" aria-hidden={hidden || undefined}>
      {all.map((p) => (
        <li key={p.name}>
          {p.href.startsWith("http") ? (
            <a href={p.href} tabIndex={hidden ? -1 : undefined} aria-label={p.name} target="_blank" rel="noopener">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.logo} alt="" className={p.className} loading="lazy" decoding="async" />
            </a>
          ) : (
            <Link href={p.href} tabIndex={hidden ? -1 : undefined} aria-label={p.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.logo} alt="" className={p.className} loading="lazy" decoding="async" />
            </Link>
          )}
        </li>
      ))}
    </ul>
  )
}

export default function QantaraPage() {
  return (
    <div className={`qx ${display.variable} ${arabic.variable}`}>
      <section aria-labelledby="q-title">
        <div className="q-wrap q-hero">
          <div className="q-heroText">
            <div className="q-location">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/qantara/flag-palestine.svg" width={26} height={16} alt="" />
              Gaza, Palestine
              <span lang="ar" dir="rtl">
                غزة، فلسطين
              </span>
              <span className="q-status">
                <i aria-hidden="true" />
                Applications open
              </span>
            </div>
            <h1 id="q-title">
              <Image src="/qantara/qantara-mark.png" width={240} height={275} alt="" priority />
              Qantara
            </h1>
            <p className="q-subhead">The Palestinian AI Fellowship</p>
            <p className="q-intro">
              Six months building real software and your own AI project, with mentors from Dev Weekends. It is free, and every fellow
              gets a <strong>$300 monthly stipend</strong> and a laptop if they need one.
            </p>
            <div className="q-actions">
              <a className="q-btn" href={APPLY} target="_blank" rel="noopener">
                Apply on EmpactUs <Arrow />
              </a>
              <a className="q-textlink" href="#program">
                See the six months
              </a>
            </div>
          </div>
          <QantaraGlobe />
        </div>
        <div className="q-facts">
          <ul className="q-wrap">
            {facts.map((f) => (
              <li key={f.value} className={f.money ? "q-money" : undefined}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="q-partners" aria-labelledby="q-partners">
        <div className="q-wrap q-roll">
          <h2 id="q-partners">
            Program
            <br />
            partners
          </h2>
          <div className="q-window">
            <div className="q-belt">
              <PartnerLogos />
              <PartnerLogos hidden />
            </div>
          </div>
        </div>
      </section>

      <section aria-label="The program">
        <SixMonths />
      </section>

      <section className="q-apply" id="apply" aria-labelledby="q-apply">
        <div className="q-wrap q-block">
          <div data-reveal>
            <p className="q-eyebrow">Applying</p>
            <h2 id="q-apply">Is Qantara for you?</h2>
            <p className="q-lead">
              Applications go through our partner EmpactUs. Read who can apply, then give yourself up to an hour for the form.
            </p>
          </div>
          <div className="q-applyGrid">
            <div data-reveal>
              <h3>Who can apply</h3>
              <ul className="q-checks">
                {whoCanApply.map((rule) => (
                  <li key={rule}>
                    <Check />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <h3>How selection works</h3>
              <ol className="q-steps" style={{ marginTop: "1.6rem" }}>
                {steps.map((s) => (
                  <li key={s.title}>
                    <b>{s.title}</b>
                    <span>{s.text}</span>
                  </li>
                ))}
              </ol>
              <a className="q-btn" href={APPLY} target="_blank" rel="noopener">
                Start your application <Arrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <PayItForward />

      <section className="q-wrap q-block" aria-labelledby="q-community">
        <div data-reveal>
          <p className="q-eyebrow">Who mentors you</p>
          <h2 id="q-community">The Dev Weekends community</h2>
          <p className="q-lead">
            Dev Weekends is a free, international community of engineers. Our members teach, review code and help each other find
            work. These numbers cover <Link href="/#impact">all our programs</Link>.
          </p>
        </div>
        <dl className="q-numbers">
          {numbers.map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>
                <CountUp value={n.value} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="q-wrap q-block q-two q-faq" aria-labelledby="q-faq" style={{ borderTop: "1px solid var(--q-line)" }}>
        <div data-reveal>
          <p className="q-eyebrow">Questions</p>
          <h2 id="q-faq">Before you apply</h2>
          <p className="q-lead">
            Anything not answered here is on the{" "}
            <a href={LINKS.qantara} target="_blank" rel="noopener">
              Qantara page at EmpactUs
            </a>
            .
          </p>
          <a className="q-btn" href={APPLY} target="_blank" rel="noopener">
            Apply on EmpactUs <Arrow />
          </a>
        </div>
        <div data-reveal>
          {faqs.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  )
}
