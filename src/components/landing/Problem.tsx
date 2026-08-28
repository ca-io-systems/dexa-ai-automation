import React from "react"
import { PROBLEM } from "../../data"
import { Reveal } from "../Reveal"

/** Problem() -> leak list, not a 3-card row */
export const Problem: React.FC = () => (
  <section id="problem" className="px-4 py-20 md:py-28">
    <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
      <Reveal>
        <p className="kicker">{PROBLEM.kicker}</p>
        <h2 className="display mt-4 max-w-[16ch] text-3xl text-ink md:text-5xl">{PROBLEM.headline}</h2>
        <p className="mt-5 max-w-[48ch] text-base leading-relaxed text-mist">{PROBLEM.intro}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <ol className="divide-y divide-line border-y border-line">
          {PROBLEM.leaks.map((leak, i) => (
            <li key={leak.title} className="grid gap-2 py-6 md:grid-cols-[3.5rem_1fr]">
              <p className="font-mono text-sm text-pine">{String(i + 1).padStart(2, "0")}</p>
              <div>
                <h3 className="text-lg font-semibold tracking-tight text-ink">{leak.title}</h3>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-mist">{leak.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  </section>
)
