import React from "react"
import { JOURNEY } from "../../data"
import { Reveal } from "../Reveal"

/** Journey() -> one-visit timeline */
export const Journey: React.FC = () => (
  <section className="px-4 pb-20 md:pb-28">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <p className="kicker">{JOURNEY.kicker}</p>
        <h2 className="display mt-4 max-w-[18ch] text-3xl text-ink md:text-5xl">{JOURNEY.headline}</h2>
        <p className="mt-4 text-sm text-mist">{JOURNEY.caption}</p>
      </Reveal>
      <ol className="mt-12 divide-y divide-line border-y border-line">
        {JOURNEY.steps.map((step) => (
          <li key={step.time} className="grid gap-3 py-6 md:grid-cols-[8rem_1fr]">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-pine">{step.time}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-ink">{step.title}</h3>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-mist">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
