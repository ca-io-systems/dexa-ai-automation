import React from "react"
import { SPEED } from "../../data"
import { Reveal } from "../Reveal"

/** Speed() -> lead stat plus two supporting figures */
export const Speed: React.FC = () => {
  const [lead, ...rest] = SPEED.stats
  return (
    <section className="px-4 pb-20 md:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="kicker">{SPEED.kicker}</p>
          <h2 className="display mt-4 max-w-[20ch] text-3xl text-ink md:text-5xl">{SPEED.headline}</h2>
        </Reveal>
        <Reveal delay={0.08} className="mt-12 border-t border-line pt-10">
          <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="font-mono text-6xl tracking-tight text-ink md:text-7xl">{lead.value}</p>
              <p className="mt-3 max-w-[32ch] text-base leading-relaxed text-mist">{lead.label}</p>
            </div>
            <div className="grid grid-cols-2 divide-x divide-line">
              {rest.map((stat) => (
                <div key={stat.label} className="px-5 first:pl-0 last:pr-0">
                  <p className="font-mono text-3xl tracking-tight text-ink">{stat.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-mist">{SPEED.source}</p>
        </Reveal>
      </div>
    </section>
  )
}
