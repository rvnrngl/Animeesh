# CLAUDE.md

Animeesh: a React single-page anime discovery site (frontend only): browse, search, trailers and links to official streaming services. No TypeScript.

Episodes play in-app only when AniList links an official YouTube playlist (embedded); otherwise the watch page shows the trailer. The old Consumet/Gogoanime scraper layer was removed in December 2026 after Consumet was taken down by DMCA; don't reintroduce a scraper.

## Commands
- `npm run dev` — Vite dev server
- `npm run build` / `npm run preview`
- `npm run lint` — ESLint, `--max-warnings 0` (fails on many existing `prop-types`/`no-unused-vars` errors)
- `node --test src/api/apiRequests.test.js` — tests for the AniList mapping (the only tests)

## Stack
React 18 + Vite 4, react-router-dom v6, TanStack Query v5, axios, Tailwind 3 (+ shadcn-style `components/ui`, Radix, `cn()` in `src/lib/utils.js`), swiper (carousels), react-cookie. Alias `@` → `src/` (vite.config.js, jsconfig.json).

## Environment variables (`.env.local`, git-ignored)
Only the user/watch-list backend needs these; anime data needs no configuration.
- `VITE_API_USER_PROD` / `VITE_API_USER_LOCAL` — picked by `import.meta.env.MODE` in `src/services/userService.js`
- `VITE_API` — same backend, used directly by `features/addToWatchlist.js`, `removeToWatchlist.js`, `updateAnimeEpisode.js` and `components/DeleteUserComponent.jsx`

## Architecture (`src/`)
- `main.jsx` — providers: CookiesProvider → QueryClientProvider (no refetch on focus/mount, retry 1) → BrowserRouter.
- `App.jsx` — routes. `HomeLayout` (NavBar/Footer + Outlet) wraps: `/` Home, `popular/page/:id`, `recent/page/:id`, `genres`, `search`, `watch/:id` (StreamAnime), `user` → `profile` | `watch-list`. `auth` is outside the layout; `*` → NotFound.
- `services/` — two axios instances (`apiService` for AniList GraphQL, `userService` for users/watch-list).
- `api/apiRequests.js` — the whole anime data layer: GraphQL queries plus `mapAnime`/`mapAnimeDetail`, which turn AniList media into the shape components use. Lists return `{ currentPage, hasNextPage, results }`. AniList is rate limited per IP.
- `features/` — watch-list calls using `localStorage.userID`; errors are only `console.log`ged (getWatchlist returns `{ error: true }`). Only `getWatchlist` is used: no page currently has an add/remove button.
- `hooks/` — `UseFetchUserInfo` (loads `/user/:userID`), `UseLoading`, `UseBodyScroll`, `useNavigationById`.
- `pages/` — route components; `components/` — UI pieces (`ui/` = shadcn primitives, `Typography/` = Text/SubText); `Loaders/` — skeleton placeholders; `utils/` — small helpers (current season, strip HTML tags).

## Conventions / gotchas
- Auth state is client-side: `userID`/`userName` in `localStorage`, `access-token` cookie, theme in `localStorage.theme` (dark mode via Tailwind `class`).
- `watch/:id` (StreamAnime) is a details page: `VideoPlayer` (YouTube playlist, else trailer) + `StreamingLinks` + `AnimeDetail` + `Recommendation`. The route kept its name so old links and watch-lists work.
- `vercel.json` rewrites every path to `index.html` so deep links work.
- Named exports for components/pages (`export const X`), `.jsx` for components, `.js` for logic. Import with `@/...`.
- Tailwind breakpoints are custom (`xs` 400, `sm` 640, `md` 768, `lg` 1024, `xl` 1280).
