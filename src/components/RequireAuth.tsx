import { Navigate, Outlet, useLocation } from "react-router"
import { useAuth } from "../context/useAuth"

const RequireAuth = () => {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return <Outlet />
}

export default RequireAuth
