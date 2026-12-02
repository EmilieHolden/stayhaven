import { Link } from "react-router"
import { ChevronRight } from "lucide-react"

type Crumb = {
  label: string
  to?: string
}

const Breadcrumbs = ({ items }: { items: Crumb[] }) => {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex min-w-0 flex-wrap items-center gap-1.5 text-sm text-text-muted">
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={item.label} className="flex min-w-0 items-center gap-1.5">
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="rounded hover:text-text hover:underline underline-offset-4"
                >
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" className="truncate font-medium">
                  {item.label}
                </span>
              )}
              {!isLast && (
                <ChevronRight
                  size={14}
                  aria-hidden="true"
                  className="shrink-0"
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
