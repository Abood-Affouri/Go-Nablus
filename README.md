# Go Nablus

A car rental website for Nablus. Users can browse and search cars, save favorites, book a car, and manage their bookings.

Web 1 course project (frontend only).

**Live site:** https://go-nablus.vercel.app

## Features

- Browse cars with filters (car type, max price) and sorting (price, name)
- Search by pick-up date, return date, location, and car type
- Car details page with price calculation
- Booking form with validation (required fields, email, phone, dates)
- Favorites saved in the browser (localStorage)
- My Bookings with Upcoming and Past tabs
- Sign up, login, and logout with Firebase Authentication
- Protected pages that redirect to login when the user is not signed in
- Responsive design for mobile, tablet, and desktop

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS v4
- React Router
- Firebase Authentication
- MockAPI (`cars` and `bookings` resources)
- Deployed on Vercel

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/Abood-Affouri/Go-Nablus.git
   cd Go-Nablus
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Copy `.env.example`, name the copy `.env.local`, and set `VITE_API_URL` to the MockAPI base URL.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal.

## Scripts

| Command            | What it does                 |
| ------------------ | ---------------------------- |
| `npm run dev`      | Start the development server |
| `npm run build`    | Build for production         |
| `npm run preview`  | Preview the production build |
| `npm run lint`     | Run ESLint                   |
| `npx tsc --noEmit` | Type check                   |

## Project Structure

```text
src/
├── component/   # Reusable UI components (Header, CarCard, BookingForm, ProtectedRoute...)
├── container/   # Pages
├── hooks/       # Custom hooks
├── types/       # TypeScript types (Car, Booking)
├── utils/       # Helpers (car images)
├── assets/      # Images
├── firebase.ts  # Firebase setup
├── App.tsx      # Routes
└── main.tsx     # React entry point
```

## Custom Hooks

| Hook           | Purpose                                          |
| -------------- | ------------------------------------------------ |
| `useCars`      | Fetch all cars from MockAPI                      |
| `useCar`       | Fetch one car by id                              |
| `useBookings`  | Fetch all bookings                               |
| `useFavorites` | Add and remove favorites in localStorage         |
| `useAuth`      | Current Firebase user, loading state, and logout |

## Pages

| Path                    | Page                 | Login required |
| ----------------------- | -------------------- | -------------- |
| `/`                     | Home                 | No             |
| `/cars`                 | Car Listing          | No             |
| `/cars/:id`             | Car Details          | No             |
| `/search`               | Search               | No             |
| `/faq`                  | FAQ                  | No             |
| `/about-us`             | About Us             | No             |
| `/contact-us`           | Contact Us           | No             |
| `/login`                | Login                | No             |
| `/signup`               | Sign Up              | No             |
| `/forgot-password`      | Forgot Password      | No             |
| `/favorites`            | My Favorites         | Yes            |
| `/my-booking`           | My Bookings          | Yes            |
| `/booking/:id`          | Booking              | Yes            |
| `/booking-confirmation` | Booking Confirmation | Yes            |
| `/profile`              | User Profile         | Yes            |

## Team

| Member              | Pages                                       |
| ------------------- | ------------------------------------------- |
| Abdulrahman Affouri | Car Listing, My Favorites, Search           |
| Omar Abbas          | Home, FAQ, About Us                         |
| Ramez Jamoos        | Car Details, My Bookings, Forgot Password   |
| Qusay Ismaeel       | Booking, User Profile, Booking Confirmation |
| Eizadeen Abusalha   | Login, Sign Up, Contact Us                  |

## Git Workflow

- `main` is protected. All changes go through pull requests.
- Each feature or fix is done on its own branch (for example `feature/header` or `fix/booking-dates`).
- Every merge to `main` is deployed to Vercel automatically.
