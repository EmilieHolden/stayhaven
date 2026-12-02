import { useState, useEffect } from "react"
import { getProfileVenues, type VenueWithBookings } from "../../api/profiles"
import {
  createVenue,
  deleteVenue,
  updateVenue,
  type VenueInput,
} from "../../api/venues"
import toast from "react-hot-toast"
import { Pencil, Plus, Trash } from "lucide-react"
import Button from "../Button"
import { differenceInCalendarDays, format } from "date-fns"
import { Link } from "react-router"
import { formatPrice } from "../../utils/format"
import VenueForm from "../VenueForm"
import Dialog from "../Dialog"

import type { Status } from "../../types/status"

const ManagerVenues = ({ name }: { name: string }) => {
  const [venues, setVenues] = useState<VenueWithBookings[]>([])
  const [status, setStatus] = useState<Status>("loading")
  const [error, setError] = useState("")
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [editingVenue, setEditingVenue] = useState<VenueWithBookings | null>(
    null
  )
  const [deletingVenue, setDeletingVenue] = useState<VenueWithBookings | null>(
    null
  )
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getProfileVenues(name, controller.signal)
      .then((response) => {
        setVenues(response.data)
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

  const handleCreate = async (input: VenueInput) => {
    const response = await createVenue(input)
    setVenues((current) => [{ ...response.data, bookings: [] }, ...current])
    setIsCreateOpen(false)
    toast.success("Your venue was created.")
  }

  const handleUpdate = async (input: VenueInput) => {
    if (!editingVenue) return
    const response = await updateVenue(editingVenue.id, input)
    setVenues((current) =>
      current.map((venue) =>
        venue.id === editingVenue.id
          ? { ...response.data, bookings: venue.bookings }
          : venue
      )
    )
    setEditingVenue(null)
    toast.success("Your venue was updated.")
  }

  const handleDelete = async () => {
    if (!deletingVenue) return
    setIsDeleting(true)
    try {
      await deleteVenue(deletingVenue.id)
      setVenues((current) =>
        current.filter((venue) => venue.id !== deletingVenue.id)
      )
      setDeletingVenue(null)
      toast.success("Your venue was deleted.")
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Could not delete the venue."
      )
    } finally {
      setIsDeleting(false)
    }
  }

  const today = format(new Date(), "yyyy-MM-dd")

  return (
    <section aria-labelledby="venues-heading" className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h2 id="venues-heading" className="font-arapey text-3xl">
          My venues
        </h2>
        <Button onClick={() => setIsCreateOpen(true)}>
          <Plus size={18} aria-hidden="true" /> Add venue
        </Button>
      </div>

      {status === "loading" && (
        <p aria-live="polite" className="text-text-muted">
          Loading your venues…
        </p>
      )}

      {status === "error" && (
        <p
          role="alert"
          className="rounded-image border border-error-border bg-error-bg px-4 py-3 text-sm text-error-text"
        >
          We couldn't load your venues. {error}
        </p>
      )}

      {status === "success" && venues.length === 0 && (
        <div className="rounded-card border border-border p-6">
          <p className="text-text-muted">You haven't added any venues yet.</p>
        </div>
      )}

      {venues.length > 0 && (
        <ul className="flex flex-col gap-5">
          {venues.map((venue) => {
            const image = venue.media.find((item) => item.url)
            const location = [venue.location.city, venue.location.country]
              .filter(Boolean)
              .join(", ")
            const upcoming = (venue.bookings ?? [])
              .filter((booking) => booking.dateTo.slice(0, 10) >= today)
              .sort((a, b) => a.dateFrom.localeCompare(b.dateFrom))

            return (
              <li
                key={venue.id}
                className="flex min-w-0 flex-col gap-4 rounded-card border border-border p-4 md:flex-row"
              >
                <div className="flex min-w-0 gap-4 md:w-80 md:shrink-0">
                  <div className="h-24 w-24 shrink-0 overflow-hidden rounded-image bg-forest-100">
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
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="font-arapey text-xl leading-tight break-words">
                      <Link
                        to={`/venues/${venue.id}`}
                        className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                      >
                        {venue.name}
                      </Link>
                    </h3>
                    <p className="text-sm text-text-muted break-words">
                      {location || "Location not set"}
                    </p>
                    <p className="text-sm">
                      {formatPrice(venue.price)} / night
                    </p>
                    <div className="mt-2 flex gap-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => setEditingVenue(venue)}
                        aria-label={`Edit ${venue.name}`}
                      >
                        <Pencil size={14} aria-hidden="true" /> Edit
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeletingVenue(venue)}
                        aria-label={`Delete ${venue.name}`}
                        className="hover:text-error-text"
                      >
                        <Trash size={14} aria-hidden="true" /> Delete
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2 md:border-l md:border-border md:pl-4">
                  <h4 className="text-sm font-medium">
                    Upcoming bookings ({upcoming.length})
                  </h4>
                  {upcoming.length === 0 ? (
                    <p className="text-sm text-text-muted">
                      No upcoming bookings.
                    </p>
                  ) : (
                    <ul className="flex flex-col divide-y divide-border">
                      {upcoming.map((booking) => {
                        const from = new Date(booking.dateFrom)
                        const to = new Date(booking.dateTo)
                        const nights = differenceInCalendarDays(to, from)
                        return (
                          <li
                            key={booking.id}
                            className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-2 text-sm"
                          >
                            <span>
                              <time dateTime={booking.dateFrom.slice(0, 10)}>
                                {format(from, "d MMM")}
                              </time>
                              {" – "}
                              <time dateTime={booking.dateTo.slice(0, 10)}>
                                {format(to, "d MMM yyyy")}
                              </time>
                              <span className="text-text-muted">
                                {" · "}
                                {nights} {nights === 1 ? "night" : "nights"}
                              </span>
                            </span>
                            <span className="text-text-muted">
                              {booking.guests}{" "}
                              {booking.guests === 1 ? "guest" : "guests"}
                              {booking.customer &&
                                ` · ${booking.customer.name}`}
                            </span>
                          </li>
                        )
                      })}
                    </ul>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      )}
      <Dialog
        open={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        title="Add a venue"
      >
        {isCreateOpen && (
          <VenueForm
            submitLabel="Create venue"
            onSubmit={handleCreate}
            onCancel={() => setIsCreateOpen(false)}
          />
        )}
      </Dialog>
      <Dialog
        open={!!editingVenue}
        onClose={() => setEditingVenue(null)}
        title="Edit venue"
      >
        {editingVenue && (
          <VenueForm
            key={editingVenue.id}
            initialVenue={editingVenue}
            submitLabel="Save changes"
            onSubmit={handleUpdate}
            onCancel={() => setEditingVenue(null)}
          />
        )}
      </Dialog>

      <Dialog
        open={!!deletingVenue}
        onClose={() => setDeletingVenue(null)}
        title="Delete venue"
      >
        {deletingVenue && (
          <div className="flex flex-col gap-6">
            <p>
              Are you sure you want to delete {deletingVenue.name}? This can't
              be undone.
            </p>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                variant="secondary"
                onClick={() => setDeletingVenue(null)}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                onClick={handleDelete}
                isLoading={isDeleting}
              >
                Delete venue
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </section>
  )
}

export default ManagerVenues
