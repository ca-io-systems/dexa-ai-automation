import React from "react"
import { FINAL_CTA } from "../../data"
import { Reveal } from "../Reveal"
import { MagneticCta } from "./MagneticCta"

/** FinalCTA() -> closing book path */
export const FinalCTA: React.FC = () => (
  <section className="px-4 pb-20 md:pb-28">
    <div className="mx-auto max-w-[1400px] border-t border-line pt-16">
      <Reveal>
        <p className="kicker">{FINAL_CTA.kicker}</p>
        <h2 className="display mt-4 max-w-[16ch] text-3xl text-ink md:text-5xl">{FINAL_CTA.headline}</h2>
        <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-mist">{FINAL_CTA.body}</p>
        <div className="mt-8">
          <MagneticCta label={FINAL_CTA.cta} />
        </div>
      </Reveal>
    </div>
  </section>
)
