import { Outlet } from "react-router"
import Header from "./components/layout/Header"
import { Toaster } from "react-hot-toast"
import Footer from "./components/layout/Footer"

const Layout = () => {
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
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

export default Layout
