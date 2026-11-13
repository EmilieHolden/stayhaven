// src/components/Header.tsx
import { Link, NavLink } from "react-router"
import { Search, Info, LogIn, UserPlus, type LucideIcon } from "lucide-react"

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `rounded text-lg hover:text-text ${focusRing} ${
    isActive
      ? "text-text font-medium underline underline-offset-4"
      : "text-text-muted"
  }`

const tabClass = ({ isActive }: { isActive: boolean }) =>
  `flex flex-1 flex-col items-center gap-1 py-2 text-xs ${
    isActive ? "text-text-heading font-semibold" : "text-text-muted"
  }`

const tabs: { to: string; label: string; icon: LucideIcon }[] = [
  {
    to: "/",
    label: "Explore",
    icon: Search,
  },
  {
    to: "/about",
    label: "About",
    icon: Info,
  },
  {
    to: "/login",
    label: "Log in",
    icon: LogIn,
  },
  {
    to: "/register",
    label: "Register",
    icon: UserPlus,
  },
]

export default function Header() {
  return (
    <>
      <header className="bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-4 py-3 md:justify-between md:px-14 md:py-5">
          <Link to="/" className={`logo md:text-5xl text-2xl  ${focusRing}`}>
            Stayhaven
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            <NavLink to="/" end className={desktopLinkClass}>
              Venues
            </NavLink>
            <NavLink to="/about" className={desktopLinkClass}>
              About
            </NavLink>
            <NavLink to="/login" className={desktopLinkClass}>
              Log in
            </NavLink>
            <Link
              to="/register"
              className={`rounded-full bg-primary px-5 py-2 text-lg text-on-primary hover:bg-primary-hover ${focusRing}`}
            >
              Register
            </Link>
          </nav>
        </div>
      </header>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="flex">
          {tabs.map(({ to, label, icon: Icon }) => (
            <li key={to} className="flex flex-1">
              <NavLink to={to} end={to === "/"} className={tabClass}>
                <Icon aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}
