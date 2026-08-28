import type { DeckMeta, Slide } from "./types"

export const VSL_META: DeckMeta = {
  id: "vsl",
  label: "VSL deck",
  title: "Dexa presentation",
  description: "Face-free click-through for clinic owners. About six minutes.",
}

export const VSL_SLIDES: Slide[] = [
  {
    id: "hook-1",
    kind: "title",
    kicker: "Dexa · Clinic Review Engine",
    title: "The clinics patients choose this year",
    accent: "are not the ones boosting the most posts.",
  },
  {
    id: "hook-2",
    kind: "statement",
    title: "Patients check Google",
    accent: "before they ever call.",
    body: "A thin profile loses the consult before the phone rings.",
  },
  {
    id: "leak",
    kind: "statement",
    kicker: "The leak",
    title: "You already mean to ask.",
    accent: "The day gets busy. The patient leaves.",
    body: "Hoping for reviews is not a system.",
  },
  {
    id: "speed",
    kind: "stats",
    kicker: "Why this first",
    title: "Start with the asset they already check.",
    stats: [
      { value: "1st", label: "Place most clinic shoppers look" },
      { value: "7d", label: "Ask window, then the sequence stops" },
      { value: "0", label: "Fake reviews. Hard kill." },
    ],
    source: "Reputation before paid acquisition",
  },
  {
    id: "engine",
    kind: "stages",
    kicker: "Clinic Review Engine",
    title: "Four stations. One engine.",
    stages: [
      { num: "01", name: "Connect", body: "GBP access, approved language, list or visit trigger." },
      { num: "02", name: "Ask", body: "Short SMS or email with a direct review link." },
      { num: "03", name: "Follow", body: "One or two nudges. Then stop." },
      { num: "04", name: "Report", body: "Weekly sends, clicks, new reviews." },
    ],
  },
  {
    id: "who",
    kind: "numbered",
    kicker: "Who it is for",
    title: "Clinic owners. Not consumers.",
    items: [
      { num: "01", title: "GLP-1 / peptide clinics", body: "Open, seeing patients, thin or stale Google profile." },
      { num: "02", title: "Med spa / dental pivot", body: "Same engine if Meta friction hits the first niche." },
      { num: "03", title: "Director, not technician", body: "You sell. The system asks." },
    ],
  },
  {
    id: "split",
    kind: "split",
    title: "Same market. Different infrastructure.",
    left: {
      label: "Hope clinic",
      items: ["Asks when someone remembers", "Boosts posts", "Consumer ads", "No weekly count"],
    },
    right: {
      label: "Dexa clinic",
      items: ["Asks after every visit", "Measures sends and clicks", "Clinic-owner language", "A report the owner can read"],
    },
  },
  {
    id: "guard",
    kind: "statement",
    title: "We automate the ask.",
    accent: "The clinic still delivers the care.",
  },
  {
    id: "cta",
    kind: "cta",
    kicker: "Next",
    title: "Book the 30-minute call.",
    accent: "We will tell you if it is a fit.",
    cta: "Book a clinic strategy call",
    href: "/go",
    sub: "Working session. No pressure.",
  },
]
