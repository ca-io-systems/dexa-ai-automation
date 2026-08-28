import React, { useEffect, useRef, useState } from "react"
import { CalendarBlank, Clock } from "@phosphor-icons/react"
import type { BookingVariant } from "../booking-ab"
import { BRAND } from "../data"
import { submitStrategyRequest } from "../lib/submitStrategyRequest"

export const BOOKING_CALENDAR_ID = "dexa-booking-calendar"

type BookingCalendarProps = {
  src?: string
  variant?: BookingVariant
}

/**
 * BookingCalendar({ src, variant })
 * args: src is the GHL widget URL; variant is a or b
 * returns: live iframe when a calendar URL exists, otherwise the designed instrument
 */
export const BookingCalendar: React.FC<BookingCalendarProps> = ({ src = "", variant }) => {
  const [loaded, setLoaded] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (!src) return
    setLoaded(false)
    timeoutRef.current = setTimeout(() => setLoaded(true), 8000)
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [src])

  if (!src) return <CalendarPlaceholder variant={variant} />

  const handleLoaded = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setLoaded(true)
  }

  return (
    <div
      id={BOOKING_CALENDAR_ID}
      className="relative overflow-hidden rounded-[1.75rem] border border-line bg-sheet shadow-[0_20px_40px_-18px_rgba(28,33,29,0.12)]"
      style={{ minHeight: "clamp(680px, 92vh, 900px)" }}
    >
      <iframe
        src={src}
        title="Book a Dexa clinic strategy call"
        allow="payment"
        scrolling="no"
        onLoad={handleLoaded}
        className="block w-full border-0"
        style={{
          width: "100%",
          border: "none",
          overflow: "hidden",
          minHeight: "clamp(680px, 92vh, 900px)",
          opacity: loaded ? 1 : 0,
        }}
      />
      <CalendarLoadingOverlay visible={!loaded} />
    </div>
  )
}

function CalendarLoadingOverlay({ visible }: { visible: boolean }) {
  return (
    <div
      aria-hidden={!visible}
      role="status"
      className="absolute inset-0 overflow-hidden rounded-[1.75rem] bg-sheet transition-opacity duration-700"
      style={{ opacity: visible ? 1 : 0, pointerEvents: visible ? "auto" : "none" }}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-mist">Pulling open times</p>
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-pine">30 min</p>
        </div>
        <div className="grid flex-1 gap-8 px-6 py-8 md:grid-cols-[1.35fr_1fr]">
          <div className="grid grid-cols-7 gap-1.5">
            {Array.from({ length: 35 }, (_, i) => (
              <div key={i} className="cal-shimmer h-10 rounded-lg" />
            ))}
          </div>
          <div className="space-y-2.5">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="cal-shimmer h-12 rounded-xl" />
            ))}
          </div>
        </div>
        <div className="border-t border-line px-6 py-4">
          <div className="h-1.5 overflow-hidden rounded-full bg-line">
            <div className="cal-progress h-full rounded-full bg-pine" />
          </div>
        </div>
      </div>
    </div>
  )
}

const DAY_STATES: Array<"past" | "open" | "off" | "selected"> = [
  "past",
  "past",
  "past",
  "past",
  "past",
  "off",
  "past",
  "past",
  "past",
  "open",
  "past",
  "open",
  "off",
  "past",
  "open",
  "past",
  "selected",
  "open",
  "past",
  "off",
  "past",
  "open",
  "past",
  "open",
  "past",
  "open",
  "off",
  "past",
]

const SLOTS = ["9:00 AM", "10:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"]

type FormState = { name: string; email: string; phone: string }
type FormErrors = Partial<FormState>

function CalendarPlaceholder({ variant }: { variant?: BookingVariant }) {
  const [day, setDay] = useState(17)
  const [slot, setSlot] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "" })
  const [errors, setErrors] = useState<FormErrors>({})
  const [smsOptIn, setSmsOptIn] = useState(false)

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.name.trim()) next.name = "Name is required."
    if (!form.email.trim() || !form.email.includes("@")) next.email = "A valid email is required."
    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10) next.phone = "A 10-digit phone is required."
    return next
  }

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!slot) return
    const next = validate()
    setErrors(next)
    if (Object.keys(next).length > 0) return
    submitStrategyRequest({
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      day,
      slot,
      variant,
      smsOptIn,
    })
  }

  return (
    <div
      id={BOOKING_CALENDAR_ID}
      className="relative overflow-hidden rounded-[1.75rem] border border-line bg-sheet shadow-[0_20px_40px_-18px_rgba(28,33,29,0.12)]"
    >
      <div className="flex items-center justify-between border-b border-line px-6 py-4 sm:px-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-mist">Strategy window</p>
        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-mist">
          <Clock weight="regular" className="h-3.5 w-3.5 text-pine" />
          30 min
        </div>
      </div>

      <div className="grid gap-8 px-6 py-8 sm:px-8 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <p className="text-lg font-semibold tracking-tight text-ink">Pick a day</p>
            <CalendarBlank weight="regular" className="h-5 w-5 text-mist" />
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center font-mono text-[10px] uppercase text-mist">
            {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
              <div key={`${d}-${i}`} className="py-1">
                {d}
              </div>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1.5">
            {DAY_STATES.map((state, i) => {
              const n = i + 1
              const isSelected = day === n
              const canPick = state === "open" || state === "selected"
              const tone = isSelected
                ? "bg-pine font-semibold text-sheet"
                : state === "open"
                  ? "bg-paper text-ink hover:border-pine/40"
                  : "text-mist/50"
              return (
                <button
                  key={i}
                  type="button"
                  disabled={!canPick}
                  onClick={() => {
                    setDay(n)
                    setSlot(null)
                  }}
                  className={`flex h-10 items-center justify-center rounded-lg border border-transparent font-mono text-xs transition-colors disabled:cursor-not-allowed ${tone}`}
                >
                  {n}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <p className="mb-4 text-lg font-semibold tracking-tight text-ink">Available times</p>
          <div className="space-y-2">
            {SLOTS.map((time) => {
              const active = slot === time
              return (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSlot(time)}
                  className={`w-full rounded-xl border px-4 py-3 text-left text-sm transition-colors active:scale-[0.98] ${
                    active
                      ? "border-pine/40 bg-pine/10 text-ink"
                      : "border-line bg-paper text-mist hover:border-pine/30 hover:text-ink"
                  }`}
                >
                  {time}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {slot ? (
        <form onSubmit={onSubmit} className="border-t border-line px-6 py-8 sm:px-8">
          <p className="text-sm font-semibold text-ink">
            Day {day} at {slot}
          </p>
          <p className="mt-1 text-xs text-mist">We send a confirmation as soon as you submit.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {(
              [
                { key: "name", label: "Name", type: "text", help: "As it should appear on the invite." },
                { key: "email", label: "Email", type: "email", help: "Where the calendar invite lands." },
                { key: "phone", label: "Phone", type: "tel", help: "For a same-day confirmation text." },
              ] as const
            ).map((field) => (
              <label key={field.key} className="flex flex-col gap-2">
                <span className="text-xs font-medium text-ink">{field.label}</span>
                <input
                  type={field.type}
                  value={form[field.key]}
                  onChange={(e) => setForm((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  className="rounded-xl border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition-colors focus:border-pine"
                />
                <span className={`text-[11px] ${errors[field.key] ? "text-pine" : "text-mist"}`}>
                  {errors[field.key] || field.help}
                </span>
              </label>
            ))}
          </div>
          <label className="mt-4 flex items-start gap-3 text-sm leading-relaxed text-mist">
            <input
              type="checkbox"
              checked={smsOptIn}
              onChange={(e) => setSmsOptIn(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#2f6b58]"
            />
            <span>
              By checking this box, I consent to receive text messages from {BRAND.legalName} including appointment
              reminders and booking updates. Message frequency varies. Message and data rates may apply. Reply STOP to
              unsubscribe, HELP for help. See our{" "}
              <a href="/privacy" className="underline">
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="/terms" className="underline">
                Terms of Service
              </a>
              .
            </span>
          </label>
          <button
            type="submit"
            className="mt-6 rounded-full bg-pine px-6 py-3 text-sm font-semibold text-sheet transition-colors hover:bg-pine-ink active:scale-[0.98]"
          >
            Confirm this slot
          </button>
        </form>
      ) : (
        <p className="border-t border-line px-6 py-5 text-xs leading-relaxed text-mist sm:px-8">
          Select an open day, then a time. We collect your name, email, and phone, then send you straight to
          confirmation.
        </p>
      )}
    </div>
  )
}
