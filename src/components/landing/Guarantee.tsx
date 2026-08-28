import React from "react"
import { GUARANTEE } from "../../data"
import { Reveal } from "../Reveal"

/** Guarantee() -> send-volume promise, not stars */
export const Guarantee: React.FC = () => (
  <section id="guarantee" className="px-4 py-20 md:py-28">
    <div className="mx-auto max-w-[1400px]">
      <Reveal>
        <p className="kicker">{GUARANTEE.kicker}</p>
        <h2 className="display mt-4 max-w-[18ch] text-3xl text-ink md:text-5xl">{GUARANTEE.headline}</h2>
        <p className="mt-5 max-w-[62ch] text-base leading-relaxed text-mist">{GUARANTEE.body}</p>
      </Reveal>
      <ul className="mt-10 max-w-3xl divide-y divide-line border-t border-line">
        {GUARANTEE.bullets.map((item) => (
          <li key={item} className="py-4 text-sm leading-relaxed text-ink">
            {item}
          </li>
        ))}
      </ul>
    </div>
  </section>
)
