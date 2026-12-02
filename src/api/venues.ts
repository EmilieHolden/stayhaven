import { apiFetch } from "./client"
import type { Venue, Media } from "../types/venue"

type ListOptions = {
  page?: number
  limit?: number
  signal?: AbortSignal
}

export const getVenues = ({ page = 1, limit = 12, signal }: ListOptions = {}) => {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    sort: "created",
    sortOrder: "desc",
  })
  return apiFetch<Venue[]>(`/holidaze/venues?${params}`, { signal })
}

export const searchVenues = (
  query: string,
  { page = 1, limit = 12, signal }: ListOptions = {}
) => {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(limit),
  })
  return apiFetch<Venue[]>(`/holidaze/venues/search?${params}`, { signal })
}

export const getVenue = (id: string, signal?: AbortSignal) => {
  const params = new URLSearchParams({ _owner: "true", _bookings: "true" })
  return apiFetch<Venue>(`/holidaze/venues/${id}?${params}`, { signal })
}

export type VenueInput = {
  name: string
  description: string
  media: Media[]
  price: number
  maxGuests: number
  rating: number
  meta: Venue["meta"]
  location: { address: string; city: string; zip: string; country: string }
}

export const createVenue = (venue: VenueInput) => {
  return apiFetch<Venue>("/holidaze/venues", {
    method: "POST",
    body: JSON.stringify(venue),
  })
}

export const updateVenue = (id: string, venue: VenueInput) => {
  return apiFetch<Venue>(`/holidaze/venues/${id}`, {
    method: "PUT",
    body: JSON.stringify(venue),
  })
}

export const deleteVenue = (id: string) => {
  return apiFetch<null>(`/holidaze/venues/${id}`, { method: "DELETE" })
}
