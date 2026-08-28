import React, { useEffect, useState } from "react"
import { NAV } from "../../data"
import { BrandMark } from "../BrandMark"
import { MagneticCta } from "./MagneticCta"

/** Nav() -> floating site header on paper */
export const Nav: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header className="sticky top-0 z-30 px-4 pt-4">
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-[background,border-color,box-shadow] duration-300 ${
          scrolled
            ? "border-line/80 bg-sheet/80 shadow-[0_12px_30px_-18px_rgba(28,33,29,0.18)] backdrop-blur-md"
            : "border-transparent bg-transparent"
        }`}
      >
        <BrandMark />
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm text-mist transition-colors hover:text-ink">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden sm:block">
          <MagneticCta label={NAV.cta} />
        </div>
        <a href="/book" className="rounded-full bg-pine px-4 py-2 text-xs font-semibold text-sheet sm:hidden">
          Book
        </a>
      </div>
    </header>
  )
}
