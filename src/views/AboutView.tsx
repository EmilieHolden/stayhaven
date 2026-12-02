import { ButtonLink } from "../components/Button"

const points = [
  {
    title: "For travellers",
    text: "Browse and search handpicked stays, check availability in the calendar, and book your dates in a few steps.",
  },
  {
    title: "For venue managers",
    text: "List your venue, keep it up to date, and see upcoming bookings for all your venues in one place.",
  },
  {
    title: "Built for everyone",
    text: "Designed with accessibility in mind, so the site works with a keyboard, screen readers and on any screen size.",
  },
]

const AboutView = () => {
  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-12 px-gutter py-16 md:px-gutter-lg">
      <div className="flex max-w-2xl flex-col gap-4">
        <p className="text-sm uppercase tracking-wide text-text-muted">
          About Holidaze
        </p>
        <h1 className="font-arapey text-4xl leading-tight md:text-6xl">
          A calmer way to find your next stay
        </h1>
        <p className="text-lg text-text-muted">
          Holidaze brings travellers and hosts together. Travellers find and
          book memorable places to stay, and venue managers share their venues
          and keep track of their bookings.
        </p>
      </div>

      <ul className="grid gap-6 md:grid-cols-3">
        {points.map(({ title, text }) => (
          <li
            key={title}
            className="flex flex-col gap-3 rounded-card border border-border p-6"
          >
            <h2 className="font-arapey text-2xl">{title}</h2>
            <p className="text-text-muted">{text}</p>
          </li>
        ))}
      </ul>

      <div className="flex flex-col items-start gap-4 rounded-card bg-primary p-8 text-text-inverse md:flex-row md:items-center md:justify-between">
        <p className="font-arapey text-2xl md:text-3xl">
          Ready to find your next stay?
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink
            to="/"
            variant="accent"
            className="focus-visible:outline-text-inverse"
          >
            Browse stays
          </ButtonLink>
          <ButtonLink
            to="/register"
            variant="secondary"
            className="border-text-inverse text-text-inverse hover:bg-text-inverse hover:text-primary focus-visible:outline-text-inverse"
          >
            Create an account
          </ButtonLink>
        </div>
      </div>
    </section>
  )
}

export default AboutView
