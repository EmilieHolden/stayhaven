import { useState, useEffect } from "react"
import { Link } from "react-router"
import { getProfileBookings, type BookingWithVenue } from "../../api/profiles"
import { ButtonLink } from "../Button"
import { differenceInCalendarDays, format } from "date-fns"

import type { Status } from "../../types/status"

const UpcomingBookings = ({ name }: { name: string }) => {
  const [bookings, setBookings] = useState<BookingWithVenue[]>([])
  const [status, setStatus] = useState<Status>("loading")
  const [error, setError] = useState("")

  useEffect(() => {
    const controller = new AbortController()

    getProfileBookings(name, controller.signal)
      .then((response) => {
        const today = format(new Date(), "yyyy-MM-dd")
        setBookings(
          response.data.filter(
            (booking) => booking.dateTo.slice(0, 10) >= today
          )
        )
        setStatus("success")
      })
      .catch((err: Error) => {
        if (err.name === "AbortError") return
        if (import.meta.env.DEV) console.error(err)
        setError(err.message)
        setStatus("error")
      })

    return () => controller.abort()
  }, [name])

  return (
    <section aria-labelledby="bookings-heading" className="flex flex-col gap-5">
      <h2 id="bookings-heading" className="font-arapey text-3xl">
        Upcoming stays
      </h2>

      {status === "loading" && (
        <p aria-live="polite" className="text-text-muted">
          Loading your stays…
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="rounded-image border border-error-border bg-error-bg px-4 py-3 text-sm text-error-text"
        >
          We couldn't load your stays. {error}
        </p>
      )}

      {status === "success" && bookings.length === 0 && (
        <div className="flex flex-col items-start gap-4 rounded-card border border-border p-6">
          <p className="text-text-muted">You have no upcoming stays yet.</p>
          <ButtonLink to="/">Find a stay</ButtonLink>
        </div>
      )}

      {bookings.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2">
          {bookings.map((booking) => {
            const venue = booking.venue
            const image = venue?.media.find((item) => item.url)
            const from = new Date(booking.dateFrom)
            const to = new Date(booking.dateTo)
            const nights = differenceInCalendarDays(to, from)

            return (
              <li
                key={booking.id}
                className="relative flex min-w-0 gap-4 rounded-card border border-border p-3 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-image bg-forest-700">
                  {image ? (
                    <img
                      src={image.url}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="h-full w-full bg-forest-100" />
                  )}
                </div>

                <div className="flex min-w-0 flex-col justify-center gap-1">
                  <h3 className="font-arapey text-xl leading-tight break-words">
                    {venue ? (
                      <Link
                        to={`/venues/${venue.id}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {venue.name}
                      </Link>
                    ) : (
                      "Venue no longer available"
                    )}
                  </h3>
                  <p className="text-sm">
                    <time dateTime={booking.dateFrom.slice(0, 10)}>
                      {format(from, "d MMM")}
                    </time>
                    {" – "}
                    <time dateTime={booking.dateTo.slice(0, 10)}>
                      {format(to, "d MMM yyyy")}
                    </time>
                  </p>
                  <p className="text-sm text-text-muted">
                    {nights} {nights === 1 ? "night" : "nights"} ·{" "}
                    {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
                  </p>
                </div>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}

export default UpcomingBookings
