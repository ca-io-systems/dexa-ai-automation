import React from "react"
import { BOOK_ROUTE } from "../booking-ab"
import { NAV } from "../data"
import { Footer } from "../components/landing/Footer"
import { MagneticCta } from "../components/landing/MagneticCta"
import { Nav } from "../components/landing/Nav"
import { letterHero, letterSections, type LetterBlock } from "../sales-letter"

function LetterBlockView({ block }: { block: LetterBlock }) {
  if (block.type === "p") {
    return (
      <p className={`mb-5 max-w-[65ch] text-base leading-relaxed ${block.strong ? "font-semibold text-ink" : "text-mist"}`}>
        {block.text}
      </p>
    )
  }

  if (block.type === "h3") {
    return <h3 className="mb-3 mt-10 text-xl font-semibold tracking-tight text-ink">{block.text}</h3>
  }

  return (
    <ul className="mb-6 grid gap-2.5">
      {block.items.map((item) => (
        <li key={item} className="relative pl-4 text-base leading-relaxed text-mist">
          <span className="absolute left-0 text-pine">-</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export const Letter: React.FC = () => (
  <div className="relative min-h-[100dvh] bg-paper text-ink">
    <Nav />
    <article className="mx-auto max-w-[720px] px-4 pb-20 pt-10 md:px-8 md:pb-28 md:pt-14">
      <p className="kicker">{letterHero.kicker}</p>
      <h1 className="display mt-4 text-4xl text-ink md:text-6xl">
        {letterHero.title} <span className="drama text-pine">{letterHero.accent}</span>
      </h1>
      <div className="mt-10">
        {letterSections.map((block, index) => (
          <LetterBlockView key={`${block.type}-${index}`} block={block} />
        ))}
      </div>
      <div className="mt-12 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
        <MagneticCta href={BOOK_ROUTE} label={NAV.cta} />
        <a
          href={BOOK_ROUTE}
          className="text-sm font-medium text-mist underline-offset-4 hover:text-ink hover:underline"
        >
          Skip to the calendar
        </a>
      </div>
    </article>
    <Footer />
  </div>
)
