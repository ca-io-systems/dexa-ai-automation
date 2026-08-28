import { BRAND } from "../data"
import type { BookingVariant } from "../booking-ab"

export type StrategyRequest = {
  name: string
  email: string
  phone: string
  day: number
  slot: string
  variant?: BookingVariant
  smsOptIn?: boolean
}

/**
 * submitStrategyRequest(input)
 * args: name, email, phone, day, slot, optional variant, optional smsOptIn
 * returns: void
 * Opens mailto to Martha, then sends the visitor to /thank-you.
 */
export function submitStrategyRequest(input: StrategyRequest): void {
  const subject = `Dexa clinic strategy call. ${input.slot}`
  const body = [
    `Name: ${input.name}`,
    `Email: ${input.email}`,
    `Phone: ${input.phone}`,
    `Day: ${input.day}`,
    `Slot: ${input.slot}`,
    input.variant ? `Arm: ${input.variant}` : null,
    `SMS opt-in: ${input.smsOptIn ? "yes" : "no"}`,
  ]
    .filter((line): line is string => Boolean(line))
    .join("\n")

  const mailto = `${BRAND.emailHref}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  window.open(mailto, "_blank", "noopener,noreferrer")
  window.location.assign("/thank-you")
}
