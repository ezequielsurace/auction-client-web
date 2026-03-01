# BidQuest — 8-bit Retro Auction System

Production-ready React frontend for the BidQuest auction platform. Built with React 18+, TypeScript, Vite, React Router v6, TanStack Query, and TailwindCSS in a feature-based architecture.

## Requirements

- **Node.js 22+** (required by Vite 7 and Tailwind v4)
- Backend API running at `http://localhost:3000` (or set `VITE_API_URL`)

## Setup

If you use [nvm](https://github.com/nvm-sh/nvm) or [fnm](https://github.com/Schniz/fnm), run `nvm use` or `fnm use` to switch to Node 22 (see `.nvmrc`).

```bash
yarn
cp .env.example .env   # optional: set VITE_API_URL if backend is elsewhere
yarn dev
```

Open [http://localhost:5173](http://localhost:5173).

## Scripts

| Command   | Description                |
| --------- | -------------------------- |
| `yarn dev`     | Start dev server           |
| `yarn build`   | Production build            |
| `yarn preview` | Preview production build    |
| `yarn test`    | Run unit tests (Vitest)     |
| `yarn test:e2e`| Run e2e tests (Playwright)  |
| `yarn lint`    | Run ESLint                  |
| `yarn format`  | Format with Prettier        |

## Environment

| Variable       | Description                    | Default              |
| -------------- | ------------------------------ | -------------------- |
| `VITE_API_URL` | Backend API base URL (no slash) | `http://localhost:3000` |
| `E2E_BASE_URL` | App URL for e2e tests (optional) | `http://localhost:5173` |

## E2E tests (Playwright)

E2E tests use [Playwright](https://playwright.dev/). No API keys required.

```bash
# Install browsers once
npx playwright install

# Terminal 1: start the app
yarn dev

# Terminal 2: run e2e
yarn test:e2e
```

Tests live in `e2e/` and cover the login page and home page.

## Features

- **Auth**: Login, Register, JWT in localStorage, session restore, protected routes
- **Collections**: Grid with filters (status, min/max price), detail page, create (protected)
- **Bids**: List on collection detail, place bid (authenticated), accept bid (owner)
- **UI**: 8-bit pixel style, Countdown, StatusBadge, toasts, 404 page

## Architecture

- `src/app/` — Router and providers
- `src/features/auth|collections|bids/` — API, hooks, pages, components
- `src/components/ui/` — Reusable PixelButton, Card, PixelInput, Modal, Badge, Countdown
- `src/context/` — AuthContext, ToastContext
- `src/services/api.ts` — Axios instance with Bearer interceptor

## Docker

Build and run the app in a container (served by nginx on port 80):

```bash
# Build (set API URL for the frontend at build time)
docker build -t auction-client-web --build-arg VITE_API_URL=http://localhost:3000 .

# Run (publish container port 80 to host 5174)
docker run -p 5174:80 auction-client-web
```

Or with Docker Compose:

```bash
VITE_API_URL=http://your-api:3000 docker compose up --build
```

Then open [http://localhost:5174](http://localhost:5174). For reproducible builds using the lockfile, build for amd64: `docker build --platform linux/amd64 ...`.

## Backend API

The app expects a REST API with JWT Bearer auth. Endpoints used:

- `POST /auth/login`, `POST /auth/register` → `{ user, access_token }`
- `GET /collections` (query: status, min_price, max_price)
- `GET /collections/:id`
- `POST /collections` (protected), `PATCH /collections/:id`, `DELETE /collections/:id`
- `GET /collections/:id/bids`
- `POST /collections/:id/bids` (protected), `PATCH /collections/:id/bids/:bidId/accept` (protected)

Types for `Collection`, `Bid`, and `User` are in `src/types/api.ts`.
