import React from "react"
import { IDENTITY } from "../../data"
import { Reveal } from "../Reveal"

/** Identity() -> hope clinic vs Dexa clinic split */
export const Identity: React.FC = () => (
  <section className="px-4 pb-20 md:pb-28">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <p className="kicker">{IDENTITY.kicker}</p>
        <h2 className="display mt-4 text-3xl text-ink md:text-5xl">{IDENTITY.headline}</h2>
      </Reveal>
      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <Reveal>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">{IDENTITY.old.label}</p>
          <ul className="mt-5 divide-y divide-line border-t border-line">
            {IDENTITY.old.points.map((point) => (
              <li key={point} className="py-4 text-sm leading-relaxed text-mist">
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-pine">{IDENTITY.next.label}</p>
          <ul className="mt-5 divide-y divide-line border-t border-pine/30">
            {IDENTITY.next.points.map((point) => (
              <li key={point} className="py-4 text-sm leading-relaxed text-ink">
                {point}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </div>
  </section>
)
