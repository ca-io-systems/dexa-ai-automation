/** Empty until Martha's GHL calendar is wired. Booking pages use the designed placeholder. */
export const GHL_BOOKING_CALENDAR_URL = ""

export const BRAND = {
  product: "Dexa",
  agency: "Dexa AI Automation",
  legalName: "Dexa AI Automation",
  founder: "Martha Ozokwelu",
  location: "United States",
  phone: "",
  phoneHref: "mailto:ecomnozok@gmail.com",
  email: "ecomnozok@gmail.com",
  emailHref: "mailto:ecomnozok@gmail.com",
  mechanism: "Clinic Review Engine",
} as const

export const NAV = {
  links: [
    { label: "The leak", href: "/#problem" },
    { label: "The engine", href: "/#engine" },
    { label: "Guarantee", href: "/#guarantee" },
    { label: "Letter", href: "/letter" },
  ],
  cta: "Book a clinic strategy call",
}

export const HERO = {
  kicker: "For GLP-1 and peptide clinic owners",
  headline: "Patients check Google",
  headlineAccent: "before they ever call.",
  sub: "Dexa installs a Clinic Review Engine: automatic review requests, profile hygiene, and a weekly report. You stay in the treatment room. The system asks.",
  cta: "Book a clinic strategy call",
  ctaSub: "30 minutes. We map how reviews get requested today. No consumer ads. No pitch theatre.",
}

export const PROOF_STRIP = [
  "Built by an ICU nurse who understands clinic pace",
  "GLP-1 and peptide clinic owners, not consumer shoppers",
  "Google reviews, not boost-this-post campaigns",
  "Clinic-owner ads only. No weight-loss product claims",
  "Director model. You sell. The system does the chase work",
  "GHL and A2P already in the stack",
]

export const PROBLEM = {
  kicker: "The leak",
  headline: "Hoping for reviews is not a system.",
  intro:
    "Most clinics already mean to ask. Then the day gets busy, the patient leaves, and the ask never happens. The Google profile stays thin. The next patient keeps scrolling.",
  leaks: [
    {
      title: "Staff will not remember to ask.",
      body: "A 12-hour floor does not have room for one more manual task after checkout.",
    },
    {
      title: "Boosting a post will not fix a thin profile.",
      body: "Noise is not the same as a public trust signal on Google.",
    },
    {
      title: "Agencies sell traffic, then vanish.",
      body: "You paid for activity. Nobody owned the review request.",
    },
    {
      title: "Weight-loss product ads get you banned.",
      body: "Consumer claims trip Meta. Clinic-owner reputation work does not.",
    },
  ],
}

export const SPEED = {
  kicker: "Why reviews win",
  headline: "They did not lose interest. They chose the clinic that looked safe.",
  stats: [
    { value: "1st", label: "Place most clinic shoppers look before they call" },
    { value: "7d", label: "Window to ask after a visit, then stop" },
    { value: "0", label: "Fake reviews. Ever. That is a hard kill." },
  ],
  source: "Local clinic selection still starts on Google, not on a boosted reel",
}

export const ENGINE = {
  kicker: "The system",
  headline: "Four stations. One engine.",
  stages: [
    {
      num: "01",
      name: "Connect",
      body: "Google Business Profile access, clinic-approved language, and a clean patient list or visit trigger.",
    },
    {
      num: "02",
      name: "Ask",
      body: "After a visit, the patient gets a short SMS or email with a direct review link. No scripts for the front desk.",
    },
    {
      num: "03",
      name: "Follow",
      body: "One or two polite nudges over about seven days. Stop on reply, stop, or no.",
    },
    {
      num: "04",
      name: "Report",
      body: "Weekly snapshot: sends, clicks, new reviews, rating move. You forward the wins to the owner.",
    },
  ],
  safeguard: "We automate the ask. The clinic still delivers the care.",
}

export const JOURNEY = {
  kicker: "One visit",
  headline: "From checkout to a public review, without chasing.",
  caption: "One patient. Visit to request to report.",
  steps: [
    { time: "2:10 PM", title: "Visit ends", body: "Checkout happens. The front desk is already on the next patient." },
    { time: "2:18 PM", title: "The ask goes out", body: "Short SMS. Direct Google review link. Clinic-approved wording." },
    { time: "Day 2", title: "One polite nudge", body: "If they did not click. Then the sequence stops." },
    { time: "Friday", title: "Weekly snapshot", body: "Sends, clicks, new reviews. Martha forwards the wins." },
    { time: "Later", title: "Upsell when ready", body: "Reviews moving. Then we talk Clinic Acquisition System." },
  ],
}

export const IDENTITY = {
  kicker: "Two kinds of clinics",
  headline: "Same market. Different infrastructure.",
  old: {
    label: "The hope clinic",
    points: [
      "Asks when someone remembers",
      "Measures marketing by how many posts went out",
      "Buys consumer ads that Meta rejects",
      "Cannot tell you last week's review count",
    ],
  },
  next: {
    label: "The Dexa clinic",
    points: [
      "Asks after every visit, automatically",
      "Measures sends, clicks, and new reviews",
      "Talks to clinic owners, never consumers",
      "Owns a weekly report the owner can read in two minutes",
    ],
  },
}

export const GUARANTEE = {
  kicker: "The guarantee",
  headline: "If the sequence does not send, we keep working.",
  body: "Give us a usable patient list or visit trigger, and keep GHL and SMS connected. We run the review sequence for 30 days. If we miss the agreed send volume, we extend at no extra service fee until we hit it. We do not promise star counts.",
  bullets: [
    "No fake reviews. No review gating that breaks Google rules.",
    "Clinic-owner language only. No consumer weight-loss claims.",
    "You stay the director. The system does the chase work.",
    "Full terms in writing on the strategy call, before you spend.",
  ],
}

export const CALL = {
  kicker: "The call",
  headline: "This is a working session, not a pitch.",
  covers: [
    {
      title: "How you ask today",
      body: "Front desk, texts, nothing, or a vendor you already paid.",
    },
    {
      title: "Fit for the Review Engine",
      body: "Open clinic, live Google profile, someone who can approve language.",
    },
    {
      title: "Leave with a path",
      body: "Beachhead price, what we install first, and whether ads wait.",
    },
  ],
}

export const FAQ = {
  kicker: "Questions",
  headline: "Straight answers before the call.",
  items: [
    {
      q: "I already bought programs. Nothing produced clients.",
      a: "This is not another course. Dexa starts with one deliverable you can explain in five minutes: a review request system. We do not start with a full A-to-Z stack.",
    },
    {
      q: "Facebook is not in favour of weight-loss products.",
      a: "Correct for consumer ads. We sell to clinic owners about reputation and patient-acquisition infrastructure. We do not run patient-facing weight-loss product ads.",
    },
    {
      q: "Will I have to build funnels at night after a shift?",
      a: "No. You are the director. You sell and own the relationship. The sequence and the team run the chase work.",
    },
    {
      q: "Do you guarantee more five-star reviews?",
      a: "No. We guarantee the sequence runs at the agreed send volume when you keep the system connected. Stars depend on the care, not on us.",
    },
    {
      q: "What happens after reviews start moving?",
      a: "Then we talk Clinic Acquisition System: ads, landing, follow-up, booking. That is the upsell, not the first sale.",
    },
  ],
}

export const FINAL_CTA = {
  kicker: "Get started",
  headline: "Find out if the Review Engine fits this clinic.",
  body: "Pick a time. On the call we walk fulfillment, then we decide if we build.",
  cta: "Book a clinic strategy call",
}

export const BOOK_PAGE = {
  kicker: "Clinic strategy call",
  headline: "Patients check Google first.",
  headlineAccent: "We install the ask.",
  sub: "Book 30 minutes. We map how reviews get requested today and whether the Clinic Review Engine is the right first step.",
  calendarHead: "Pick a time",
  calendarSub: "30 minutes. Working session, not a pitch.",
  coverHeadline: "What we cover",
  covers: [
    "How the clinic asks for Google reviews today, if it asks at all.",
    "Whether a visit trigger or a clean past-patient list is available.",
    "How fulfillment works: connect, ask, follow, report.",
    "Whether ads wait until the engine is live.",
  ],
  guarantee: "If we miss the agreed send volume, we keep working at no extra service fee. We do not promise stars.",
  guaranteeByline: "Martha Ozokwelu, Founder, Dexa AI Automation",
  vslStepLabel: "Step 1. Click through the breakdown",
  vslStepHint: "Arrow keys or the sides of the deck. Same story as the film, no video required.",
  vslOpenFullscreen: "Open fullscreen slides",
  bookStepLabel: "Step 2. Book the call",
}

export const THANK_YOU = {
  kicker: "You are booked",
  headline: "You have done the hard part. Now come prepared.",
  sub: "A confirmation is on the way to your inbox. Accept the invite so the slot holds.",
  deckKicker: "Before the call",
  deckHint: "Five minutes now means the call gets spent on your clinic, not your background.",
  deckOpenFullscreen: "Open fullscreen slides",
  prep: [
    {
      title: "Have the Google profile handy",
      body: "Link, current review count, date of the last review.",
    },
    {
      title: "Know who owns marketing",
      body: "Owner, office manager, or an agency you already pay.",
    },
    {
      title: "Know how you ask today",
      body: "Verbal ask, text, card at checkout, or nothing.",
    },
  ],
}

export const FOOTER = {
  blurb:
    "Dexa AI Automation installs the Clinic Review Engine for GLP-1 and peptide clinics. Built for clinic owners who want public trust without chasing patients.",
  disclaimer:
    "Dexa AI Automation provides marketing and reputation infrastructure. It does not provide medical care, prescribe medication, or run consumer weight-loss advertising. Results vary by clinic and cooperation. Guarantee terms are provided in writing before any engagement begins.",
  legal: "2026 Dexa AI Automation. United States.",
}

export const LEGAL = {
  privacy:
    "Dexa AI Automation collects the name, email, phone number, and notes you submit on this site so we can run your clinic strategy call and follow up about it. We do not sell that information. Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. All other categories of information collected, such as IP address and browser type, exclude text messaging originator opt-in data and consent, and that information will not be shared with any third parties. Questions, corrections, or deletion requests: ecomnozok@gmail.com.",
  terms:
    "Dexa engagements start with the Clinic Review Engine unless we agree otherwise in writing. Guarantee terms are delivered before any fee is due. Dexa supplies marketing and reputation infrastructure only. Clinical care, licensing, and Google policy compliance for the clinic remain the clinic's responsibility. Nothing on this site is a medical claim or a promise of star ratings.",
}
