import { useState, type SubmitEvent } from "react"
import { Link, useLocation, useNavigate } from "react-router"
import AuthTabs from "../components/AuthTabs"
import FormField from "../components/FormField"
import { login } from "../api/auth"
import { useAuth } from "../context/useAuth"

export default function LoginView() {
  const navigate = useNavigate()
  const location = useLocation()
  const { saveUser } = useAuth()
  const registeredEmail: string | undefined = location.state?.registeredEmail

  const [formError, setFormError] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const from: string = location.state?.from ?? "/"

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get("email") ?? "").trim()
    const password = String(formData.get("password") ?? "")

    if (!email || !password) {
      setFormError("Enter your email and password.")
      return
    }

    setFormError("")
    setIsSubmitting(true)
    try {
      const response = await login(email, password)
      saveUser(response.data)
      navigate(from, { replace: true })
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
      <h1 className="font-arapey text-4xl text-text md:text-5xl">Log in</h1>

      {registeredEmail && !formError && (
        <p
          role="status"
          className="rounded-image border border-success-border bg-success-bg px-4 py-3 text-sm text-success-text"
        >
          Your account was created. Log in to continue.
        </p>
      )}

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
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={registeredEmail}
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
        />
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 rounded-full bg-primary py-3.5 font-medium text-on-primary hover:bg-primary-hover disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {isSubmitting ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="text-center text-sm text-text-muted">
        Not registered yet?{" "}
        <Link
          to="/register"
          className="font-medium text-text underline underline-offset-4"
        >
          Register
        </Link>
      </p>
    </section>
  )
}
