import { Star } from "lucide-react"

type RatingProps = {
  rating: number
  variant?: "badge" | "inline"
  className?: string
}

export default function Rating({
  rating,
  variant = "inline",
  className = "",
}: RatingProps) {
  const hasRating = rating > 0

  const styles =
    variant === "badge"
      ? "rounded-full bg-mustard-100 fill-mustard-100 px-3 py-1 text-sm font-semibold text-text"
      : "text-text-muted"

  return (
    <span className={`flex w-fit items-center gap-1.5 ${styles} ${className}`}>
      <Star
        size={variant === "badge" ? 14 : 16}
        aria-hidden="true"
        className="fill-transparent text-text"
      />
      {hasRating ? rating.toFixed(1) : "New"}
      {hasRating && <span className="sr-only">out of 5</span>}
    </span>
  )
}
