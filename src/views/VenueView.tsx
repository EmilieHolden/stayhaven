import { useEffect, useState, type SubmitEvent } from "react"
import { Link, useParams, useLocation } from "react-router"
import { ArrowLeft, Car, Coffee, PawPrint, Users, Wifi } from "lucide-react"
import { getVenue } from "../api/venues"
import { formatPrice } from "../utils/format"
import type { Venue, Booking } from "../types/venue"
import Rating from "../components/Rating"
import { ApiError } from "../api/client"
import NotFoundView from "./NotFoundView"
import { createBooking, type NewBooking } from "../api/bookings"
import Calendar from "../components/Calendar"
import type { DateRange } from "react-day-picker"
import { useAuth } from "../context/useAuth"
import toast from "react-hot-toast"
import FormField from "../components/FormField"
import Button, { ButtonLink } from "../components/Button"
import Dialog from "../components/Dialog"
import { format, differenceInCalendarDays } from "date-fns"

type Status = "loading" | "success" | "error"

export default function VenueView() {
  const { id = "" } = useParams()
  return <VenueDetails key={id} id={id} />
}

function VenueDetails({ id }: { id: string }) {
  const [venue, setVenue] = useState<Venue | null>(null)
  const [status, setStatus] = useState<Status>("loading")
  const [error, setError] = useState("")
  const [activeImage, setActiveImage] = useState(0)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const controller = new AbortController()

    getVenue(id, controller.signal)
      .then((response) => {
        setVenue(response.data)
        setStatus("success")
      })
      .catch((err: Error) => {
        if (err.name === "AbortError") return
        if (import.meta.env.DEV) console.error(err)

        if (
          err instanceof ApiError &&
          (err.status === 400 || err.status === 404)
        ) {
          setNotFound(true)
        } else {
          setError(err.message)
        }
        setStatus("error")
      })
    return () => controller.abort()
  }, [id])

  if (status === "loading") {
    return (
      <p
        aria-live="polite"
        className="px-gutter py-16 text-text-muted md:px-gutter-lg"
      >
        Loading venue…
      </p>
    )
  }

  if (notFound) {
    return <NotFoundView />
  }

  if (status === "error" || !venue) {
    return (
      <section
        role="alert"
        className="mx-auto flex max-w-content flex-col items-start gap-4 px-gutter py-16 md:px-gutter-lg"
      >
        <h1 className="font-arapey text-4xl text-text">
          We couldn't load this venue
        </h1>
        <p className="text-text-muted">{error}</p>
        {/*replace with component for breadcrumb?*/}
        <Link
          to="/"
          className="rounded-full bg-primary px-6 py-3 text-on-primary hover:bg-primary-hover"
        >
          Back to stays
        </Link>
      </section>
    )
  }

  const images = venue.media.filter((image) => image.url)
  const mainImage = images[activeImage]
  const location = [venue.location.city, venue.location.country]
    .filter(Boolean)
    .join(", ")

  const facilities = [
    { key: "wifi", label: "Wifi", icon: Wifi, available: venue.meta.wifi },
    {
      key: "parking",
      label: "Parking",
      icon: Car,
      available: venue.meta.parking,
    },
    {
      key: "breakfast",
      label: "Breakfast",
      icon: Coffee,
      available: venue.meta.breakfast,
    },
    {
      key: "pets",
      label: "Pets allowed",
      icon: PawPrint,
      available: venue.meta.pets,
    },
  ].filter((facility) => facility.available)

  return (
    <article className="mx-auto flex max-w-7xl flex-col gap-8 px-gutter py-8 md:px-gutter-lg">
      <Link
        to="/"
        className="flex w-fit items-center gap-2 rounded text-text-muted hover:text-text"
      >
        <ArrowLeft size={18} aria-hidden="true" />
        Back to stays
      </Link>

      <div className="flex flex-col gap-3">
        <div className="aspect-[4/3] overflow-hidden rounded-card bg-card-image-placeholder md:aspect-[16/7]">
          {mainImage ? (
            <img
              src={mainImage.url}
              alt={mainImage.alt || venue.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-forest-100 text-sm text-forest-700">
              No image yet
            </div>
          )}
        </div>

        {images.length > 1 && (
          <ul className="flex gap-3 pb-1 overflow-x-auto">
            {images.map((image, index) => (
              <li key={image.url + index} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1} of ${images.length}`}
                  aria-pressed={index === activeImage}
                  className={`block h-20 w-28 overflow-hidden rounded-image focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    index === activeImage
                      ? "ring-1 ring-offset-2"
                      : "opacity-70 transition hover:opacity-100"
                  }`}
                >
                  <img
                    src={image.url}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:gap-x-12">
        <div className="flex flex-col gap-2 lg:col-start-1">
          <p className="text-sm uppercase tracking-wide text-text-muted break-words">
            {location || "Location not set"}
          </p>
          <h1 className="font-arapey text-4xl leading-tight md:text-5xl break-words">
            {venue.name}
          </h1>
          <p className="flex flex-wrap items-center gap-4 text-text-muted">
            <Rating rating={venue.rating}></Rating>
            <span className="flex items-center gap-1.5">
              <Users size={16} aria-hidden="true" />
              Up to {venue.maxGuests} guests
            </span>
          </p>
        </div>

        <aside className="h-fit rounded-card border border-border p-6 lg:sticky lg:top-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <p className="text-text">
            <span className="font-arapey text-3xl text-text">
              {formatPrice(venue.price)}
            </span>{" "}
            / night
          </p>
          <BookingForm
            venue={venue}
            onBooked={(booking) =>
              setVenue((current) =>
                current
                  ? {
                      ...current,
                      bookings: [...(current.bookings ?? []), booking],
                    }
                  : current
              )
            }
          />
        </aside>

        <div className="flex flex-col gap-8 lg:col-start-1">
          <section
            aria-labelledby="about-heading"
            className="flex flex-col gap-2"
          >
            <h2 id="about-heading" className="font-arapey text-2xl">
              About this venue
            </h2>
            <p className="whitespace-pre-line break-words">
              {venue.description}
            </p>
          </section>

          <section
            aria-labelledby="facilities-heading"
            className="flex flex-col gap-3"
          >
            <h2
              id="facilities-heading"
              className="font-arapey text-2xl text-text"
            >
              Facilities
            </h2>
            {facilities.length > 0 ? (
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {facilities.map(({ key, label, icon: Icon }) => (
                  <li key={key} className="flex items-center gap-2 text-text">
                    <Icon size={20} aria-hidden="true" className="text-text" />
                    {label}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-text-muted">No facilities listed.</p>
            )}
          </section>

          {venue.owner && (
            <section
              aria-labelledby="host-heading"
              className="flex flex-col gap-3"
            >
              <h2 id="host-heading" className="font-arapey text-2xl text-text">
                Your host
              </h2>
              <div className="flex items-center gap-3">
                {venue.owner.avatar?.url ? (
                  <img
                    src={venue.owner.avatar.url}
                    alt=""
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-12 items-center justify-center rounded-full bg-forest-100 text-sm text-forest-700"
                  >
                    {venue.owner.name.charAt(0).toUpperCase()}
                  </span>
                )}
                <p className="font-medium text-text">{venue.owner.name}</p>
              </div>
            </section>
          )}
        </div>
      </div>
    </article>
  )
}

type BookingFormProps = {
  venue: Venue
  onBooked: (booking: Booking) => void
}

function BookingForm({ venue, onBooked }: BookingFormProps) {
  const { user } = useAuth()
  const location = useLocation()
  const [range, setRange] = useState<DateRange | undefined>()
  const [guestsError, setGuestsError] = useState("")
  const [formError, setFormError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [pendingBooking, setPendingBooking] = useState<NewBooking | null>(null)

  const nights =
    range?.from && range?.to
      ? differenceInCalendarDays(range.to, range.from)
      : 0
  const total = nights * venue.price

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const guests = Number(new FormData(form).get("guests"))

    setFormError("")
    setGuestsError("")

    if (!range?.from || !range?.to || nights < 1) {
      setFormError("Choose a check-in and a check-out date.")
      return
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > venue.maxGuests) {
      setGuestsError(`Choose between 1 and ${venue.maxGuests} guests.`)
      ;(form.elements.namedItem("guests") as HTMLInputElement | null)?.focus()
      return
    }

    setPendingBooking({
      dateFrom: format(range.from, "yyyy-MM-dd"),
      dateTo: format(range.to, "yyyy-MM-dd"),
      guests,
      venueId: venue.id,
    })
  }
  async function confirmBooking() {
    if (!pendingBooking) return
    setIsSubmitting(true)
    try {
      const response = await createBooking(pendingBooking)
      onBooked(response.data)
      setRange(undefined)
      setPendingBooking(null)
      toast.success("Your stay is booked!")
    } catch (err) {
      setPendingBooking(null)
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <h2 className="mb-3 font-medium text-text">Choose your dates</h2>
        <Calendar
          bookings={venue.bookings ?? []}
          value={range}
          onChange={setRange}
        />
      </div>

      {!user ? (
        <ButtonLink to="/login" state={{ from: location.pathname }} fullWidth>
          Log in to book
        </ButtonLink>
      ) : user.venueManager ? (
        <p className="rounded-image border border-note-border bg-note-bg px-4 py-3 text-sm text-note-text">
          Booking is only available for travellers. Log in with a traveller
          account to book this stay.
        </p>
      ) : (
        <>
          <FormField
            label="Guests"
            name="guests"
            type="number"
            min={1}
            max={venue.maxGuests}
            defaultValue={1}
            required
            hint={`Up to ${venue.maxGuests} guests`}
            error={guestsError}
          />

          {nights > 0 && (
            <dl className="flex flex-col gap-1 border-t border-border pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-text-muted">
                  {formatPrice(venue.price)} × {nights}{" "}
                  {nights === 1 ? "night" : "nights"}
                </dt>
                <dd>{formatPrice(total)}</dd>
              </div>
              <div className="flex justify-between font-semibold">
                <dt>Total</dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>
          )}

          {formError && (
            <p
              role="alert"
              className="rounded-image border border-error-border bg-error-bg px-4 py-3 text-sm text-error-text"
            >
              {formError}
            </p>
          )}

          <Button type="submit" fullWidth>
            Book now
          </Button>
        </>
      )}
      <Dialog
        open={!!pendingBooking}
        onClose={() => setPendingBooking(null)}
        title="Confirm your stay"
      >
        {pendingBooking && (
          <div className="flex flex-col gap-6">
            <dl className="flex flex-col gap-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-text-muted">Venue</dt>
                <dd className="text-right font-medium break-words">
                  {venue.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-muted">Check-in</dt>
                <dd>
                  {format(new Date(pendingBooking.dateFrom), "EEE d MMM yyyy")}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-muted">Check-out</dt>
                <dd>
                  {format(new Date(pendingBooking.dateTo), "EEE d MMM yyyy")}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-text-muted">Guests</dt>
                <dd>{pendingBooking.guests}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-border pt-3 text-base font-semibold">
                <dt>
                  Total ({nights} {nights === 1 ? "night" : "nights"})
                </dt>
                <dd>{formatPrice(total)}</dd>
              </div>
            </dl>

            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button
                variant="secondary"
                onClick={() => setPendingBooking(null)}
              >
                Go back
              </Button>
              <Button onClick={confirmBooking} isLoading={isSubmitting}>
                {isSubmitting ? "Booking…" : "Confirm booking"}
              </Button>
            </div>
          </div>
        )}
      </Dialog>
    </form>
  )
}
