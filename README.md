# Holidaze

![Holidaze front page](docs/screenshot-home.png)

Holidaze is a holiday accommodation booking site. Travellers can browse and search venues, check availability and book a stay. Venue managers can list their venues, keep them up to date and see upcoming bookings.

Built as **Project Exam 2** at Noroff, Front-end Development.

## Links

- [Live site on Netlify](https://holidaze-eh.netlify.app/)
- [Figma style guide and design](https://www.figma.com/design/...)

## Features

### Everyone

- Browse venues in a responsive grid with pagination ("Load more")
- Search venues by name or destination
- View a venue with image gallery, facilities, location, host and availability calendar

### Travellers

- Register and log in with a `stud.noroff.no` email
- Book a stay by choosing dates and number of guests, with a confirmation step
- See upcoming stays on the profile
- Update avatar

### Venue managers

- Register and log in as venue manager with a `stud.noroff.no` email
- Create, edit and delete venues
- See upcoming bookings for each of their venues
- Update avatar

## Tech stack

| Area                | Tools                                                                            |
| ------------------- | -------------------------------------------------------------------------------- |
| Framework           | [React](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)   |
| Build tool          | [Vite](https://vite.dev/)                                                        |
| Styling             | [Tailwind CSS v4](https://tailwindcss.com/) with custom design tokens            |
| Routing             | [React Router](https://reactrouter.com/)                                         |
| Calendar            | [react-day-picker](https://daypicker.dev/) and [date-fns](https://date-fns.org/) |
| Icons               | [Lucide](https://lucide.dev/)                                                    |
| Notifications       | [react-hot-toast](https://react-hot-toast.com/)                                  |
| API                 | [Noroff API v2 – Holidaze](https://docs.noroff.dev/docs/v2/holidaze/venues)      |
| Hosting             | [Netlify](https://www.netlify.com/)                                              |
| Design and planning | Figma, GitHub Projects                                                           |

## Getting started

### Prerequisites

- Node.js 22.13 or newer
- A Noroff API key ([how to create a Noroff API key](https://docs.noroff.dev/docs/v2/auth/api-key))

### Installation

```bash
git clone https://github.com/EmilieHolden/stayhaven.git
cd stayhaven
npm install
```

### Environment variables

Create a `.env` file in the project root:

```
VITE_API_KEY=your-noroff-api-key
```

### Scripts

| Command           | What it does                         |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the development server         |
| `npm run build`   | Type-check and build for production  |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |
| `npm run test`    | Run the tests with Vitest             |

## Project structure

```
src/
  api/          Requests to the Noroff API (client, venues, bookings, profiles, auth)
  components/   Reusable components (Button, FormField, Dialog, Calendar, VenueCard …)
    profile/    Sections of the profile page
  context/      Auth context
  types/        Shared types
  utils/        Small shared helpers (price formatting)
  views/        Pages (Home, Venue, Login, Register, Profile, About, Not found view)
```

## Design

- Colour system and semantic tokens, set up both in Figma variables and as Tailwind theme tokens
- Typography: Arapey for headings, Work Sans for body text
- Shared components with documented states in the [style guide](https://www.figma.com/design/XyobXQ3CgdyVu69bHPe2bz/Exam-project-2?node-id=0-1&t=0IqaZ2te3geAv5Rr-1)

## Accessibility

The site is built to meet WCAG 2.2 AA:

- Colour contrast checked for all text and UI colours
- Semantic HTML, landmarks and correct heading order
- Visible focus on all interactive elements, full keyboard support
- Form fields with labels, hints and error messages
- Status messages announced with `aria-live`, and errors with `role="alert"`
- Booked dates in the calendar shown with strikethrough, not colour alone

## Credits

- Image in hero section: [Unsplash](https://unsplash.com/photos/sunloungers-fronting-buildings-near-mountain-DGa0LQ0yDPc)
- Fonts: [Arapey and Work Sans from Google Fonts](https://fonts.google.com/)

## Author

Emilie Holden – [GitHub](https://github.com/EmilieHolden)
