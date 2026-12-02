import { apiFetch } from "./client"
import type { Media, Booking, Venue } from "../types/venue"

export const updateAvatar = (name: string, avatar: Media) => {
  return apiFetch<{ avatar: Media }>(
    `/holidaze/profiles/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      body: JSON.stringify({ avatar }),
    }
  )
}

export type BookingWithVenue = Booking & { venue?: Venue }

export const getProfileBookings = (name: string, signal?: AbortSignal) => {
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

export type BookingWithCustomer = Booking & {
  customer?: { name: string; email: string; avatar: Media | null }
}

export type VenueWithBookings = Omit<Venue, "bookings"> & {
  bookings?: BookingWithCustomer[]
}

export const getProfileVenues = (name: string, signal?: AbortSignal) => {
  return apiFetch<VenueWithBookings[]>(
    `/holidaze/profiles/${encodeURIComponent(name)}/venues?_bookings=true`,
    { signal }
  )
}
