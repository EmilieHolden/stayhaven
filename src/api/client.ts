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

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  let response: Response

  try {
    response = await fetch(`${API_BASE}${path}`, options)
  } catch (err) {
    if (err instanceof DOMException && err.name === "AbortError") throw err
    throw new Error("Check your internet connection and try again.", {
      cause: err,
    })
  }
  const json = await response.json().catch(() => null)

  if (!response.ok) {
    throw new ApiError(
      json?.errors?.[0]?.message ?? `Request failed (${response.status})`,
      response.status
    )
  }

  return json
}
