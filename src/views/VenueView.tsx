import { useEffect, useState } from "react"
import { Link, useParams } from "react-router"
import { ArrowLeft, Car, Coffee, PawPrint, Users, Wifi } from "lucide-react"
import { getVenue } from "../api/venues"
import { formatPrice } from "../utils/format"
import type { Venue } from "../types/venue"
import Rating from "../components/Rating"
import { ApiError } from "../api/client"
import NotFoundView from "./NotFoundView"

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
        <h1 className="font-arapey text-4xl text-text-heading">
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
        className="flex w-fit items-center gap-2 rounded text-text-muted hover:text-text-heading"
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
          <ul className="flex gap-3 pb-1">
            {images.map((image, index) => (
              <li key={image.url + index} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`Show image ${index + 1} of ${images.length}`}
                  aria-pressed={index === activeImage}
                  className={`block h-20 w-28 overflow-hidden rounded-image focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    index === activeImage
                      ? "ring-1 ring-text- ring-offset-2"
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
          <h1 className="font-arapey text-4xl leading-tight text-text md:text-5xl break-words">
            {venue.name}
          </h1>
          <p className="flex flex-wrap items-center gap-4 text-text-muted">
            <Rating rating={venue.rating} variant="badge"></Rating>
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
          {/*Calendar and booking form */}
        </aside>

        <div className="flex flex-col gap-8 lg:col-start-1">
          <section
            aria-labelledby="about-heading"
            className="flex flex-col gap-2"
          >
            <h2 id="about-heading" className="font-arapey text-2xl text-text">
              About this venue
            </h2>
            <p className="whitespace-pre-line text-text break-words">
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
