import { useState, type SubmitEvent } from "react"
import toast from "react-hot-toast"
import { Pencil } from "lucide-react"
import { useAuth } from "../context/useAuth"
import { updateAvatar } from "../api/profiles"
import Button from "../components/Button"
import FormField from "../components/FormField"
import Modal from "../components/Dialog"

export default function ProfileView() {
  const { user, logout } = useAuth()
  const [isAvatarOpen, setIsAvatarOpen] = useState(false)
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null)

  if (!user) return null

  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter py-12 md:px-gutter-lg">
      <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <div className="relative">
          {user.avatar?.url && user.avatar.url !== failedAvatarUrl ? (
            <img
              src={user.avatar.url}
              alt=""
              onError={() => setFailedAvatarUrl(user.avatar?.url ?? null)}
              className="h-28 w-28 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="flex h-28 w-28 items-center justify-center rounded-full bg-forest-100 font-arapey text-5xl text-forest-700"
            >
              {user.name.charAt(0).toUpperCase()}
            </span>
          )}
          <button
            type="button"
            onClick={() => setIsAvatarOpen(true)}
            aria-label="Edit profile picture"
            className="absolute bottom-0 right-0 rounded-full border-2 border-surface bg-primary p-2 text-on-primary hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="font-arapey text-4xl text-text break-words md:text-5xl">
            {user.name}
          </h1>
          <p className="text-text-muted break-words">{user.email}</p>
          <p className="text-sm uppercase tracking-wide text-text-muted">
            {user.venueManager ? "Venue manager" : "Traveller"}
          </p>
        </div>

        <Button variant="secondary" onClick={logout} className="sm:ml-auto">
          Log out
        </Button>
      </div>

      <Modal
        open={isAvatarOpen}
        onClose={() => setIsAvatarOpen(false)}
        title="Edit profile picture"
      >
        <AvatarForm onDone={() => setIsAvatarOpen(false)} />
      </Modal>
    </section>
  )
}

function AvatarForm({ onDone }: { onDone: () => void }) {
  const { user, saveUser } = useAuth()
  const [error, setError] = useState("")
  const [formError, setFormError] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  if (!user) return null

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!user) return

    const formData = new FormData(event.currentTarget)
    const url = String(formData.get("url") ?? "").trim()

    if (!URL.canParse(url) || !url.startsWith("http")) {
      setError("Enter your image URL")
      ;(
        event.currentTarget.elements.namedItem("url") as HTMLInputElement | null
      )?.focus()
      return
    }

    setError("")
    setFormError("")
    setIsSaving(true)
    try {
      const avatar = { url, alt: `Profile picture of ${user.name}` }
      await updateAvatar(user.name, avatar)
      saveUser({ ...user, avatar })
      toast.success("Profile picture updated.")
      onDone()
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      )
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      {formError && (
        <p
          role="alert"
          className="rounded-image border border-error-border bg-error-bg px-4 py-3 text-sm text-error-text"
        >
          {formError}
        </p>
      )}
      <FormField
        label="Image URL"
        name="url"
        type="url"
        required
        defaultValue={user.avatar?.url ?? ""}
        hint="Enter your image URL here"
        error={error}
      />
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onDone}>
          Cancel
        </Button>
        <Button type="submit" isLoading={isSaving}>
          Save
        </Button>
      </div>
    </form>
  )
}
