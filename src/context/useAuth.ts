import { createContext, useContext } from "react"
import type { AuthUser } from "../api/auth"

export type AuthContextValue = {
  user: AuthUser | null
  saveUser: (user: AuthUser) => void
  logout: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error("useAuth must be used inside AuthProvider")
  return context
}
