"use client"

import { useEffect, useRef, useState } from "react"

const phases = [
  {
    when: "Months 1 to 3",
    title: "Learn by building web apps",
    text: "Start with JavaScript, React and Node.js and build an app other people can use. Then move to the cloud and DevOps, and finish with language models and AI agents. Live sessions, weekly tasks and a mentor who reads your code.",
  },
  {
    when: "Months 4 to 6",
    title: "Ship an AI project of your own",
    text: "Pick a problem you know well and build an AI project for it. Your mentor reviews the code with you as you test it, deploy it and write up the decisions you made.",
  },
  {
    when: "Month 6",
    title: "Show your work to employers",
    text: "Practice technical interviews, get your CV and LinkedIn profile reviewed, then meet employers at the virtual career fair and walk them through what you built.",
  },
]

const stories = [
  ["Local preview", "Start with a page where a student can search their class notes."],
  ["Deployed", "Put the app online. Have the model answer a question using a passage from the notes."],
  ["Interview demo", "Show an employer how you checked the answer against the highlighted source."],
] as const

/**
 * The six months as an accordion next to an example project. Opening a phase
 * plays the matching stage of the project, and "Next stage" opens the next phase.
 */
export function SixMonths() {
  const [stage, setStage] = useState(0)
  const [playing, setPlaying] = useState(false)
  const details = useRef<(HTMLDetailsElement | null)[]>([])

  useEffect(() => {
    setPlaying(false)
    const id = requestAnimationFrame(() => setPlaying(true))
    return () => cancelAnimationFrame(id)
  }, [stage])

  const open = (i: number) => {
    details.current.forEach((d, k) => {
      if (d) d.open = k === i
    })
    setStage(i)
  }

  return (
    <div className="q-wrap q-block q-two q-months" id="program">
      <div data-reveal>
        <p className="q-eyebrow">The program</p>
        <h2>Six months at Qantara</h2>
        <p className="q-lead">
          Dev Weekends mentors teach and review code for Qantara, which EmpactUs runs with its partners. Bring us the code you are
          stuck on. We will read it with you and work out what to try next.
        </p>
        <div className="q-timeline">
          {phases.map((phase, i) => (
            <details
              key={phase.when}
              ref={(el) => {
                details.current[i] = el
              }}
              open={i === 0}
              onToggle={(e) => {
                if ((e.currentTarget as HTMLDetailsElement).open && stage !== i) open(i)
              }}
            >
              <summary>
                <small>{phase.when}</small>
                {phase.title}
              </summary>
              <p>{phase.text}</p>
            </details>
          ))}
        </div>
        <ul className="q-tracks" aria-label="What you learn">
          <li>
            <b>Foundation</b> JavaScript, React, Node.js
          </li>
          <li>
            <b>Structure</b> Cloud, DevOps
          </li>
          <li>
            <b>Frontier</b> LLMs, AI agents
          </li>
        </ul>
      </div>

      <div className="q-lab" data-reveal>
        <div className="q-labHead">
          <span>Example project</span>
          <strong>Search my notes</strong>
        </div>
        <div className={`q-stage${playing ? " q-playing" : ""}`} data-stage={stage}>
          <div className="q-screen">
            <div className="q-chrome">
              <i />
              <i />
              <i />
              <span>{stories[stage][0]}</span>
            </div>
            <div className="q-demoBody">
              <div className="q-sample">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M4 2h8l4 4v12H4zm7 0v5h5M7 10h6m-6 4h4" />
                </svg>
                Networking notes
              </div>
              <div className="q-paper">
                <mark>DNS translates domain names into IP addresses.</mark> Your device can cache the answer so it does not have to ask
                again.
              </div>
              <div className="q-search">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <circle cx="8" cy="8" r="6" />
                  <path d="m13 13 5 5" />
                </svg>
                <span className="q-question">What does DNS do?</span>
              </div>
              <div className="q-answer">It finds the IP address for a name like devweekends.com.</div>
            </div>
          </div>
          <div className="q-pipeline" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>
        </div>
        <div className="q-demoFoot">
          <p aria-live="polite">{stories[stage][1]}</p>
          <button type="button" className="q-next" onClick={() => open((stage + 1) % 3)}>
            {stage === 2 ? "Start over" : "Next stage"}
          </button>
        </div>
      </div>
    </div>
  )
}
