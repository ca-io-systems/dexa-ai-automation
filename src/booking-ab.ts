export type BookingVariant = "a" | "b"

export const BOOKING_AB_STORAGE_KEY = "dexa_booking_funnel"
export const BOOKING_FUNNEL_QUERY_PARAM = "booking_funnel"
export const BOOK_ROUTE = "/book" as const

export const BOOKING_AB_PATHS = {
  a: "/book-a",
  b: "/book-b",
} as const

function isBookingVariant(value: string | null): value is BookingVariant {
  return value === "a" || value === "b"
}

/** getStoredBookingVariant() -> BookingVariant | null */
export function getStoredBookingVariant(): BookingVariant | null {
  try {
    const raw = window.localStorage.getItem(BOOKING_AB_STORAGE_KEY)
    return isBookingVariant(raw) ? raw : null
  } catch {
    return null
  }
}

/** stampBookingVariant(variant) -> void */
export function stampBookingVariant(variant: BookingVariant): void {
  try {
    window.localStorage.setItem(BOOKING_AB_STORAGE_KEY, variant)
  } catch {
    return
  }
}

/** assignBookingVariant() -> BookingVariant */
export function assignBookingVariant(): BookingVariant {
  const existing = getStoredBookingVariant()
  if (existing) return existing
  const variant: BookingVariant = Math.random() < 0.5 ? "a" : "b"
  stampBookingVariant(variant)
  return variant
}

/** bookingPathForVariant(variant) -> "/book-a" | "/book-b" */
export function bookingPathForVariant(variant: BookingVariant) {
  return BOOKING_AB_PATHS[variant]
}

/** calendarUrlForVariant(baseUrl, variant) -> string */
export function calendarUrlForVariant(baseUrl: string, variant: BookingVariant) {
  const trimmed = baseUrl.trim()
  if (!trimmed) return ""
  try {
    const url = new URL(trimmed)
    url.searchParams.set(BOOKING_FUNNEL_QUERY_PARAM, variant)
    return url.toString()
  } catch {
    const joiner = trimmed.includes("?") ? "&" : "?"
    return `${trimmed}${joiner}${BOOKING_FUNNEL_QUERY_PARAM}=${encodeURIComponent(variant)}`
  }
}
