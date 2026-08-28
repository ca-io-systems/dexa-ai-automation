import React from "react"
import { HERO } from "../../data"
import { Reveal } from "../Reveal"
import { MagneticCta } from "./MagneticCta"
import { ReviewConsole } from "./ReviewConsole"

/** Hero() -> split landing hero, copy left, console right */
export const Hero: React.FC = () => (
  <section className="relative px-4 pb-16 pt-10 md:pb-24 md:pt-16">
    <div className="mx-auto grid max-w-[1400px] items-end gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)]">
      <Reveal>
        <p className="kicker">{HERO.kicker}</p>
        <h1 className="display mt-5 max-w-[14ch] text-4xl text-ink md:text-6xl">
          {HERO.headline} <span className="drama text-pine">{HERO.headlineAccent}</span>
        </h1>
        <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-mist">{HERO.sub}</p>
        <div className="mt-8">
          <MagneticCta label={HERO.cta} sub={HERO.ctaSub} />
        </div>
      </Reveal>
      <Reveal delay={0.12} className="lg:pl-8">
        <ReviewConsole />
      </Reveal>
    </div>
  </section>
)
