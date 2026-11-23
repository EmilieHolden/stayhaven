import { useAuth } from "../context/useAuth"
import Button from "../components/Button"

export default function ProfileView() {
  const { user, logout } = useAuth()

  return (
    <section className="mx-auto flex max-w-content flex-col items-start gap-4 px-gutter py-12">
      <h1 className="font-arapey text-4xl text-text">Hi, {user?.name}</h1>
      <Button variant="secondary" onClick={logout}>
        Log out
      </Button>
    </section>
  )
}
