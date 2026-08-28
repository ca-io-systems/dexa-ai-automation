import React, { useState } from "react"
import { FAQ } from "../../data"
import { Reveal } from "../Reveal"

/** FAQBlock() -> accordion, one open */
export const FAQBlock: React.FC = () => {
  const [open, setOpen] = useState(0)

  return (
    <section id="faq" className="px-4 pb-20 md:pb-28">
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <p className="kicker">{FAQ.kicker}</p>
          <h2 className="display mt-4 text-3xl text-ink md:text-5xl">{FAQ.headline}</h2>
        </Reveal>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {FAQ.items.map((item, i) => {
            const active = open === i
            return (
              <button
                key={item.q}
                type="button"
                onClick={() => setOpen(active ? -1 : i)}
                className="block w-full py-6 text-left transition-colors hover:text-pine"
              >
                <p className="text-lg font-semibold tracking-tight text-ink">{item.q}</p>
                <p
                  className={`max-w-[65ch] overflow-hidden text-sm leading-relaxed text-mist transition-all duration-300 ${
                    active ? "mt-3 max-h-48 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {item.a}
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
