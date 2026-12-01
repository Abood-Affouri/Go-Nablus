# Go Nablus

A car rental frontend project built with React, TypeScript, Vite, and Tailwind CSS.

## Requirements

- Node.js
- npm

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

3. Copy `.env.example` and name the copy `.env.local`.

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal.

## Type Check

```bash
npx tsc --noEmit
```

## Project Structure

```text
src/
├── component/  # Reusable UI components
├── container/  # Page logic, state, and API requests
├── App.tsx     # Routes
└── main.tsx    # React entry point
```

## Mock API Resources

- `cars`
- `bookings`

Login and signup are frontend demo screens; this project does not have a real authentication backend.