import React from "react"
import { PROOF_STRIP } from "../../data"

/** ProofStrip() -> infinite language marquee */
export const ProofStrip: React.FC = () => {
  const items = [...PROOF_STRIP, ...PROOF_STRIP]
  return (
    <section className="border-y border-line py-4">
      <div className="overflow-hidden">
        <div className="marquee-track flex w-max gap-10 pr-10">
          {items.map((item, i) => (
            <p key={`${item}-${i}`} className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist">
              {item}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
