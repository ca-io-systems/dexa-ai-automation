import React from "react"

type BrandMarkProps = {
  compact?: boolean
}

/** BrandMark({ compact }) -> Dexa wordmark with mark */
export const BrandMark: React.FC<BrandMarkProps> = ({ compact }) => (
  <a href="/" className="flex items-center gap-2.5">
    <img src="/favicon.svg" alt="" className={compact ? "h-7 w-7" : "h-8 w-8"} />
    <span className="leading-none">
      <span className="block text-sm font-semibold tracking-tight text-ink">Dexa</span>
      <span className="mt-0.5 block font-mono text-[9px] uppercase tracking-[0.18em] text-mist">
        Clinic Review Engine
      </span>
    </span>
  </a>
)
