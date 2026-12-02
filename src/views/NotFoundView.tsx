import { ButtonLink } from "../components/Button"

const NotFoundView = () => {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center gap-4 px-gutter py-16 text-center">
      <p
        aria-hidden="true"
        className="font-arapey text-5xl leading-none text-primary md:text-9xl"
      >
        404
      </p>
      <h1 className="font-arapey text-3xl md:text-4xl">Page not found</h1>
      <p className="max-w-md text-text-muted">
        The page or venue you're looking for doesn't exist or may have been
        removed.
      </p>
      <ButtonLink to="/" className="mt-4">
        Browse stays
      </ButtonLink>
    </section>
  )
}

export default NotFoundView
