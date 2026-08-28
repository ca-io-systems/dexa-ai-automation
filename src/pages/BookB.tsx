import React from "react"
import { BOOK_PAGE } from "../data"
import { BookingCalendar } from "../components/BookingCalendar"
import { BookingCoverList, BookingGuarantee, BookingHeader, StepBadge } from "../components/BookingChrome"
import { Footer } from "../components/landing/Footer"
import { Nav } from "../components/landing/Nav"
import { Reveal } from "../components/Reveal"
import { SlideDeck } from "../components/SlideDeck"
import { useBookingCalendarSrc } from "../hooks/useBookingCalendarSrc"
import { VSL_META, VSL_SLIDES } from "../slides/vsl"

export const BookB: React.FC = () => {
  const calendarSrc = useBookingCalendarSrc("b")

  return (
    <main className="min-h-[100dvh] bg-paper text-ink">
      <Nav />
      <BookingHeader />
      <section className="relative px-4 pb-20 sm:pb-24">
        <div className="mx-auto max-w-[920px]">
          <Reveal>
            <StepBadge n="01">{BOOK_PAGE.vslStepLabel}</StepBadge>
            <p className="mx-auto mt-4 max-w-xl text-center text-base leading-relaxed text-mist">{BOOK_PAGE.vslStepHint}</p>
            <p className="mt-3 text-center">
              <a href="/slides/vsl" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-pine hover:text-ink">
                {BOOK_PAGE.vslOpenFullscreen}
              </a>
            </p>
          </Reveal>
          <Reveal delay={0.12} className="mt-8">
            <SlideDeck meta={VSL_META} slides={VSL_SLIDES} mode="embed" />
          </Reveal>
        </div>
      </section>
      <section className="relative px-4 pb-20 sm:pb-24">
        <div className="mx-auto max-w-[920px]">
          <Reveal>
            <StepBadge n="02">{BOOK_PAGE.bookStepLabel}</StepBadge>
            <p className="mx-auto mt-4 max-w-[48ch] text-center text-base leading-relaxed text-mist">{BOOK_PAGE.calendarSub}</p>
          </Reveal>
          <Reveal delay={0.12} className="mt-8">
            <BookingCalendar src={calendarSrc} variant="b" />
          </Reveal>
        </div>
      </section>
      <BookingCoverList />
      <BookingGuarantee />
      <Footer />
    </main>
  )
}
