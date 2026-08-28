import React from "react"
import { Call } from "../components/landing/Call"
import { Engine } from "../components/landing/Engine"
import { FAQBlock } from "../components/landing/FAQ"
import { FinalCTA } from "../components/landing/FinalCTA"
import { Footer } from "../components/landing/Footer"
import { Guarantee } from "../components/landing/Guarantee"
import { Hero } from "../components/landing/Hero"
import { Identity } from "../components/landing/Identity"
import { Journey } from "../components/landing/Journey"
import { Nav } from "../components/landing/Nav"
import { Problem } from "../components/landing/Problem"
import { ProofStrip } from "../components/landing/ProofStrip"
import { Speed } from "../components/landing/Speed"

export const Home: React.FC = () => (
  <main className="min-h-[100dvh] bg-paper text-ink">
    <div className="flex min-h-[100dvh] flex-col">
      <Nav />
      <div className="flex flex-1 flex-col justify-center">
        <Hero />
      </div>
    </div>
    <ProofStrip />
    <Problem />
    <Speed />
    <Engine />
    <Journey />
    <Identity />
    <Guarantee />
    <Call />
    <FAQBlock />
    <FinalCTA />
    <Footer />
  </main>
)
