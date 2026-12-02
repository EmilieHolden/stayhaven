import { useEffect, useState, type ReactNode } from "react"
import { AuthContext } from "./useAuth"
import { clearStoredUser, getStoredUser, storeUser } from "../api/storage"
import type { AuthUser } from "../api/auth"
import toast from "react-hot-toast"

const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(getStoredUser)

  useEffect(() => {
    const handleLogout = () => setUser(null)
    window.addEventListener("auth:logout", handleLogout)
    return () => window.removeEventListener("auth:logout", handleLogout)
  }, [])

  const saveUser = (newUser: AuthUser) => {
    storeUser(newUser)
    setUser(newUser)
  }

  const logout = () => {
    clearStoredUser()
    setUser(null)
    toast.success("You are logged out")
  }

  return (
    <AuthContext value={{ user, saveUser, logout }}>{children}</AuthContext>
  )
}

export default AuthProvider
