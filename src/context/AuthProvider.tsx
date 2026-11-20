import { useState, type ReactNode } from "react"
import { AuthContext } from "./useAuth"
import { clearStoredUser, getStoredUser, storeUser } from "../api/storage"
import type { AuthUser } from "../api/auth"

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(getStoredUser)

  function saveUser(newUser: AuthUser) {
    storeUser(newUser)
    setUser(newUser)
  }

  function logout() {
    clearStoredUser()
    setUser(null)
  }

  return (
    <AuthContext value={{ user, saveUser, logout }}>{children}</AuthContext>
  )
}
