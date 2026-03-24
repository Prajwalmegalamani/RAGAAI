# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Dev Commands

```bash
npm run dev          # Start dev server (Turbopack)
npm run build        # Production build
npm run lint         # ESLint
npm run start        # Serve production build
```

## Stack

- **Next.js 16** (App Router, Turbopack)
- **TypeScript**
- **Tailwind CSS v4** (config in `globals.css` via `@theme`, no `tailwind.config.js`)
- **shadcn/ui v4** (uses `@base-ui/react`, NOT Radix — use `render` prop instead of `asChild`)
- **Zustand v5** for client/UI state
- **TanStack Query v5** for server state (async data fetching, caching)
- **Axios** for HTTP requests via `/api` route handlers
- **Firebase Authentication** (lazy-initialized in `lib/firebase.ts`)
- **Recharts** for analytics charts
- **Sonner** for toast notifications (shadcn deprecated the toast component)

## Architecture

### Two-state model
- **Client state** (Zustand): auth user, sidebar toggle, patient view mode, filters/search. Stores in `src/store/`.
- **Server state** (TanStack Query): dashboard stats, analytics, patient list/details, notifications. Hooks in `src/hooks/`, service functions in `src/services/`.

Never put fetched API data into Zustand. Keep server state in React Query.

### Data flow
`src/data/*.json` → `src/app/api/*/route.ts` (mock API with simulated delay) → `src/services/*` (Axios) → `src/hooks/use-*-query.ts` (React Query) → components.

### Route structure
- `(auth)/login` — public login page
- `(protected)/dashboard|analytics|patients|patients/[id]` — auth-guarded via `ProtectedLayout`
- Root `/` redirects based on auth state

### Key patterns
- `src/app/providers.tsx` — client component wrapping QueryClientProvider + Toaster
- `src/components/layout/protected-layout.tsx` — auth guard, Firebase listener, service worker registration
- `src/constants/query-keys.ts` — centralized React Query keys
- API routes accept `?fail=true` to simulate server errors

### shadcn/ui v4 differences
Components use `@base-ui/react` instead of Radix UI. For composing Button as a Link:
```tsx
<Button render={<Link href="/path" />}>Label</Button>
```
Do NOT use `asChild` — it doesn't exist in this version.

Select `onValueChange` passes `string | null`, not `string`.

## Firebase setup
Copy `.env.local.example` to `.env.local` and fill in Firebase project credentials. Firebase init is lazy — the app builds without valid keys but auth features require them at runtime.
