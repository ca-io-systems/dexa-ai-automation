export type SlideStat = { value: string; label: string }
export type SlideStage = { num: string; name: string; body: string }
export type SlideItem = { num: string; title: string; body: string }

export type Slide =
  | { id: string; kind: "title"; kicker?: string; title: string; accent?: string; sub?: string }
  | { id: string; kind: "statement"; kicker?: string; title: string; accent?: string; body?: string }
  | { id: string; kind: "bullets"; kicker?: string; title: string; accent?: string; items: string[] }
  | { id: string; kind: "numbered"; kicker?: string; title: string; accent?: string; items: SlideItem[] }
  | { id: string; kind: "stages"; kicker?: string; title: string; accent?: string; stages: SlideStage[] }
  | { id: string; kind: "stats"; kicker?: string; title: string; accent?: string; stats: SlideStat[]; source?: string }
  | { id: string; kind: "split"; kicker?: string; title: string; accent?: string; left: { label: string; items: string[] }; right: { label: string; items: string[] } }
  | { id: string; kind: "quote"; quote: string; name: string; role: string }
  | { id: string; kind: "cta"; kicker?: string; title: string; accent?: string; body?: string; cta: string; href: string; sub?: string }

export type DeckMeta = {
  id: "vsl" | "precall"
  label: string
  title: string
  description: string
}
