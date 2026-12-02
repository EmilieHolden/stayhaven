import { useState } from "react"
import { Pencil } from "lucide-react"
import { useAuth } from "../context/useAuth"
import Button from "../components/Button"
import Dialog from "../components/Dialog"
import AvatarForm from "../components/profile/AvatarForm"
import UpcomingBookings from "../components/profile/UpcomingBookings"
import ManagerVenues from "../components/profile/ManagerVenues"

const ProfileView = () => {
  const { user, logout } = useAuth()
  const [isAvatarOpen, setIsAvatarOpen] = useState(false)
  const [failedAvatarUrl, setFailedAvatarUrl] = useState<string | null>(null)

  if (!user) return null

  return (
    <section className="mx-auto flex max-w-7xl flex-col gap-10 px-gutter py-12 md:px-gutter-lg">
      <div className="flex items-start gap-6 flex-row">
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
          <h1 className="font-arapey text-4xl break-words md:text-5xl">
            {user.name}
          </h1>
          <p className="text-text-muted break-words">{user.email}</p>
          <p className="text-sm uppercase tracking-wide text-text-muted">
            {user.venueManager ? "Venue manager" : "Traveller"}
          </p>
        </div>
      </div>
      <Button variant="secondary" onClick={logout} className="max-w-fit">
        Log out
      </Button>
      {!user.venueManager && <UpcomingBookings name={user.name} />}
      {user.venueManager && <ManagerVenues name={user.name} />}

      <Dialog
        open={isAvatarOpen}
        onClose={() => setIsAvatarOpen(false)}
        title="Edit profile picture"
      >
        <AvatarForm onDone={() => setIsAvatarOpen(false)} />
      </Dialog>
    </section>
  )
}

export default ProfileView
