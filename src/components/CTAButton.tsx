import React from "react"
import { ArrowRight } from "@phosphor-icons/react"
import { BOOK_ROUTE } from "../booking-ab"

type CTAButtonProps = {
  label: string
  sub?: string
  href?: string
  large?: boolean
}

/**
 * CTAButton({ label, sub, href, large })
 * args: label, optional subcopy, href defaults to /book
 * returns: pine CTA matching MagneticCta on the landing
 */
export const CTAButton: React.FC<CTAButtonProps> = ({ label, sub, href = BOOK_ROUTE, large }) => (
  <div className="inline-flex flex-col items-start gap-3">
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full bg-pine font-semibold text-sheet transition-colors hover:bg-pine-ink active:scale-[0.98] ${
        large ? "px-9 py-5 text-lg" : "px-7 py-3.5 text-sm"
      }`}
    >
      {label}
      <ArrowRight weight="bold" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
    </a>
    {sub && <p className="max-w-[42ch] text-sm leading-relaxed text-mist">{sub}</p>}
  </div>
)
