# NUMEET

Premium frontend-only SaaS meeting scheduler built with React, Vite, Tailwind CSS, Framer Motion, and Shadcn-style UI components.

## Features

- **Landing page** — Hero, features, how it works, demo preview, testimonials, footer
- **Auth** — Login, signup (password strength), forgot password
- **Dashboard** — Stats, charts, upcoming meetings, quick actions
- **Event types** — CRUD-style cards with create modal
- **Availability** — Weekly schedule & timezone
- **Integrations** — Google Calendar, Zoom, Slack, Teams, Notion, Stripe
- **Analytics** — Recharts visualizations
- **Settings** — Profile, appearance, notifications, billing, security
- **Public booking** — Date/time selection and confirmation flow
- **Dark/light mode** — Persistent theme toggle

## Tech Stack

- React 18 + TypeScript + Vite
- Tailwind CSS + tailwindcss-animate
- Framer Motion
- React Router DOM
- Lucide React
- Recharts
- Radix UI primitives (Shadcn-style components)
- Sonner (toasts)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build

```bash
npm run build
npm run preview
```

## Routes

| Path | Page |
|------|------|
| `/` | Landing |
| `/login` | Login |
| `/signup` | Signup |
| `/forgot-password` | Forgot password |
| `/dashboard` | Dashboard home |
| `/dashboard/events` | Event types |
| `/dashboard/availability` | Availability |
| `/dashboard/integrations` | Integrations |
| `/dashboard/analytics` | Analytics |
| `/dashboard/settings` | Settings |
| `/book/:slug` | Public booking |
| `/book/success` | Booking success |

## Project Structure

```
src/
├── animations/     # Framer Motion variants
├── components/     # Shared UI & Logo, ThemeToggle
├── context/        # Theme provider
├── data/           # Mock data
├── hooks/          # Custom hooks
├── layouts/        # Auth & Dashboard layouts
├── pages/          # Route pages
├── routes/         # Router config
├── sections/       # Landing page sections
├── styles/         # Global CSS
└── utils/          # cn() helper
```

No backend required — all state is local with mock data.
