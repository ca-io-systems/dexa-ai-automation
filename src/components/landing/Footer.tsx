import React from "react"
import { BRAND, FOOTER } from "../../data"

/** Footer() -> status line and legal */
export const Footer: React.FC = () => (
  <footer className="border-t border-line px-4 py-12">
    <div className="mx-auto grid max-w-[1400px] gap-8 md:grid-cols-[1.4fr_1fr]">
      <div>
        <p className="text-sm font-semibold tracking-tight text-ink">{BRAND.agency}</p>
        <p className="mt-3 max-w-[52ch] text-sm leading-relaxed text-mist">{FOOTER.blurb}</p>
      </div>
      <div className="flex flex-col gap-3 text-sm text-mist md:items-end">
        <a href="/letter" className="hover:text-ink">
          The letter
        </a>
        <a href="/slides" className="hover:text-ink">
          Decks
        </a>
        <a href="/privacy" className="hover:text-ink">
          Privacy
        </a>
        <a href="/terms" className="hover:text-ink">
          Terms
        </a>
        <a href={BRAND.emailHref} className="hover:text-ink">
          {BRAND.email}
        </a>
      </div>
    </div>
    <p className="mx-auto mt-10 max-w-[1400px] text-xs leading-relaxed text-mist">{FOOTER.disclaimer}</p>
    <p className="mx-auto mt-4 max-w-[1400px] font-mono text-[11px] uppercase tracking-[0.14em] text-mist">
      {FOOTER.legal}
    </p>
  </footer>
)
