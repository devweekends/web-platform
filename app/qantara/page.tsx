import Link from "next/link"
import { IBM_Plex_Sans_Arabic, Reem_Kufi } from "next/font/google"

import { LINKS, qantaraPartners } from "@/components/home/data"
import { CountUp } from "@/components/home/count-up"
import { InView } from "@/components/qantara/in-view"
import { border, motifs, seats, stitchWord } from "@/components/qantara/patterns"
import { BridgeArch } from "@/components/qantara/running-stitch"
import { WhatsAppShare } from "@/components/qantara/share"
import { Stitches } from "@/components/qantara/stitches"
import { withSocial } from "@/lib/seo"

import "./qantara.css"

const display = Reem_Kufi({ subsets: ["latin", "arabic"], weight: ["500", "700"], variable: "--q-display", display: "swap" })
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "600"], variable: "--q-arabic", display: "swap" })

export const metadata = withSocial({
  alternates: { canonical: "/qantara" },
  title: "Qantara: The Palestinian AI Fellowship",
  description:
    "Qantara is a fully funded, six-month AI fellowship for 30 young engineers in Gaza, run by EmpactUs with partners. $0 cost, $300 a month, a laptop if needed and a workspace with power and internet. Dev Weekends mentors the fellows.",
})

/** The EmpactUs application form */
const APPLY = "https://empower.empactus.org.uk/join/qantara"

const facts = [
  { value: "$300", label: "every month, for all six months", ar: "٣٠٠ دولار شهريًا" },
  { value: "Laptop", label: "if you don't have one", ar: "لابتوب لمن يحتاجه" },
  { value: "Power and internet", label: "in a workspace you can use", ar: "مكان عمل فيه كهرباء وإنترنت" },
  { value: "$0", label: "to join. Nothing to pay, ever.", ar: "مجانًا بالكامل" },
]

const months = [
  { title: "JavaScript, React, Node.js", text: "Write JavaScript, build pages in React and a server in Node.js." },
  { title: "A full-stack marketplace", text: "Build a multi-vendor marketplace, from the database to the screen." },
  { title: "Cloud, DevOps and AI", text: "Put your app online, then start with LLMs, AI agents and system design." },
  { title: "Your own AI project", text: "Pick a problem you know well, maybe one from life in Gaza, and start building for it." },
  { title: "Ship it", text: "Test it and deploy it, with a mentor reviewing your code every step." },
  { title: "Meet employers", text: "Practice interviews, polish your CV and LinkedIn, then present your work at the virtual career fair." },
]

const steps = [
  { title: "Fill in the form", text: "On EmpactUs. It takes 30 to 60 minutes. You don't need to be an advanced programmer." },
  { title: "Short assessments", text: "If you're shortlisted: analytical reasoning, a basic technical check and English readiness." },
  { title: "A conversation", text: "An interview or a follow-up call about how you think." },
  { title: "You start", text: "30 fellows begin the six months together." },
]

const numbers = [
  { value: "30,000+", label: "community members" },
  { value: "2,100+", label: "fellows trained" },
  { value: "30", label: "countries" },
]

const faqs = [
  {
    q: "What does the fellowship cover?",
    a: "Training and mentorship are free. Fellows receive $300 every month, a laptop if they need one and access to a workspace with electricity and internet.",
  },
  { q: "How many fellows are accepted?", a: "30 fellows join this cohort." },
  {
    q: "Who runs applications?",
    a: "EmpactUs. Apply on the EmpactUs form, and send questions about eligibility or selection to them. Dev Weekends provides the mentors and the learning.",
  },
  { q: "Do I have to pay anything back?", a: "No. We only ask that you help two or three learners after you, when you're ready." },
  {
    q: "Does Qantara guarantee a job?",
    a: "No. The fellowship helps you build a portfolio, practice interviews and meet employers at the virtual career fair. Each employer makes its own hiring decisions.",
  },
]

function ApplyButton({ children = "Apply now" }: { children?: React.ReactNode }) {
  return (
    <a className="q-apply-btn" href={APPLY} target="_blank" rel="noopener">
      <span>{children}</span>
      <span lang="ar">قدّم الآن</span>
    </a>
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
      {/* Hero: the name is stitched in as the page opens */}
      <section className="q-natural q-hero" aria-labelledby="q-title">
        <div className="q-wrap">
          <p className="q-place">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/qantara/flag-palestine.svg" width={24} height={15} alt="" />
            <span>Gaza, Palestine</span>
            <span lang="ar" dir="rtl">
              غزة، فلسطين
            </span>
          </p>
          <h1 id="q-title" className="q-sr">
            Qantara: The Palestinian AI Fellowship
          </h1>
          <div className="q-name">
            <Stitches chart={stitchWord("QANTARA")} cell={20} speed={5} start="load" delay={250} className="q-word" />
            <p className="q-name-ar" lang="ar" dir="rtl" aria-hidden="true">
              قنطرة
            </p>
          </div>
          <Stitches chart={border(160)} cell={7} speed={2} start="load" delay={1700} className="q-edge" />

          <div className="q-heroGrid">
            <div>
              <p className="q-subtitle">The Palestinian AI Fellowship</p>
              <p className="q-subtitle-ar" lang="ar" dir="rtl">
                زمالة فلسطينية للذكاء الاصطناعي
              </p>
              <p className="q-intro">
                Six months building real software and your own AI project, with mentors from Dev Weekends who read your code.
              </p>
              <p className="q-intro-ar" lang="ar" dir="rtl">
                ستة أشهر تبني فيها برمجيات حقيقية ومشروعك الخاص في الذكاء الاصطناعي، مع مرشدين من Dev Weekends يراجعون كودك.
              </p>
              <div className="q-actions">
                <ApplyButton />
                <WhatsAppShare />
              </div>
            </div>
            <div className="q-seatBox">
              <Stitches chart={seats} cell={14} speed={28} start="load" delay={1900} label="30 seats" className="q-seats" />
              <p>
                <b>30 seats.</b> One stitch for each fellow in this cohort.
              </p>
              <p lang="ar" dir="rtl">
                ٣٠ مقعدًا فقط
              </p>
            </div>
          </div>
        </div>

        <ul className="q-facts q-wrap">
          {facts.map((f, i) => (
            <li key={f.value} style={{ ["--i" as string]: i }}>
              <strong>{f.value}</strong>
              <span>{f.label}</span>
              <span lang="ar" dir="rtl">
                {f.ar}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="q-partners" aria-labelledby="q-partners">
        <div className="q-wrap q-roll">
          <h2 id="q-partners">With</h2>
          <div className="q-window">
            <div className="q-belt">
              <PartnerLogos />
              <PartnerLogos hidden />
            </div>
          </div>
        </div>
      </section>

      {/* Six months, six motifs: each month is its own stitched pattern */}
      <section id="program" className="q-cream q-block" aria-labelledby="q-program">
        <div className="q-wrap">
          <div className="q-head">
            <h2 id="q-program">
              Six months, one pattern at a time
              <span lang="ar" dir="rtl">
                ستة أشهر، غرزة بعد غرزة
              </span>
            </h2>
            <p className="q-lead">
              A tatreez panel is made one stitch at a time, and the pattern only shows after weeks of work. Learning to build software
              is the same. Every week you meet a small mentor group, join a live talk on Saturday and finish tasks that a mentor
              reviews.
            </p>
          </div>
          <ol className="q-months">
            {months.map((m, i) => (
              <li key={m.title}>
                <Stitches chart={motifs[i]} cell={12} speed={16} delay={i % 3 === 0 ? 0 : (i % 3) * 180} className="q-motif" />
                <span className="q-month">Month {i + 1}</span>
                <h3>{m.title}</h3>
                <p>{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who can apply, said as one sentence, and the way in */}
      <section className="q-linen q-block" aria-labelledby="q-who">
        <div className="q-wrap">
          <h2 id="q-who" className="q-sr">
            Who can apply
          </h2>
          <InView className="q-statement">
            <p>
              Qantara is for you if you <em>live in Gaza</em>, you&apos;re <em>between 18 and 30</em>, you can{" "}
              <em>hold a conversation in English</em>, and you&apos;re a <em>student or an early-career engineer</em>. Self-taught
              counts.
            </p>
            <p lang="ar" dir="rtl" className="q-statement-ar">
              قنطرة لك إذا كنت تعيش في غزة، وعمرك بين ١٨ و٣٠ عامًا، وتستطيع إجراء محادثة بالإنجليزية، وكنت طالبًا أو مهندسًا في
              بداية مسيرتك المهنية. والتعلّم الذاتي يُحتسب أيضًا.
            </p>
          </InView>

          <h3 className="q-stepsTitle">How you get in</h3>
          <InView as="ol" className="q-steps" threshold={0.35}>
            {steps.map((s, i) => (
              <li key={s.title} style={{ ["--i" as string]: i }}>
                <span className="q-num" aria-hidden="true">
                  {i + 1}
                </span>
                <b>{s.title}</b>
                <span>{s.text}</span>
              </li>
            ))}
          </InView>
          <div className="q-actions">
            <ApplyButton>Start your application</ApplyButton>
          </div>
        </div>
      </section>

      {/* Qantara means bridge, and tatreez survives because each generation teaches the next */}
      <section className="q-natural q-bridge" aria-labelledby="q-bridge">
        <div className="q-wrap">
          <BridgeArch />
          <div className="q-bridgeText">
            <h2 id="q-bridge">
              Qantara means bridge.
              <span lang="ar" dir="rtl">
                قنطرة
              </span>
            </h2>
            <div>
              <p>
                Tatreez patterns have lasted for generations because every stitcher taught someone after her. Qantara asks the same of
                you. Once you&apos;re across, help two or three people who come after you: review their code, sit with them through a
                bug, run a practice interview.
              </p>
              <p>That&apos;s all we ask back. There&apos;s no fee and nothing to repay.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="q-cream q-block" aria-labelledby="q-community">
        <div className="q-wrap">
          <div className="q-head">
            <h2 id="q-community">Your mentors come from Dev Weekends</h2>
            <p className="q-lead">
              A free, international community of engineers who teach, review code and help each other find work. These numbers cover{" "}
              <Link href="/#impact">all our programs</Link>.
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
        </div>
      </section>

      <section className="q-linen q-block" aria-labelledby="q-faq">
        <div className="q-wrap q-two">
          <div>
            <h2 id="q-faq">Before you apply</h2>
            <p className="q-lead">
              Anything not answered here is on the{" "}
              <a href={LINKS.qantara} target="_blank" rel="noopener">
                Qantara page at EmpactUs
              </a>
              .
            </p>
            <div className="q-actions">
              <ApplyButton />
              <WhatsAppShare />
            </div>
          </div>
          <div>
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
