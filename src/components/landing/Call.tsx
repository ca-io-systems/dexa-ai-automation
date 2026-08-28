import React from "react"
import { CALL } from "../../data"
import { Reveal } from "../Reveal"

/** Call() -> what the strategy session covers */
export const Call: React.FC = () => (
  <section className="px-4 pb-20 md:pb-28">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <p className="kicker">{CALL.kicker}</p>
        <h2 className="display mt-4 text-3xl text-ink md:text-5xl">{CALL.headline}</h2>
      </Reveal>
      <ol className="mt-12 divide-y divide-line border-y border-line">
        {CALL.covers.map((item, i) => (
          <li key={item.title} className="grid gap-3 py-7 md:grid-cols-[4rem_1fr]">
            <p className="font-mono text-sm text-pine">{String(i + 1).padStart(2, "0")}</p>
            <div>
              <h3 className="text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
              <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-mist">{item.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
)
