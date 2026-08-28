import React from "react"
import { Footer } from "../../components/landing/Footer"
import { Nav } from "../../components/landing/Nav"
import { PRECALL_META } from "../../slides/precall"
import { VSL_META } from "../../slides/vsl"

const DECKS = [VSL_META, PRECALL_META]

export const SlidesIndex: React.FC = () => (
  <main className="min-h-[100dvh] bg-paper text-ink">
    <Nav />
    <section className="px-4 pb-20 pt-10 md:px-8 md:pb-28 md:pt-14">
      <div className="mx-auto max-w-[920px] text-center">
        <p className="kicker">Decks</p>
        <h1 className="display mx-auto mt-4 max-w-[16ch] text-4xl text-ink md:text-6xl">
          Click-through slides. <span className="drama text-pine">No face on camera.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-[52ch] text-base leading-relaxed text-mist">
          Arrow keys, space, or a click on either side to advance. Same paper system as the site.
        </p>
        <ul className="mt-12 divide-y divide-line border-y border-line text-left">
          {DECKS.map((deck) => (
            <li key={deck.id}>
              <a href={`/slides/${deck.id}`} className="group grid gap-2 py-7 md:grid-cols-[8rem_1fr]">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-pine">{deck.label}</p>
                <div>
                  <p className="text-xl font-semibold tracking-tight text-ink group-hover:text-pine">{deck.title}</p>
                  <p className="mt-2 max-w-[58ch] text-sm leading-relaxed text-mist">{deck.description}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <Footer />
  </main>
)
