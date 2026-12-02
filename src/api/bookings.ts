import { apiFetch } from "./client"
import type { Booking } from "../types/venue"

export type NewBooking = {
  dateFrom: string
  dateTo: string
  guests: number
  venueId: string
}

export const createBooking = (booking: NewBooking) => {
  return apiFetch<Booking>("/holidaze/bookings", {
    method: "POST",
    body: JSON.stringify(booking),
  })
}
