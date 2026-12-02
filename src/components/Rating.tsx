import { Star } from "lucide-react"

type RatingProps = {
  rating: number
  className?: string
}

const Rating = ({ rating, className = "" }: RatingProps) => {
  const baseClasses = `flex w-fit items-center gap-1.5 rounded-full bg-mustard-100 px-3 py-1 text-sm font-semibold text-text ${className}`

  if (rating <= 0)
    return (
      <span className={baseClasses}>
        <span className="sr-only">Standard:</span>
        Not rated
      </span>
    )

  const value = Number.isInteger(rating) ? rating : rating.toFixed(1)

  return (
    <span className={baseClasses}>
      <span className="sr-only">Standard:</span>
      <Star
        size={14}
        aria-hidden="true"
        className="fill-transparent text-text"
      />
      {value}
      <span className="sr-only">out of 5</span>
    </span>
  )
}

export default Rating
