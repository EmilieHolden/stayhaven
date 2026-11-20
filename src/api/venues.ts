import { apiFetch } from "./client"
import type { Venue } from "../types/venue"

type ListOptions = {
  page?: number
  limit?: number
  signal?: AbortSignal
}

export function getVenues({ page = 1, limit = 12, signal }: ListOptions = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    sort: "created",
    sortOrder: "desc",
  })
  return apiFetch<Venue[]>(`/holidaze/venues?${params}`, { signal })
}

export function searchVenues(
  query: string,
  { page = 1, limit = 12, signal }: ListOptions = {}
) {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    limit: String(limit),
  })
  return apiFetch<Venue[]>(`/holidaze/venues/search?${params}`, { signal })
}

export function getVenue(id: string, signal?: AbortSignal) {
  const params = new URLSearchParams({ _owner: "true", _bookings: "true" })
  return apiFetch<Venue>(`/holidaze/venues/${id}?${params}`, { signal })
}
