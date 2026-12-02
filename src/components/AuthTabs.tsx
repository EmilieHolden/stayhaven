import { NavLink } from "react-router"

const tabClass = ({ isActive }: { isActive: boolean }) =>
  `flex-1 rounded-full py-2.5 text-center text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
    isActive ? "bg-primary text-on-primary" : "text-text-muted hover:text-text"
  }`

const AuthTabs = () => {
  return (
    <nav aria-label="Account">
      <ul className="flex gap-1 rounded-full border border-border p-1">
        <li className="flex flex-1">
          <NavLink to="/login" className={tabClass}>
            Log in
          </NavLink>
        </li>
        <li className="flex flex-1">
          <NavLink to="/register" className={tabClass}>
            Register
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default AuthTabs
