import React from "react"
import { BRAND, LEGAL } from "../data"
import { Footer } from "../components/landing/Footer"
import { Nav } from "../components/landing/Nav"

type LegalProps = {
  kind: "privacy" | "terms"
}

export const Legal: React.FC<LegalProps> = ({ kind }) => {
  const title = kind === "privacy" ? "Privacy Policy" : "Terms of Service"
  const body = kind === "privacy" ? LEGAL.privacy : LEGAL.terms

  return (
    <main className="min-h-[100dvh] bg-paper text-ink">
      <Nav />
      <section className="px-4 pb-24 pt-10 md:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="kicker">{BRAND.legalName}</p>
          <h1 className="display mt-4 text-4xl text-ink md:text-5xl">{title}</h1>
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-mist">Last updated August 2026</p>
          <p className="mt-10 max-w-[65ch] text-base leading-relaxed text-mist">{body}</p>
          <p className="mt-8 max-w-[65ch] text-base leading-relaxed text-mist">
            Questions:{" "}
            <a href={BRAND.emailHref} className="text-ink underline-offset-4 hover:underline">
              {BRAND.email}
            </a>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  )
}
