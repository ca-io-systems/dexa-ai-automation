import { useEffect, useState } from "react"
import { GHL_BOOKING_CALENDAR_URL } from "../data"
import { calendarUrlForVariant, stampBookingVariant, type BookingVariant } from "../booking-ab"

/**
 * useBookingCalendarSrc(variant)
 * args: variant is "a" or "b"
 * returns: GHL iframe src with booking_funnel stamped, or "" when no calendar URL is set
 */
export function useBookingCalendarSrc(variant: BookingVariant): string {
  const [src, setSrc] = useState(() => calendarUrlForVariant(GHL_BOOKING_CALENDAR_URL, variant))

  useEffect(() => {
    stampBookingVariant(variant)
    setSrc(calendarUrlForVariant(GHL_BOOKING_CALENDAR_URL, variant))
  }, [variant])

  return src
}
