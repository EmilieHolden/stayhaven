import { Outlet } from "react-router"
import Header from "./components/layout/Header"
import { Toaster } from "react-hot-toast"

export default function Layout() {
  return (
    <>
      <Header />
      <Toaster
        position="top-center"
        toastOptions={{
          className: "font-work text-sm",
          success: {
            style: {
              background: "var(--color-success-bg)",
              color: "var(--color-success-text)",
              border: "1px solid var(--color-success-border)",
            },
          },
        }}
      />
      <main className="pb-15 md:pb-0">
        <Outlet />
      </main>
    </>
  )
}
