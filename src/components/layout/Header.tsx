import { Link, NavLink } from "react-router"
import {
  Info,
  LogIn,
  Search,
  User,
  UserPlus,
  type LucideIcon,
} from "lucide-react"
import { useAuth } from "../../context/useAuth"

type NavItem = { to: string; label: string; icon: LucideIcon }

const focusRing =
  "rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"

const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
  `text-lg hover:text-text ${focusRing} ${
    isActive
      ? "text-text font-medium underline underline-offset-4"
      : "text-text-muted"
  }`

const tabClass = ({ isActive }: { isActive: boolean }) =>
  `flex flex-1 flex-col items-center gap-1 py-2 text-xs ${focusRing} ${
    isActive ? "text-text font-semibold" : "text-text-muted"
  }`

const guestItems: NavItem[] = [
  { to: "/", label: "Discover", icon: Search },
  { to: "/about", label: "About", icon: Info },
  { to: "/login", label: "Login", icon: LogIn },
  { to: "/register", label: "Register", icon: UserPlus },
]

const userItems: NavItem[] = [
  { to: "/", label: "Discover", icon: Search },
  { to: "/profile", label: "Profile", icon: User },
  { to: "/about", label: "About", icon: Info },
]

const Header = () => {
  const { user, logout } = useAuth()

  const items = user ? userItems : guestItems

  return (
    <>
      <header className="bg-background">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-gutter py-3 md:justify-between md:px-gutter-lg md:py-5">
          <Link
            to="/"
            aria-label="Holidaze – go to homepage"
            className={`rounded font-arapey text-xl uppercase tracking-[0.15em] md:text-3xl ${focusRing}`}
          >
            Holidaze
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={desktopLinkClass}
              >
                {item.label}
              </NavLink>
            ))}
            {user && (
              <button
                type="button"
                onClick={logout}
                className={desktopLinkClass({ isActive: false })}
              >
                Log out
              </button>
            )}
          </nav>
        </div>
      </header>

      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <ul className="flex">
          {items.map(({ to, label, icon: Icon }) => (
            <li key={to} className="flex flex-1">
              <NavLink to={to} end={to === "/"} className={tabClass}>
                <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

export default Header
