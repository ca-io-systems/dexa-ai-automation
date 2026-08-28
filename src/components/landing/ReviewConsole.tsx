"use client"

import { memo, useEffect, useState } from "react"

const LINES = [
  "Hi Maya, this is Northridge Clinic. If you have a moment, would you leave a Google review? {link}",
  "Hi David, thank you for coming in today. A short Google review helps the next patient decide. {link}",
  "Hi Priya, one tap if the visit went well. Your Google review stays with the clinic. {link}",
]

/**
 * ReviewConsole()
 * args: none
 * returns: isolated SMS console with typewriter loop
 */
export const ReviewConsole = memo(function ReviewConsole() {
  const [index, setIndex] = useState(0)
  const [shown, setShown] = useState("")

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(LINES[0])
      return
    }
    const full = LINES[index]
    setShown("")
    let i = 0
    const type = window.setInterval(() => {
      i += 1
      setShown(full.slice(0, i))
      if (i >= full.length) {
        window.clearInterval(type)
      }
    }, 22)
    const next = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % LINES.length)
    }, full.length * 22 + 2600)
    return () => {
      window.clearInterval(type)
      window.clearTimeout(next)
    }
  }, [index])

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-sheet px-5 py-5 shadow-[0_20px_40px_-18px_rgba(28,33,29,0.12)]">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="live-dot relative h-2 w-2 rounded-full bg-pine" />
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-mist">Review ask · live</p>
        </div>
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-pine">SMS</p>
      </div>
      <p className="font-mono text-[11px] text-mist">To patient · after checkout</p>
      <p className="mt-3 min-h-[7.5rem] text-[15px] leading-relaxed text-ink">
        {shown}
        <span className="cursor-blink ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 bg-pine" />
      </p>
      <div className="mt-4 grid grid-cols-3 divide-x divide-line border-t border-line pt-4 font-mono text-[11px] text-mist">
        <div className="pr-3">
          <p className="text-[10px] uppercase tracking-[0.14em]">Sends</p>
          <p className="mt-1 text-ink">47</p>
        </div>
        <div className="px-3">
          <p className="text-[10px] uppercase tracking-[0.14em]">Clicks</p>
          <p className="mt-1 text-ink">18</p>
        </div>
        <div className="pl-3">
          <p className="text-[10px] uppercase tracking-[0.14em]">New</p>
          <p className="mt-1 text-ink">6</p>
        </div>
      </div>
    </div>
  )
})
