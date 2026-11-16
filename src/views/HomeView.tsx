import { useSearchParams } from "react-router"
import Hero from "../components/Hero"
import VenueGrid from "../components/VenueGrid"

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
