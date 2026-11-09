import { Link, Outlet } from "react-router"

export default function Layout() {
  return (
    <>
      <header>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/venues/test-id">Venue</Link>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/profile">Profile</Link>
          <Link to="/manager">Manager</Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>© Stayhaven</footer>
    </>
  )
}
