export type Media = {
  url: string
  alt: string
}

export type Venue = {
  id: string
  name: string
  description: string
  media: Media[]
  price: number
  maxGuests: number
  rating: number
  meta: {
    wifi: boolean
    parking: boolean
    breakfast: boolean
    pets: boolean
  }
  location: {
    address: string | null
    city: string | null
    zip: string | null
    country: string | null
  }
  owner?: Profile
  bookings?: Booking[]
}

export type Profile = {
  name: string
  email: string
  bio: string | null
  avatar: Media | null
}

export type Booking = {
  id: string
  dateFrom: string
  dateTo: string
  guests: number
}
