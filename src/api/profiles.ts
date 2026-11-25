import { apiFetch } from "./client"
import type { Media, Booking, Venue } from "../types/venue"

export function updateAvatar(name: string, avatar: Media) {
  return apiFetch<{ avatar: Media }>(
    `/holidaze/profiles/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      body: JSON.stringify({ avatar }),
    }
  )
}

export type BookingWithVenue = Booking & { venue?: Venue }

export function getProfileBookings(name: string, signal?: AbortSignal) {
  const params = new URLSearchParams({
    _venue: "true",
    sort: "dateFrom",
    sortOrder: "asc",
  })
  return apiFetch<BookingWithVenue[]>(
    `/holidaze/profiles/${encodeURIComponent(name)}/bookings?${params}`,
    { signal }
  )
}
