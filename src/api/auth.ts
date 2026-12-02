import { apiFetch } from "./client"
import type { Media } from "../types/venue"

export type RegisterData = {
  name: string
  email: string
  password: string
  venueManager: boolean
}

export type AuthUser = {
  name: string
  email: string
  avatar: Media | null
  banner: Media | null
  venueManager: boolean
  accessToken: string
}

export const register = (data: RegisterData) => {
  return apiFetch<Omit<AuthUser, "accessToken">>("/auth/register", {
    method: "POST",
    body: JSON.stringify(data),
  })
}

export const login = (email: string, password: string) => {
  return apiFetch<AuthUser>("/auth/login?_holidaze=true", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  })
}
