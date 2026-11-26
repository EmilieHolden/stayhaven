import { useState } from "react"
import { Link } from "react-router"
import type { Venue } from "../types/venue"
import Rating from "./Rating"

const priceFormatter = new Intl.NumberFormat("nb-NO", {
  style: "currency",
  currency: "NOK",
  maximumFractionDigits: 0,
})

function getFacilities(meta: Venue["meta"]) {
  const facilities = []
  if (meta.wifi) facilities.push("Wifi")
  if (meta.parking) facilities.push("Parking")
  if (meta.breakfast) facilities.push("Breakfast")
  if (meta.pets) facilities.push("Pets")
  return facilities
}

export default function VenueCard({ venue }: { venue: Venue }) {
  const [imageFailed, setImageFailed] = useState(false)

  const image = venue.media[0]
  const showImage = image?.url && !imageFailed
  const location = [venue.location.city, venue.location.country]
    .filter(Boolean)
    .join(", ")
  const details = [
    `${venue.maxGuests} guests`,
    ...getFacilities(venue.meta),
  ].join(" · ")

  return (
    <article className="relative flex flex-col gap-3 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-primary rounded">
      <div className="relative aspect-[4/3] overflow-hidden rounded-image bg-sand-200">
        {showImage ? (
          <img
            src={image.url}
            alt={image.alt || venue.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-forest-100 text-sm text-forest-700">
            No image yet
          </div>
        )}

        <Rating
          rating={venue.rating}
          variant="badge"
          className="absolute left-3 top-3"
        ></Rating>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-xs uppercase tracking-wide text-text-muted">
          {location || "Location not set"}
        </p>

        <h3 className="font-arapey text-2xl leading-tight break-words">
          <Link
            to={`/venues/${venue.id}`}
            className="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {venue.name}
          </Link>
        </h3>

        <p className="text-sm text-text-muted">{details}</p>

        <p className="mt-1 text-text">
          <span className="font-semibold">
            {priceFormatter.format(venue.price)}
          </span>{" "}
          / night
        </p>
      </div>
    </article>
  )
}
