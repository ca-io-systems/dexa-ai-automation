import React, { useEffect } from "react"
import { assignBookingVariant, bookingPathForVariant } from "../booking-ab"

export const BookSplit: React.FC = () => {
  useEffect(() => {
    const variant = assignBookingVariant()
    const search = window.location.search
    window.location.replace(`${bookingPathForVariant(variant)}${search}`)
  }, [])

  return (
    <main className="relative flex min-h-[100dvh] items-center justify-center bg-paper text-ink">
      <p className="kicker">Routing strategy call</p>
    </main>
  )
}
