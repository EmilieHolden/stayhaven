import { apiFetch } from "./client"
import type { Media } from "../types/venue"

export function updateAvatar(name: string, avatar: Media) {
  return apiFetch<{ avatar: Media }>(
    `/holidaze/profiles/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      body: JSON.stringify({ avatar }),
    }
  )
}
