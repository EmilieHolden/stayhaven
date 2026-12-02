import { clearStoredUser, getStoredUser } from "./storage"

const API_BASE = "https://v2.api.noroff.dev"

export type PaginationMeta = {
  isFirstPage: boolean
  isLastPage: boolean
  currentPage: number
  previousPage: number | null
  nextPage: number | null
  pageCount: number
  totalCount: number
}

export type ApiResponse<T> = {
  data: T
  meta: PaginationMeta
}

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = "ApiError"
    this.status = status
  }
}

export const apiFetch = async <T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> => {
  const headers = new Headers(options.headers)
  if (options.body) headers.set("Content-Type", "application/json")

  const user = getStoredUser()
  if (user?.accessToken)
    headers.set("Authorization", `Bearer ${user.accessToken}`)

  const apiKey = import.meta.env.VITE_API_KEY
  if (apiKey) headers.set("X-Noroff-API-Key", apiKey)

  let response: Response

  try {
    response = await fetch(`${API_BASE}${path}`, { ...options, headers })
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err
    throw new Error("Check your internet connection and try again.", {
      cause: err,
    })
  }
  const json = await response.json().catch(() => null)

  if (!response.ok) {
    if (response.status === 401 && user) {
      clearStoredUser()
      window.dispatchEvent(new Event("auth:logout"))
    }

    throw new ApiError(
      json?.errors?.[0]?.message ?? `Request failed (${response.status})`,
      response.status
    )
  }

  return json
}
