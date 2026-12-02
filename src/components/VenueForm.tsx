import { useState, type SubmitEvent } from "react"
import { Plus, Trash } from "lucide-react"
import Button from "./Button"
import FormField from "./FormField"
import type { Venue } from "../types/venue"
import type { VenueInput } from "../api/venues"

type Errors = Partial<
  Record<"name" | "description" | "price" | "maxGuests" | "images", string>
>

type VenueFormProps = {
  initialVenue?: Venue
  submitLabel: string
  onSubmit: (venue: VenueInput) => Promise<void>
  onCancel: () => void
}

const inputClass =
  "rounded-image border border-input-border bg-input px-5 py-3 focus:outline-none focus:ring-2 focus:ring-primary"

const VenueForm = ({
  initialVenue,
  submitLabel,
  onSubmit,
  onCancel,
}: VenueFormProps) => {
  const [images, setImages] = useState<string[]>(
    initialVenue?.media.length
      ? initialVenue.media.map((item) => item.url)
      : [""]
  )
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const updateImage = (index: number, url: string) => {
    setImages((current) => current.map((item, i) => (i === index ? url : item)))
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const text = (field: string) => String(data.get(field) ?? "").trim()

    const name = text("name")
    const description = text("description")
    const price = Number(text("price"))
    const maxGuests = Number(text("maxGuests"))
    const imageUrls = images.map((url) => url.trim()).filter(Boolean)

    const newErrors: Errors = {}
    if (!name) newErrors.name = "Give your venue a name."
    if (!description)
      newErrors.description = "Write a short description for the venue."
    if (!(price > 0)) newErrors.price = "Enter a price above 0."
    if (!Number.isInteger(maxGuests) || maxGuests < 1 || maxGuests > 100) {
      newErrors.maxGuests = "Enter a number between 1 and 100."
    }
    if (
      imageUrls.some((url) => !URL.canParse(url) || !url.startsWith("http"))
    ) {
      newErrors.images = "Every image link must be starting with https://"
    }

    setErrors(newErrors)
    setFormError("")

    const firstInvalid = Object.keys(newErrors)[0]
    if (firstInvalid) {
      const fieldName = firstInvalid === "images" ? "image-0" : firstInvalid
      ;(form.elements.namedItem(fieldName) as HTMLElement | null)?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      await onSubmit({
        name,
        description,
        media: imageUrls.map((url) => ({ url, alt: name })),
        price,
        maxGuests,
        rating: Number(text("rating")),
        meta: {
          wifi: data.has("wifi"),
          parking: data.has("parking"),
          breakfast: data.has("breakfast"),
          pets: data.has("pets"),
        },
        location: {
          address: text("address"),
          city: text("city"),
          zip: text("zip"),
          country: text("country"),
        },
      })
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      )
      setIsSubmitting(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
      {formError && (
        <p
          role="alert"
          className="rounded-image border border-error-border bg-error-bg px-4 py-3 text-sm text-error-text"
        >
          {formError}
        </p>
      )}

      <FormField
        label="Name"
        name="name"
        required
        defaultValue={initialVenue?.name}
        error={errors.name}
      />

      <div className="flex flex-col gap-1.5">
        <label htmlFor="venue-description" className="text-sm font-medium">
          Description{" "}
          <span aria-hidden="true" className="text-error-text">
            *
          </span>
        </label>
        <textarea
          id="venue-description"
          name="description"
          required
          rows={5}
          defaultValue={initialVenue?.description}
          aria-invalid={errors.description ? true : undefined}
          aria-describedby={
            errors.description ? "venue-description-error" : undefined
          }
          className={`${inputClass} ${
            errors.description ? "border-error-text" : ""
          }`}
        />
        {errors.description && (
          <p id="venue-description-error" className="text-sm text-error-text">
            {errors.description}
          </p>
        )}
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-1 text-sm font-medium">Images</legend>
        {images.map((url, index) => (
          <div key={index} className="flex items-end gap-2">
            <FormField
              label={`Image ${index + 1} URL`}
              name={`image-${index}`}
              type="url"
              value={url}
              onChange={(event) => updateImage(index, event.target.value)}
              className="flex-1"
            />
            {images.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setImages((current) => current.filter((_, i) => i !== index))
                }
                aria-label={`Remove image ${index + 1}`}
                className="mb-1 rounded-full p-2.5 text-text-muted hover:text-error-text"
              >
                <Trash size={20} aria-hidden="true" />
              </button>
            )}
          </div>
        ))}
        {errors.images && (
          <p className="text-sm text-error-text">{errors.images}</p>
        )}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setImages((current) => [...current, ""])}
          className="w-fit"
        >
          <Plus size={16} aria-hidden="true" /> Add another image
        </Button>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-3">
        <FormField
          label="Price per night"
          name="price"
          type="number"
          min={1}
          required
          defaultValue={initialVenue?.price}
          error={errors.price}
        />
        <FormField
          label="Max guests"
          name="maxGuests"
          type="number"
          min={1}
          max={100}
          required
          defaultValue={initialVenue?.maxGuests ?? 1}
          error={errors.maxGuests}
        />
        <div className="flex flex-col gap-1.5">
          <label htmlFor="venue-rating" className="text-sm font-medium">
            Standard
          </label>
          <select
            id="venue-rating"
            name="rating"
            defaultValue={initialVenue?.rating ?? 0}
            className={`${inputClass} rounded-full`}
          >
            <option value={0}>Not rated</option>
            {[1, 2, 3, 4, 5].map((value) => (
              <option key={value} value={value}>
                {value} out of 5
              </option>
            ))}
          </select>
        </div>
      </div>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-1 text-sm font-medium">Facilities</legend>
        <div className="grid grid-cols-2 gap-2">
          {[
            { name: "wifi", label: "Wifi" },
            { name: "parking", label: "Parking" },
            { name: "breakfast", label: "Breakfast" },
            { name: "pets", label: "Pets allowed" },
          ].map((facility) => (
            <label key={facility.name} className="flex items-center gap-3">
              <input
                type="checkbox"
                name={facility.name}
                defaultChecked={
                  initialVenue?.meta[facility.name as keyof Venue["meta"]]
                }
                className="h-5 w-5 accent-primary"
              />
              {facility.label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="flex flex-col gap-4">
        <legend className="mb-1 text-sm font-medium">Location</legend>
        <FormField
          label="Address"
          name="address"
          autoComplete="street-address"
          defaultValue={initialVenue?.location.address ?? ""}
        />
        <div className="grid gap-4 sm:grid-cols-3">
          <FormField
            label="City"
            name="city"
            autoComplete="address-level2"
            defaultValue={initialVenue?.location.city ?? ""}
          />
          <FormField
            label="Zip code"
            name="zip"
            autoComplete="postal-code"
            defaultValue={initialVenue?.location.zip ?? ""}
          />
          <FormField
            label="Country"
            name="country"
            autoComplete="country-name"
            defaultValue={initialVenue?.location.country ?? ""}
          />
        </div>
      </fieldset>

      <div className="flex flex-col-reverse gap-3 border-t border-border pt-5 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}

export default VenueForm
