import React from "react"
import { ENGINE } from "../../data"
import { Reveal } from "../Reveal"

/** Engine() -> four stations as a vertical track */
export const Engine: React.FC = () => (
  <section id="engine" className="px-4 py-20 md:py-28">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <p className="kicker">{ENGINE.kicker}</p>
        <h2 className="display mt-4 text-3xl text-ink md:text-5xl">{ENGINE.headline}</h2>
      </Reveal>
      <ol className="mt-12 grid gap-0 md:grid-cols-2">
        {ENGINE.stages.map((stage, i) => (
          <Reveal key={stage.num} delay={i * 0.06}>
            <li className={`border-t border-line py-8 ${i % 2 === 1 ? "md:pl-10" : "md:pr-10"}`}>
              <p className="font-mono text-sm text-pine">
                {stage.num} · {stage.name}
              </p>
              <p className="mt-3 max-w-[48ch] text-base leading-relaxed text-mist">{stage.body}</p>
            </li>
          </Reveal>
        ))}
      </ol>
      <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-ink">{ENGINE.safeguard}</p>
    </div>
  </section>
)
