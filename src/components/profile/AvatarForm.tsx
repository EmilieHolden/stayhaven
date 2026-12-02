import toast from "react-hot-toast"
import { updateAvatar } from "../../api/profiles"
import { useAuth } from "../../context/useAuth"
import { useState, type SubmitEvent } from "react"
import FormField from "../FormField"
import Button from "../Button"

const AvatarForm = ({ onDone }: { onDone: () => void }) => {
  const { user, saveUser } = useAuth()
  const [error, setError] = useState("")
  const [formError, setFormError] = useState("")
  const [isSaving, setIsSaving] = useState(false)

  if (!user) return null

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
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

export default AvatarForm
