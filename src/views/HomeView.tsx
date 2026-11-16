import { useSearchParams } from "react-router"
import VenueGrid from "../components/VenueGrid"
import Hero from "../components/Hero"

export default function HomeView() {
  const [searchParams] = useSearchParams()
  const query = searchParams.get("q") ?? ""

  return (
    <>
      <Hero />
      <VenueGrid key={query} query={query} />
    </>
  )
}
