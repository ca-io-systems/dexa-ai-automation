import React from "react"
import { ShieldCheck } from "@phosphor-icons/react"
import { BOOK_PAGE } from "../data"
import { BOOKING_CALENDAR_ID } from "./BookingCalendar"
import { Reveal } from "./Reveal"

/** BookingHeader() -> centered paper header */
export const BookingHeader: React.FC = () => (
  <section className="relative px-4 pb-10 pt-10 sm:pb-12 sm:pt-14">
    <div className="mx-auto max-w-[920px] text-center">
      <Reveal>
        <p className="kicker">{BOOK_PAGE.kicker}</p>
        <h1 className="display mx-auto mt-4 max-w-[16ch] text-4xl text-ink md:text-6xl">
          {BOOK_PAGE.headline} <span className="drama text-pine">{BOOK_PAGE.headlineAccent}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[65ch] text-base leading-relaxed text-mist">{BOOK_PAGE.sub}</p>
      </Reveal>
    </div>
  </section>
)

/** BookingCoverList() -> numbered call rows in a centered column */
export const BookingCoverList: React.FC = () => (
  <section className="relative px-4 pb-20 sm:pb-24">
    <div className="mx-auto max-w-[920px]">
      <Reveal>
        <p className="kicker text-center">The call</p>
        <h2 className="display mt-4 text-center text-3xl text-ink md:text-5xl">{BOOK_PAGE.coverHeadline}</h2>
      </Reveal>
      <ol className="mt-12 divide-y divide-line border-y border-line">
        {BOOK_PAGE.covers.map((item, i) => (
          <li key={item} className="grid gap-3 py-7 md:grid-cols-[4rem_1fr]">
            <p className="font-mono text-sm text-pine">{String(i + 1).padStart(2, "0")}</p>
            <p className="max-w-[60ch] text-sm leading-relaxed text-mist">{item}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
)

/** BookingGuarantee() -> send-volume block in a centered column */
export const BookingGuarantee: React.FC = () => (
  <section className="relative px-4 pb-24 sm:pb-28">
    <div className="mx-auto max-w-[920px] border-t border-line pt-16 text-center">
      <Reveal>
        <p className="kicker">Guarantee</p>
        <p className="mx-auto mt-4 max-w-[18ch] text-3xl font-semibold tracking-tight text-ink md:text-5xl">
          {BOOK_PAGE.guarantee}
        </p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.18em] text-mist">{BOOK_PAGE.guaranteeByline}</p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <ShieldCheck weight="regular" className="h-5 w-5 text-pine" />
          <a href={`#${BOOKING_CALENDAR_ID}`} className="text-sm font-medium text-pine transition-colors hover:text-ink">
            Back to calendar
          </a>
        </div>
      </Reveal>
    </div>
  </section>
)

/** StepBadge({ n, children }) -> centered kicker plus display title */
export const StepBadge: React.FC<{ n: string; children: React.ReactNode }> = ({ n, children }) => (
  <div className="text-center">
    <span className="kicker">{n}</span>
    <h2 className="display mt-3 text-3xl text-ink md:text-5xl">{children}</h2>
  </div>
)
