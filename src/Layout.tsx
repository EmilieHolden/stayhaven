import { Outlet } from "react-router"
import Header from "./components/layout/Header"

export default function Layout() {
  return (
    <>
      <Header />
      <main className="pb-15 md:pb-0">
        <Outlet />
      </main>
    </>
  )
}
