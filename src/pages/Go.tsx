import React, { useEffect } from "react"
import { BOOK_ROUTE } from "../booking-ab"

export const Go: React.FC = () => {
  useEffect(() => {
    window.location.replace(`${BOOK_ROUTE}${window.location.search}`)
  }, [])

  return (
    <main className="relative flex min-h-[100dvh] items-center justify-center bg-paper text-ink">
      <p className="kicker">Routing strategy call</p>
    </main>
  )
}
