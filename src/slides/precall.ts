import type { DeckMeta, Slide } from "./types"

export const PRECALL_META: DeckMeta = {
  id: "precall",
  label: "Pre-call deck",
  title: "Before your Dexa call",
  description: "Five-minute prep so the call gets spent on your clinic.",
}

export const PRECALL_SLIDES: Slide[] = [
  {
    id: "open",
    kind: "title",
    kicker: "Before the call",
    title: "If you are reading this,",
    accent: "two things are already true.",
    sub: "Five minutes now. The call stays on your clinic instead of your background.",
  },
  {
    id: "two",
    kind: "numbered",
    title: "Two signals.",
    items: [
      { num: "01", title: "You want a better way", body: "Reviews on a system, not on memory." },
      { num: "02", title: "You can feel the gap", body: "Patients leave. Nobody asks. Google stays quiet." },
    ],
  },
  {
    id: "bring",
    kind: "bullets",
    kicker: "Bring these",
    title: "Have three things in front of you.",
    items: [
      "Your Google Business Profile link and current review count",
      "Who owns marketing decisions at the clinic",
      "How you ask today, if you ask at all",
    ],
  },
  {
    id: "cta",
    kind: "cta",
    title: "See you on the call.",
    accent: "Come ready to be specific.",
    cta: "Back to confirmation",
    href: "/thank-you",
  },
]
