import { DayPicker, type DateRange } from "react-day-picker"
import { enGB } from "react-day-picker/locale"
import type { Booking } from "../types/venue"
import { ChevronLeft, ChevronRight } from "lucide-react"

type CalendarProps = {
  bookings: Booking[]
  value: DateRange | undefined
  onChange: (range: DateRange | undefined) => void
}

const Calendar = ({ bookings, value, onChange }: CalendarProps) => {
  const booked = bookings.map((booking) => ({
    from: new Date(booking.dateFrom),
    to: new Date(booking.dateTo),
  }))

  return (
    <DayPicker
      mode="range"
      locale={enGB}
      timeZone="Europe/Oslo"
      startMonth={new Date()}
      selected={value}
      onSelect={onChange}
      disabled={[{ before: new Date() }, ...booked]}
      excludeDisabled
      modifiers={{ booked }}
      modifiersClassNames={{ booked: "line-through" }}
      components={{
        Chevron: ({ orientation }) =>
          orientation === "left" ? (
            <ChevronLeft size={20} aria-hidden="true" />
          ) : (
            <ChevronRight size={20} aria-hidden="true" />
          ),
      }}
      classNames={{
        months: "relative",
        month: "flex flex-col gap-2",
        month_caption: "flex h-10 items-center justify-center",
        caption_label: "font-medium",
        nav: "absolute inset-x-0 top-0 flex h-10 items-center justify-between",
        button_previous:
          "rounded-full p-2 hover:bg-sand-100 focus-visible:outline-2 focus-visible:outline-primary aria-disabled:hover:bg-transparent",
        button_next:
          "rounded-full p-2 hover:bg-sand-100 focus-visible:outline-2 focus-visible:outline-primary",
        month_grid: "w-full",
        weekday: "pb-2 text-xs font-medium text-text-muted",
        day: "p-0.5 text-center",
        day_button:
          "mx-auto flex h-10 w-10 items-center justify-center rounded-full text-sm hover:bg-sand-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        today: "font-semibold",
        range_start:
          "bg-linear-to-r from-transparent from-50% to-forest-100 to-50% *:bg-primary *:text-on-primary *:hover:bg-primary",
        range_end:
          "bg-linear-to-l from-transparent from-50% to-forest-100 to-50% *:bg-primary *:text-on-primary *:hover:bg-primary",
        range_middle: "bg-forest-100 *:hover:bg-forest-100",
        disabled:
          "text-text-placeholder *:cursor-not-allowed *:hover:bg-transparent",
      }}
    />
  )
}

export default Calendar
