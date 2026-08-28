import React from "react"
import { BOOK_PAGE } from "../data"
import { BookingCalendar } from "../components/BookingCalendar"
import { BookingCoverList, BookingGuarantee, BookingHeader } from "../components/BookingChrome"
import { Footer } from "../components/landing/Footer"
import { Nav } from "../components/landing/Nav"
import { Reveal } from "../components/Reveal"
import { useBookingCalendarSrc } from "../hooks/useBookingCalendarSrc"

export const BookA: React.FC = () => {
  const calendarSrc = useBookingCalendarSrc("a")

  return (
    <main className="min-h-[100dvh] bg-paper text-ink">
      <Nav />
      <BookingHeader />
      <section className="relative px-4 pb-20 sm:pb-24">
        <div className="mx-auto max-w-[920px]">
          <Reveal>
            <h2 className="display text-center text-3xl text-ink md:text-5xl">{BOOK_PAGE.calendarHead}</h2>
            <p className="mx-auto mt-3 max-w-[48ch] text-center text-base leading-relaxed text-mist">{BOOK_PAGE.calendarSub}</p>
          </Reveal>
          <Reveal delay={0.12} className="mt-9">
            <BookingCalendar src={calendarSrc} variant="a" />
          </Reveal>
        </div>
      </section>
      <BookingCoverList />
      <BookingGuarantee />
      <Footer />
    </main>
  )
}
