import { useEffect, useState } from "react"
import VenueCard from "./VenueCard"
import { getVenues, searchVenues } from "../api/venues"
import type { PaginationMeta } from "../api/client"
import type { Venue } from "../types/venue"

type Status = "loading" | "success" | "error"

export default function VenueGrid({ query }: { query: string }) {
  const [venues, setVenues] = useState<Venue[]>([])
  const [meta, setMeta] = useState<PaginationMeta | null>(null)
  const [page, setPage] = useState(1)
  const [status, setStatus] = useState<Status>("loading")
  const [error, setError] = useState("")

  useEffect(() => {
    const controller = new AbortController()
    const options = { page, signal: controller.signal }

    const request = query ? searchVenues(query, options) : getVenues(options)

    request
      .then((response) => {
        setVenues((previous) =>
          page === 1 ? response.data : [...previous, ...response.data]
        )
        setMeta(response.meta)
        setStatus("success")
      })
      .catch((err: Error) => {
        if (err.name === "AbortError") return
        setError(err.message)
        setStatus("error")
      })

    return () => controller.abort()
  }, [query, page])

  const isFirstLoad = status === "loading" && page === 1

  function loadMore() {
    setStatus("loading")
    setPage((current) => current + 1)
  }

  return (
    <section
      aria-labelledby="venues-heading"
      className="px-gutter py-12 md:px-gutter-lg"
    >
      <div className="mb-8 flex flex-col gap-1">
        <h2 id="venues-heading" className="font-arapey text-4xl text-text">
          {query ? `Results for “${query}”` : "Our stays"}
        </h2>
        <p aria-live="polite" className="text-text-muted">
          {isFirstLoad && "Loading venues…"}
          {status === "success" && meta && `${meta.totalCount} venues`}
        </p>
      </div>

      {status === "error" && (
        <p
          role="alert"
          className="rounded-card border border-error-border bg-error-bg p-4 text-error-text"
        >
          We couldn't load the venues. {error}
        </p>
      )}

      {status === "success" && venues.length === 0 && (
        <p className="text-text-muted">
          No venues match “{query}”. Try another destination or venue name.
        </p>
      )}

      {venues.length > 0 && (
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {venues.map((venue) => (
            <li key={venue.id}>
              <VenueCard venue={venue} />
            </li>
          ))}
        </ul>
      )}

      {meta && !meta.isLastPage && venues.length > 0 && (
        <div className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={status === "loading"}
            className="rounded-full border border-primary px-8 py-3 text-primary hover:bg-primary hover:text-on-primary disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {status === "loading" ? "Loading…" : "Load more stays"}
          </button>
        </div>
      )}
    </section>
  )
}
