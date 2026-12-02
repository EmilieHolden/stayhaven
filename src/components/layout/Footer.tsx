import { Link } from "react-router"

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-4 bg-primary text-text-inverse pb-15 md:pb-0">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-gutter py-10 md:flex-row md:items-start md:justify-between md:px-gutter-lg">
        <div className="flex max-w-xs flex-col gap-3">
          <Link
            to="/"
            aria-label="Holidaze – go to homepage"
            className="w-fit font-arapey text-2xl uppercase tracking-[0.15em] focus-visible:outline-text-inverse"
          >
            Holidaze
          </Link>
          <p className="text-sm text-text-inverse-muted">
            Handpicked holiday stays, from cosy cabins to coastal villas.
          </p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-col gap-2 text-sm">
            <li>
              <Link
                to="/"
                className="hover:underline focus-visible:outline-text-inverse"
              >
                Discover
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="hover:underline focus-visible:outline-text-inverse"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/profile"
                className="hover:underline focus-visible:outline-text-inverse"
              >
                Profile
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-input-border">
        <p className="mx-auto max-w-7xl px-gutter py-4 text-xs text-text-inverse-muted md:px-gutter-lg">
          © {year} Holidaze · Emilie Holden
        </p>
      </div>
    </footer>
  )
}

export default Footer
