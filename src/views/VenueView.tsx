import { useParams } from "react-router"

export default function VenueView() {
  const { id } = useParams()
  return <h1>Venue {id}</h1>
}
