import { type SubmitEvent } from "react"
import { useSearchParams } from "react-router"
import { Search } from "lucide-react"

export default function Hero() {
  const [searchParams, setSearchParams] = useSearchParams()

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = String(
      new FormData(event.currentTarget).get("q") ?? ""
    ).trim()
    setSearchParams(query ? { q: query } : {})
  }

  return (
    <section
      aria-labelledby="hero-heading"
      className="px-gutter md:px-gutter-lg"
    >
      <div className="rounded-card bg-primary p-1.5 md:px-10 md:py-20">
        <img
          src="/images/hero.jpg"
          alt=""
          fetchPriority="high"
          className="h-48 w-full rounded-image object-cover md:hidden"
        />

        <div className="mx-auto flex max-w-content flex-col gap-3 px-2 pb-2 pt-4 md:gap-4 md:p-0">
          <div>
            <p className="font-work text-xs uppercase tracking-wide text-text-inverse-muted md:text-base">
              Luxury holiday stays
            </p>

            <h1
              id="hero-heading"
              className="font-arapey text-4xl leading-tight text-text-inverse md:text-7xl"
            >
              Find your next stay
            </h1>
          </div>

          <form
            role="search"
            onSubmit={handleSubmit}
            className="flex flex-col gap-2 md:mt-12"
          >
            <label
              htmlFor="hero-search"
              className="font-work text-sm text-text-inverse md:text-base"
            >
              Where do you want to stay?
            </label>

            <div className="flex flex-col gap-2 md:flex-row md:items-center md:rounded-full md:bg-input md:p-1.5 md:pl-6 md:focus-within:ring-2 md:focus-within:ring-accent">
              <div className="relative md:flex-1">
                <input
                  id="hero-search"
                  name="q"
                  type="search"
                  defaultValue={searchParams.get("q") ?? ""}
                  placeholder="Search destination or venue"
                  className="w-full rounded-full bg-input py-3 pl-5 pr-12 font-work text-text placeholder:text-text-placeholder focus:outline-none focus:ring-2 focus:ring-accent md:bg-transparent md:px-0 md:focus:ring-0"
                />
                <Search
                  size={20}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-text md:hidden"
                />
              </div>

              <button
                type="submit"
                className="rounded-full bg-accent px-8 py-3 font-work text-on-accent hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text-inverse"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
