import { useState, type SubmitEvent } from "react"
import { Link, useNavigate } from "react-router"
import { register } from "../api/auth"
import FormField from "../components/FormField"
import AuthTabs from "../components/AuthTabs"

type Errors = Partial<Record<"name" | "email" | "password", string>>

function validate(name: string, email: string, password: string): Errors {
  const errors: Errors = {}
  if (!/^\w+$/.test(name)) {
    errors.name =
      "Use only letters, numbers and underscores (_), with no spaces."
  }
  if (!email.toLowerCase().endsWith("@stud.noroff.no")) {
    errors.email = "Use your stud.noroff.no email address."
  }
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters."
  }
  return errors
}

export default function RegisterView() {
  const navigate = useNavigate()
  const [errors, setErrors] = useState<Errors>({})
  const [formError, setFormError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    const name = String(formData.get("name") ?? "").trim()
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")
    const venueManager = formData.get("role") === "manager"

    const newErrors = validate(name, email, password)
    setErrors(newErrors)
    setFormError("")

    const firstInvalid = Object.keys(newErrors)[0]
    if (firstInvalid) {
      ;(
        form.elements.namedItem(firstInvalid) as HTMLInputElement | null
      )?.focus()
      return
    }

    setIsSubmitting(true)
    try {
      await register({ name, email, password, venueManager })
      navigate("/login", { state: { registeredEmail: email } })
    } catch (err) {
      setFormError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      )
      setIsSubmitting(false)
    }
  }

  return (
    <section className="mx-auto flex w-full max-w-md flex-col gap-6 px-gutter py-12">
      <AuthTabs />
      <h1 className="font-arapey text-4xl text-text md:text-5xl">
        Create an account
      </h1>

      {formError && (
        <p
          role="alert"
          className="rounded-image border border-error-border bg-error-bg px-4 py-3 text-sm text-error-text"
        >
          {formError}
        </p>
      )}

      <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
        <FormField
          label="Username"
          name="name"
          autoComplete="username"
          required
          hint="Letters, numbers and underscores only"
          error={errors.name}
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          hint="Must be a stud.noroff.no address"
          error={errors.email}
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          autoComplete="new-password"
          required
          hint="At least 8 characters"
          error={errors.password}
        />

        <fieldset className="flex flex-col gap-2">
          <legend className="mb-1 text-sm font-medium text-text">
            I want to
          </legend>
          <label className="flex items-center gap-3 text-text">
            <input
              type="radio"
              name="role"
              value="customer"
              defaultChecked
              className="h-5 w-5 accent-primary"
            />
            Book stays as a traveller
          </label>
          <label className="flex items-center gap-3 text-text">
            <input
              type="radio"
              name="role"
              value="manager"
              className="h-5 w-5 accent-primary"
            />
            Rent out my venues (venue manager)
          </label>
        </fieldset>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 rounded-full bg-primary py-3.5 font-medium text-on-primary hover:bg-primary-hover disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {isSubmitting ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="text-center text-sm text-text-muted">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-text underline underline-offset-4"
        >
          Log in
        </Link>
      </p>
    </section>
  )
}
