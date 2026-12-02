import type { AuthUser } from "./auth"

const STORAGE_KEY = "logged-in-user"

export const getStoredUser = (): AuthUser | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as AuthUser) : null
  } catch {
    return null
  }
}

export const storeUser = (user: AuthUser) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
}

export const clearStoredUser = () => {
  localStorage.removeItem(STORAGE_KEY)
}
