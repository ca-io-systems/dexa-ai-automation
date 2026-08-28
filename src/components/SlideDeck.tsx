import React, { useCallback, useEffect, useState } from "react"
import { ArrowLeft, ArrowRight, ArrowsOut, X } from "@phosphor-icons/react"
import { BRAND } from "../data"
import type { DeckMeta, Slide } from "../slides/types"
import { BrandMark } from "./BrandMark"
import { CTAButton } from "./CTAButton"

type SlideDeckProps = {
  meta: DeckMeta
  slides: Slide[]
  mode?: "page" | "embed"
}

function TitleBlock({
  kicker,
  title,
  accent,
  sub,
  large,
  compact,
}: {
  kicker?: string
  title: string
  accent?: string
  sub?: string
  large?: boolean
  compact?: boolean
}) {
  const titleClass = compact
    ? large
      ? "text-2xl md:text-3xl"
      : "text-xl md:text-2xl"
    : large
      ? "text-4xl md:text-6xl"
      : "text-3xl md:text-5xl"

  return (
    <div className={compact ? "max-w-3xl" : "max-w-5xl"}>
      {kicker && <p className={`kicker ${compact ? "mb-3" : "mb-6"}`}>{kicker}</p>}
      <h1 className={`display text-balance text-ink ${titleClass}`}>
        {title}
        {accent ? (
          <>
            {" "}
            <em className="drama text-pine">{accent}</em>
          </>
        ) : null}
      </h1>
      {sub && (
        <p className={`max-w-[65ch] text-mist ${compact ? "mt-3 text-sm md:text-base" : "mt-6 text-lg md:text-xl"}`}>
          {sub}
        </p>
      )}
    </div>
  )
}

function SlideBody({ slide, compact }: { slide: Slide; compact?: boolean }) {
  const gap = compact ? "mt-5" : "mt-10"
  const bodyGap = compact ? "mt-4" : "mt-8"

  switch (slide.kind) {
    case "title":
      return (
        <TitleBlock kicker={slide.kicker} title={slide.title} accent={slide.accent} sub={slide.sub} large compact={compact} />
      )
    case "statement":
      return (
        <div className="max-w-4xl">
          <TitleBlock kicker={slide.kicker} title={slide.title} accent={slide.accent} compact={compact} />
          {slide.body && (
            <p className={`max-w-[65ch] leading-relaxed text-mist ${bodyGap} ${compact ? "text-sm md:text-base" : "text-lg md:text-xl"}`}>
              {slide.body}
            </p>
          )}
        </div>
      )
    case "bullets":
      return (
        <div className="max-w-4xl">
          <TitleBlock kicker={slide.kicker} title={slide.title} accent={slide.accent} compact={compact} />
          <ul className={`max-w-3xl divide-y divide-line border-t border-line ${gap}`}>
            {slide.items.map((item) => (
              <li key={item} className={`text-ink ${compact ? "py-3 text-sm" : "py-4 text-base md:text-lg"}`}>
                <span className="mr-3 font-mono text-pine">{">"}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )
    case "numbered":
      return (
        <div className="max-w-5xl">
          <TitleBlock kicker={slide.kicker} title={slide.title} accent={slide.accent} compact={compact} />
          <ol className={`grid max-w-3xl gap-8 ${gap}`}>
            {slide.items.map((item) => (
              <li key={`${item.num}-${item.title}`} className="border-t border-line pt-5">
                <p className="font-mono text-sm text-pine">{item.num}</p>
                <p className={`mt-2 font-semibold tracking-tight text-ink ${compact ? "text-base" : "text-lg"}`}>
                  {item.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-mist">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      )
    case "stages":
      return (
        <div className="max-w-5xl">
          <TitleBlock kicker={slide.kicker} title={slide.title} accent={slide.accent} compact={compact} />
          <ol className={`grid max-w-3xl gap-8 ${gap}`}>
            {slide.stages.map((stage) => (
              <li key={stage.num} className="border-t border-line pt-5">
                <p className="font-mono text-sm text-pine">
                  {stage.num} · {stage.name}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-mist">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      )
    case "stats": {
      const [lead, ...rest] = slide.stats
      return (
        <div className="max-w-5xl">
          <TitleBlock kicker={slide.kicker} title={slide.title} accent={slide.accent} compact={compact} />
          <div className={compact ? "mt-6" : "mt-12"}>
            <div className="border-t border-line pt-6">
              <p className={`font-mono tracking-tight text-ink ${compact ? "text-3xl" : "text-4xl md:text-5xl"}`}>
                {lead.value}
              </p>
              <p className="mt-2 max-w-[28ch] text-sm leading-relaxed text-mist">{lead.label}</p>
            </div>
            <div className="mt-8 grid grid-cols-2 divide-x divide-line">
              {rest.map((stat) => (
                <div key={stat.label} className="first:pr-6 last:pl-6">
                  <p className="font-mono text-2xl tracking-tight text-ink">{stat.value}</p>
                  <p className="mt-2 text-sm leading-relaxed text-mist">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          {slide.source && <p className="mt-6 font-mono text-xs uppercase tracking-[0.18em] text-mist">{slide.source}</p>}
        </div>
      )
    }
    case "split":
      return (
        <div className="max-w-5xl">
          <TitleBlock kicker={slide.kicker} title={slide.title} accent={slide.accent} compact={compact} />
          <div className={`grid gap-10 md:grid-cols-2 ${gap}`}>
            {[slide.left, slide.right].map((col, idx) => (
              <div key={col.label} className={`border-t pt-5 ${idx === 1 ? "border-pine/40" : "border-line"}`}>
                <p className={`font-mono text-xs uppercase tracking-[0.18em] ${idx === 1 ? "text-pine" : "text-mist"}`}>
                  {col.label}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className={idx === 1 ? "text-sm leading-relaxed text-ink" : "text-sm leading-relaxed text-mist"}
                    >
                      <span className="mr-2 text-pine">{">"}</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )
    case "quote":
      return (
        <figure className="max-w-3xl">
          <blockquote className={`display leading-snug text-ink ${compact ? "text-xl md:text-2xl" : "text-2xl md:text-4xl"}`}>
            {slide.quote}
          </blockquote>
          <figcaption className="mt-6 text-sm text-mist">
            <span className="font-semibold text-ink">{slide.name}</span> · {slide.role}
          </figcaption>
        </figure>
      )
    case "cta":
      return (
        <div className="max-w-3xl">
          <TitleBlock kicker={slide.kicker} title={slide.title} accent={slide.accent} large compact={compact} />
          {slide.body && (
            <p className={`max-w-[65ch] leading-relaxed text-mist ${bodyGap} ${compact ? "text-sm" : "text-lg"}`}>
              {slide.body}
            </p>
          )}
          <div className={compact ? "mt-6" : "mt-10"}>
            <CTAButton label={slide.cta} href={slide.href} sub={slide.sub} large={!compact} />
          </div>
        </div>
      )
    default:
      return null
  }
}

/**
 * SlideDeck({ meta, slides, mode })
 * args: deck meta, slide list, page or embed
 * returns: keyboard / side-click / button advance deck
 */
export const SlideDeck: React.FC<SlideDeckProps> = ({ meta, slides, mode = "page" }) => {
  const [index, setIndex] = useState(0)
  const [focused, setFocused] = useState(mode === "page")
  const slide = slides[index]
  const atStart = index === 0
  const atEnd = index === slides.length - 1
  const embedded = mode === "embed"

  const go = useCallback(
    (delta: number) => {
      setIndex((prev) => Math.min(slides.length - 1, Math.max(0, prev + delta)))
    },
    [slides.length],
  )

  useEffect(() => {
    if (embedded) return
    document.title = meta.title
  }, [meta.title, embedded])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (embedded && !focused) return
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault()
        go(1)
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault()
        go(-1)
      } else if (e.key === "Home") {
        e.preventDefault()
        setIndex(0)
      } else if (e.key === "End") {
        e.preventDefault()
        setIndex(slides.length - 1)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [go, slides.length, embedded, focused])

  const exitHref = meta.id === "precall" ? "/thank-you" : "/book-b"

  const enterFullscreen = () => {
    if (embedded) {
      window.open(`/slides/${meta.id}`, "_blank", "noopener,noreferrer")
      return
    }
    const root = document.documentElement
    if (!document.fullscreenElement) {
      void root.requestFullscreen?.()
    } else {
      void document.exitFullscreen?.()
    }
  }

  const onStageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.closest("a, button, input, textarea, select, label, [data-no-advance]")) return
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    if (x < rect.width * 0.28) {
      if (!atStart) go(-1)
      return
    }
    if (!atEnd) go(1)
  }

  const shellClass = embedded
    ? "relative overflow-hidden rounded-[1.75rem] border border-line bg-sheet text-ink outline-none shadow-[0_20px_40px_-18px_rgba(28,33,29,0.12)] focus-visible:ring-2 focus-visible:ring-pine/30"
    : "relative min-h-[100dvh] overflow-hidden bg-paper text-ink"

  const Shell = embedded ? "div" : "main"

  return (
    <Shell
      className={shellClass}
      tabIndex={embedded ? 0 : undefined}
      onFocus={() => embedded && setFocused(true)}
      onBlur={() => embedded && setFocused(false)}
      onMouseEnter={() => embedded && setFocused(true)}
      aria-label={embedded ? `${BRAND.product} ${meta.label}` : undefined}
    >
      <header className={`relative z-20 flex items-center justify-between ${embedded ? "px-4 py-3" : "px-5 py-4 md:px-8"}`}>
        <BrandMark compact />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={enterFullscreen}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-medium text-mist transition-colors hover:border-ink/20 hover:text-ink"
            aria-label={embedded ? "Open fullscreen slides" : "Toggle fullscreen"}
          >
            <ArrowsOut weight="regular" className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{embedded ? "Open full" : "Fullscreen"}</span>
          </button>
          {!embedded && (
            <a
              href={exitHref}
              className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-xs font-medium text-mist transition-colors hover:border-ink/20 hover:text-ink"
              aria-label="Exit deck"
            >
              <X weight="regular" className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Exit</span>
            </a>
          )}
        </div>
      </header>

      <div
        role="presentation"
        onClick={onStageClick}
        className={`relative z-10 flex cursor-pointer items-center px-4 md:px-8 ${
          embedded ? "min-h-[420px] py-6 md:min-h-[520px]" : "min-h-[calc(100dvh-140px)] px-5 py-8 md:px-10"
        }`}
      >
        <div key={slide.id} className="slide-fade w-full">
          <SlideBody slide={slide} compact={embedded} />
        </div>
      </div>

      <footer className={`relative z-20 border-t border-line ${embedded ? "px-4 py-3" : "px-5 py-4 md:px-8"}`}>
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => go(-1)}
            disabled={atStart}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-mist transition-colors hover:border-ink/20 hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
          >
            <ArrowLeft weight="regular" className="h-4 w-4" />
            Prev
          </button>
          <div className="flex flex-1 flex-col items-center gap-2">
            <div className="h-1 w-full max-w-md overflow-hidden rounded-full bg-line">
              <div
                className="h-full rounded-full bg-pine transition-[width] duration-300"
                style={{ width: `${((index + 1) / slides.length) * 100}%` }}
              />
            </div>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-mist">
              {index + 1} / {slides.length} · click to advance
            </p>
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            disabled={atEnd}
            className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm text-mist transition-colors hover:border-ink/20 hover:text-ink disabled:cursor-not-allowed disabled:opacity-30"
          >
            Next
            <ArrowRight weight="regular" className="h-4 w-4" />
          </button>
        </div>
      </footer>
    </Shell>
  )
}
