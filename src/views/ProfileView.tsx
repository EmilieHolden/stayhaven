import { useState, useEffect, type SubmitEvent } from "react"
import toast from "react-hot-toast"
import { Pencil, Plus, Trash } from "lucide-react"
import { useAuth } from "../context/useAuth"
import {
  getProfileBookings,
  updateAvatar,
  type BookingWithVenue,
  type VenueWithBookings,
  getProfileVenues,
} from "../api/profiles"
import Button, { ButtonLink } from "../components/Button"
import FormField from "../components/FormField"
import Dialog from "../components/Dialog"
import { Link } from "react-router"
import { differenceInCalendarDays, format } from "date-fns"
import { formatPrice } from "../utils/format"
import {
  type VenueInput,
  createVenue,
  updateVenue,
  deleteVenue,
} from "../api/venues"
import VenueForm from "../components/VenueForm"

export default function ProfileView() {
  const { user, logout } = useAuth()
  const [isAvatarOpen, setIsAvatarOpen] = useState(false)
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null)

  if (!user) return null

  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter py-12 md:px-gutter-lg">
      <div className="flex items-start gap-6 flex-row">
        <div className="relative">
          {user.avatar?.url && user.avatar.url !== failedAvatarUrl ? (
            <img
              src={user.avatar.url}
              alt=""
              onError={() => setFailedAvatarUrl(user.avatar?.url ?? null)}
              className="h-28 w-28 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-28 w-28 items-center justify-center rounded-full bg-forest-100 font-arapey text-5xl text-forest-700"
            >
              {user.name.charAt(0).toUpperCase()}
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsAvatarOpen(true)}
            aria-label="Edit profile picture"
            className="absolute bottom-0 right-0 rounded-full border-2 border-surface bg-primary p-2 text-on-primary hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="font-arapey text-4xl break-words md:text-5xl">
            {user.name}
          </h1>
          <p className="text-text-muted break-words">{user.email}</p>
          <p className="text-sm uppercase tracking-wide text-text-muted">
            {user.venueManager ? "Venue manager" : "Traveller"}
          </p>
        </div>
      </div>
      <Button variant="secondary" onClick={logout} className="max-w-fit">
        Log out
      </Button>
      {!user.venueManager && <UpcomingBookings name={user.name} />}
      {user.venueManager && <ManagerVenues name={user.name} />}

      <Dialog
        open={isAvatarOpen}
        onClose={() => setIsAvatarOpen(false)}
        title="Edit profile picture"
      >
        <AvatarForm onDone={() => setIsAvatarOpen(false)} />
      </Dialog>
    </section>
  )
}

function AvatarForm({ onDone }: { onDone: () => void }) {
  const { user, saveUser } = useAuth()
  const [error, setError] = useState("")
  const [formError, setFormError] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  if (!user) return null

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!user) return

    const formData = new FormData(event.currentTarget)
    const url = String(formData.get("url") ?? "").trim()

    if (!URL.canParse(url) || !url.startsWith("http")) {
      setError("Enter your image URL")
      ;(
        event.currentTarget.elements.namedItem("url") as HTMLInputElement | null
      )?.focus()
      return
    }

    setError("")
    setFormError("")
    setIsSaving(true)
    try {
      const avatar = { url, alt: `Profile picture of ${user.name}` }
      await updateAvatar(user.name, avatar)
      saveUser({ ...user, avatar })
      toast.success("Profile picture updated.")
      onDone()
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      {formError && (
        <p
          role="alert"
          className="rounded-image border border-error-border bg-error-bg px-4 py-3 text-sm text-error-text"
        >
          {formError}
        </p>
      )}
      <FormField
        label="Image URL"
        name="url"
        type="url"
        required
        defaultValue={user.avatar?.url ?? ""}
        hint="Enter your image URL here"
        error={error}
      />
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSaving}>
          Save
        </Button>
      </div>
    </form>
  )
}

type Status = "loading" | "success" | "error"

function UpcomingBookings({ name }: { name: string }) {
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

function ManagerVenues({ name }: { name: string }) {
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

  async function handleCreate(input: VenueInput) {
    const response = await createVenue(input)
    setVenues((current) => [{ ...response.data, bookings: [] }, ...current])
    setIsCreateOpen(false)
    toast.success("Your venue was created.")
  }

  async function handleUpdate(input: VenueInput) {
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

  async function handleDelete() {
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
