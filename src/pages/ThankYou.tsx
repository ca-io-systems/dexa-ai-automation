import React from "react"
import { EnvelopeSimple } from "@phosphor-icons/react"
import { BRAND, THANK_YOU } from "../data"
import { Footer } from "../components/landing/Footer"
import { Nav } from "../components/landing/Nav"
import { Reveal } from "../components/Reveal"
import { SlideDeck } from "../components/SlideDeck"
import { PRECALL_META, PRECALL_SLIDES } from "../slides/precall"

export const ThankYou: React.FC = () => (
  <main className="min-h-[100dvh] bg-paper text-ink">
    <Nav />
    <div className="mx-auto max-w-[920px] px-4 pb-20 pt-10 text-center md:px-8 md:pb-28 md:pt-14">
      <Reveal>
        <p className="kicker">{THANK_YOU.kicker}</p>
        <h1 className="display mx-auto mt-4 max-w-[16ch] text-4xl text-ink md:text-6xl">
          You have done the hard part. <span className="drama text-pine">Now come prepared.</span>
        </h1>
        <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-3 text-base leading-relaxed text-mist">
          <EnvelopeSimple weight="regular" className="mt-0.5 h-5 w-5 shrink-0 text-pine" />
          {THANK_YOU.sub}
        </p>
      </Reveal>
      <Reveal delay={0.12} className="mt-14">
        <p className="kicker">{THANK_YOU.deckKicker}</p>
        <p className="mx-auto mt-3 max-w-xl text-base leading-relaxed text-mist">{THANK_YOU.deckHint}</p>
        <p className="mt-3">
          <a href="/slides/precall" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-pine hover:text-ink">
            {THANK_YOU.deckOpenFullscreen}
          </a>
        </p>
        <div className="mt-8 text-left">
          <SlideDeck meta={PRECALL_META} slides={PRECALL_SLIDES} mode="embed" />
        </div>
      </Reveal>
      <ol className="mt-14 divide-y divide-line border-y border-line text-left">
        {THANK_YOU.prep.map((p, i) => (
          <li key={p.title} className="grid gap-3 py-7 md:grid-cols-[4rem_1fr]">
            <p className="font-mono text-sm text-pine">{String(i + 1).padStart(2, "0")}</p>
            <div>
              <h2 className="text-lg font-semibold tracking-tight text-ink">{p.title}</h2>
              <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-mist">{p.body}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mt-12 text-sm text-mist">
        Need to move the slot?{" "}
        <a href={BRAND.emailHref} className="text-ink underline-offset-4 hover:underline">
          {BRAND.email}
        </a>
      </p>
    </div>
    <Footer />
  </main>
)
