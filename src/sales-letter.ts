export type LetterBlock =
  | { type: "p"; text: string; strong?: boolean }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }

export const letterHero = {
  kicker: "A letter from Martha",
  title: "Patients check Google before they call.",
  accent: "Most clinics still hope.",
}

export const letterSections: LetterBlock[] = [
  {
    type: "p",
    strong: true,
    text: "If you run a GLP-1 or peptide clinic, you already know this. The next patient does not start with your ad. They start with your name on Google.",
  },
  {
    type: "p",
    text: "A thin profile does not mean the care is weak. It means the ask never became a system. Staff mean to mention it. Then the next patient is already in the chair.",
  },
  {
    type: "h3",
    text: "I am not a generic marketer.",
  },
  {
    type: "p",
    text: "I am an ICU nurse. I know what a 12-hour shift does to extra tasks. I will not sell you a course that tells you to cold call 50 clinics a day. I already bought that. It does not work, and it is another job.",
  },
  {
    type: "p",
    text: "Dexa starts with one thing you can fulfill: the Clinic Review Engine. Automatic review requests. Profile hygiene. A weekly report you can forward to the owner.",
  },
  {
    type: "h3",
    text: "What we will not do.",
  },
  {
    type: "ul",
    items: [
      "Fake reviews, or gating that breaks Google rules.",
      "Consumer weight-loss ads that get the clinic banned.",
      "A $99 chatbot you resell with no outcome.",
      "A promise of star counts. Stars come from care.",
    ],
  },
  {
    type: "h3",
    text: "What happens on the call.",
  },
  {
    type: "p",
    text: "We walk fulfillment. Connect, ask, follow, report. If it fits, we lock a beachhead price and install. If ads wait until the engine is live, they wait. The first win is a clinic that can see the ask happening every week.",
  },
  {
    type: "p",
    strong: true,
    text: "If that is the problem you actually have, book the 30 minutes.",
  },
]
