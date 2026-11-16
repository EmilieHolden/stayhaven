import { useState } from "react"
import { Link } from "react-router"
import { Star } from "lucide-react"
import type { Venue } from "../types/venue"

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
    <article className="relative flex flex-col gap-3">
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

        <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full bg-mustard-100 px-3 py-1 text-sm font-semibold text-text">
          <Star size={14} aria-hidden="true" className="text-card-badge-icon" />
          {venue.rating > 0 ? venue.rating.toFixed(1) : "New"}
          {venue.rating > 0 && <span className="sr-only">out of 5</span>}
        </span>
      </div>

      <div className="flex flex-col gap-1">
        <p className="text-xs uppercase tracking-wide text-text-muted">
          {location || "Location not set"}
        </p>

        <h3 className="font-arapey text-2xl leading-tight text-text">
          <Link
            to={`/venues/${venue.id}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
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
