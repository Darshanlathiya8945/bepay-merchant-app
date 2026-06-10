# BePay Merchant Portal

A crypto merchant dashboard for managing payment links and tracking on-chain transactions. Built as a take-home assignment demonstrating production-oriented frontend architecture, type safety, and UX patterns common in fintech applications.

## Project Overview

BePay Merchant Portal lets merchants:

- View payment analytics on a dashboard (total received, success/pending/failed counts)
- Browse, search, and filter transactions with pagination
- Inspect individual transaction details
- Create shareable crypto payment links with QR codes
- View payment link status (active, paid, expired)

All data is served through a **mock service layer** with in-memory dummy data and simulated latency. **No backend, database, or live blockchain integration is required** for this assignment — that is intentional and matches the spec.

## Assignment Scope (Data)

Per the take-home brief:

- **No real backend** — all reads/writes go through `src/services/` → `src/mocks/data.ts`
- **No live blockchain** — transactions and payment links are simulated
- **Service layer pattern** — async functions + React Query mirror how a real API would be wired later, but everything runs on dummy data in the browser session

Creating a payment link updates the in-memory store; refreshing the page resets to seed data (expected for mock-only scope).

## Prioritisation (2-Day Scope)

### What we prioritised first

1. **Core merchant flows** — Dashboard → Payment History → Create Link → Payment Link Detail, with mock service layer and React Query from day one.
2. **Data architecture** — Service abstraction, typed models, and hooks so pages stay thin and backend-ready.
3. **Form validation** — Zod + React Hook Form on Create Payment Link (required fields, amount, expiry, currency/network pairing).
4. **UX states** — Loading skeletons, error retry, and empty states on every data-driven screen.
5. **Figma alignment** — Design tokens and merchant shell applied to dashboard, history, create-link, and detail pages.

### What we intentionally excluded or simplified

- **No real backend or blockchain** — In-memory mock store only (per assignment).
- **Expiry time picker** — Date only; time defaults to end of day (23:59:59) on submit.
- **MSW / JSON Server** — Service-layer mocks instead of HTTP interception.
- **Optional enhancements** — Auth, API keys, analytics charts, CSV export, Storybook (see Deferred below).
- **Multi-currency exchange rates** — Dashboard totals treat confirmed amounts as USD-equivalent for display.

### What we would implement next for production

- Real authenticated API client and environment-based config
- MSW or contract tests mirroring REST endpoints
- RTL component tests and Playwright E2E smoke tests
- Expiry time picker, CSV export, and exchange-rate integration
- CI pipeline (lint → typecheck → test → build) and deployed preview with monitoring

## Submission Checklist

| Deliverable | Status |
|-------------|--------|
| Git repository with source code | ✅ Ready |
| README (setup, architecture, trade-offs, features, testing) | ✅ Complete |
| Required functional flows (A–D) | ✅ Complete |
| Hosted preview URL | ⬜ Deploy to Vercel/Netlify and add URL below |
| Walkthrough video (≤ 5 min) | ⬜ Record and link in README |

## Completed Features

- Dashboard
- Transaction History
- Create Payment Link
- Payment Link Details
- Customer Payment Page
- React Query Data Layer
- Zod Validation
- Responsive Layout
- Loading/Error/Empty States
- Error Boundary
- Unit Tests
- Toast feedback (react-toastify) on create, copy, refresh, and errors

## Deferred / Future Improvements

- CSV Export
- Expiry Time Picker
- RTL Integration Tests
- MSW-backed Mock API
- Real-time transaction status updates via WebSocket
- Exchange-rate API for accurate multi-currency totals
- Authentication and API key management

## Live Demo

<!-- Replace with your Vercel/Netlify URL after deploying -->
Deploy with `npm run build`, push to GitHub, and import the repo into [Vercel](https://vercel.com) or [Netlify](https://www.netlify.com).

```bash
npm run build
```

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 + TypeScript |
| Build | Vite 6 |
| Routing | React Router 7 |
| Server State | TanStack Query 5 |
| Forms | React Hook Form + Zod |
| Styling | Tailwind CSS 4 |
| Precision Math | Decimal.js |
| Dates | date-fns |
| QR Codes | qrcode.react |
| Icons | lucide-react |
| Notifications | react-toastify |
| Mocking | Service-layer mocks (MSW available for future HTTP interception) |

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Pages / UI                         │
│  Dashboard · Transactions · Payment Links               │
└─────────────────────────┬───────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────┐
│              Custom Hooks (TanStack Query)               │
│  useDashboard · useTransactions · useCreatePaymentLink  │
└─────────────────────────┬───────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────┐
│                   Service Layer                          │
│  dashboard.service · transaction.service · paymentLink  │
└─────────────────────────┬───────────────────────────────┘
                          │
┌─────────────────────────▼───────────────────────────────┐
│              Mock Data Store (mocks/data.ts)             │
└─────────────────────────────────────────────────────────┘
```

### State Management

- **Server state** — TanStack Query handles fetching, caching, invalidation, loading, and error states. Query keys are centralized in `constants/queryKeys.ts`.
- **Form state** — React Hook Form manages create-payment-link form state locally.
- **UI state** — Local `useState` for filters, pagination, mobile nav drawer, and toast notifications.
- No global client store (Redux/Zustand) — unnecessary for this scope since all domain data is server-derived.

### API Abstraction (Mock Only)

Services in `src/services/` simulate a REST backend for this assignment:

- All methods return `Promise<T>` with an ~800ms delay
- Data is read/written to in-memory stores in `src/mocks/data.ts`
- Components and hooks never import mock data directly
- **No backend server is needed to run, build, or deploy the app**

## Folder Structure

```
src/
├── app/                 # App shell: providers, router
├── pages/               # Route-level page components
├── layouts/             # Shared layout wrappers
├── components/ui/       # Reusable UI primitives
├── services/            # API abstraction layer
├── hooks/               # TanStack Query hooks + toast
├── mocks/               # Mock data store + delay utility
├── types/               # Shared TypeScript interfaces
├── utils/               # Currency, date, cn helpers
└── constants/           # Routes, query keys, currency config
```

| Folder | Responsibility |
|--------|----------------|
| `app/` | QueryClient provider, toast provider, React Router config |
| `pages/` | Feature screens composed from UI components and hooks |
| `components/ui/` | StatusBadge, Card, DataTable, FormField, Skeletons, etc. |
| `services/` | Async functions over in-memory mock data — assignment-complete as-is |
| `hooks/` | Thin wrappers around services with query keys and cache invalidation |
| `mocks/` | In-memory data stores and delay helper |
| `types/` | Domain models shared across layers |
| `utils/` | Decimal.js currency formatting, date formatting, clsx wrapper |
| `constants/` | Navigation routes, query key factory, currency/network mappings |
| `layouts/` | Dashboard shell with sidebar and mobile drawer |

## Setup Instructions

### Prerequisites

- Node.js 20+
- npm 10+

### Install & Run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Build for Production

```bash
npm run build
npm run preview
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | Type-check and produce production bundle |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit tests |
| `npm run test:watch` | Run Vitest in watch mode |

## Design Decisions

1. **Service layer over inline mocks** — Keeps pages testable; dummy data lives in `mocks/data.ts`, not in components.
2. **TanStack Query for all async data** — Eliminates boilerplate for loading/error/refetch and provides cache invalidation after mutations.
3. **Decimal.js for amounts** — Avoids floating-point errors when summing crypto/fiat values.
4. **Lazy-loaded routes** — Reduces initial bundle size; each page loads on demand.
5. **Reusable state components** — EmptyState, ErrorState, and skeletons ensure consistent UX across every screen.
6. **Zod + React Hook Form** — Schema-driven validation with accessible inline error messages.

## Tradeoffs

| Decision | Benefit | Cost |
|----------|---------|------|
| In-memory mock store vs MSW | Faster to implement; no service worker setup | Doesn't test HTTP layer; refresh resets created links in a fresh session pattern |
| Vitest unit tests (22 passing) | Covers currency utils, Zod schemas, and service filters | No RTL component or E2E coverage yet |
| Single layout for all routes | Consistent merchant experience | No separate auth/onboarding flows |
| USD formatting for dashboard totals | Familiar merchant reporting | Mixed-currency transactions are summed as raw decimals (see Assumptions) |

## Assumptions

- Dashboard "Total Received" treats all confirmed transaction amounts as USD-equivalent for display purposes (real product would use exchange rates).
- Payment link creation immediately adds a pending transaction to the store.
- Expired link status is computed at read time based on `expiresAt`.
- Merchant is already authenticated — no login flow included.
- Supported networks are mapped to currencies via a static config.

## Future Improvements

See **Deferred / Future Improvements** above for items explicitly out of scope for this submission.

## Accessibility Notes

- Semantic HTML: `<nav>`, `<main>`, `<table>`, `<dl>` for detail views
- `aria-label`, `aria-current`, `aria-live`, and `role="alert"` on interactive/status elements
- Visible focus rings via `:focus-visible` in global CSS
- Status badges expose text labels (not color-only)
- Mobile navigation drawer with overlay dismiss and keyboard-accessible close button
- Form fields associate labels, errors, and hints via `aria-describedby`

## Testing

Run the unit test suite:

```bash
npm run test
```

**22 tests passing** — currency formatting, Zod validation schemas, and mock service filter/pagination logic.

### Testing Strategy (future)

Recommended approach for production hardening:

1. **Unit tests** — `utils/currency.ts`, Zod schemas, query key factories *(implemented)*
2. **Component tests** — StatusBadge, EmptyState, form validation messages
3. **Integration tests** — MSW-backed flows: create payment link → appears in transactions list
4. **E2E tests** — Playwright smoke tests for dashboard load, search, and form submit

## If This Were Production (Out of Scope)

Not required for the take-home. For a real product, next steps would include a real API client, auth, CI, and monitoring.

---

Built with React + TypeScript + Vite. Mock API layer simulates 800ms network latency for realistic loading states.
