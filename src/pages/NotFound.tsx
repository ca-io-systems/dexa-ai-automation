import React from "react"
import { BOOK_ROUTE } from "../booking-ab"
import { BrandMark } from "../components/BrandMark"
import { MagneticCta } from "../components/landing/MagneticCta"

export const NotFound: React.FC = () => (
  <main className="flex min-h-[100dvh] flex-col items-center justify-center bg-paper px-4 text-center text-ink">
    <BrandMark />
    <h1 className="display mt-10 text-4xl tracking-tighter md:text-5xl">This page is not on the map.</h1>
    <p className="mt-4 max-w-[42ch] text-base leading-relaxed text-mist">
      The clinic review engine still is. Start from the home page or book the strategy call.
    </p>
    <div className="mt-8 flex flex-col items-center gap-4">
      <MagneticCta label="Back home" href="/" />
      <a href={BOOK_ROUTE} className="text-sm font-medium text-mist underline-offset-4 hover:text-ink hover:underline">
        Book a clinic strategy call
      </a>
    </div>
  </main>
)
