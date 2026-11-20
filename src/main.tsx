import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import { createBrowserRouter, RouterProvider } from "react-router"
import AuthProvider from "./context/AuthProvider"
import "./index.css"

import Layout from "./Layout"
import HomeView from "./views/HomeView"
import VenueView from "./views/VenueView"
import LoginView from "./views/LoginView"
import RegisterView from "./views/RegisterView"
import ProfileView from "./views/ProfileView"
import ManagerView from "./views/ManagerView"
import NotFoundView from "./views/NotFoundView"

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <HomeView /> },
      { path: "venues/:id", element: <VenueView /> },
      { path: "login", element: <LoginView /> },
      { path: "register", element: <RegisterView /> },
      { path: "profile", element: <ProfileView /> },
      { path: "manager", element: <ManagerView /> },
      { path: "*", element: <NotFoundView /> },
    ],
  },
])

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>
)
