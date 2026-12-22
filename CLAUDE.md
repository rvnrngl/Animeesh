# CLAUDE.md

Animeesh: a React single-page anime discovery site (frontend only): browse, search, trailers and links to official streaming services. No TypeScript.

Episodes play in-app only when AniList links an official YouTube playlist (embedded); otherwise the watch page shows the trailer. The old Consumet/Gogoanime scraper layer was removed in December 2026 after Consumet was taken down by DMCA; don't reintroduce a scraper.

## Commands
- `npm run dev` — Vite dev server
- `npm run build` / `npm run preview`
- `npm run lint` — ESLint, `--max-warnings 0` (fails on many existing `prop-types`/`no-unused-vars` errors)
- `node --test src` — the only tests: AniList mapping, search suggestions, genre URL parsing (these files use relative imports, not `@/`, so Node can load them)

## Stack
React 18 + Vite 4, react-router-dom v6, TanStack Query v5, axios, Tailwind 3 (+ shadcn-style `components/ui`, Radix, `cn()` in `src/lib/utils.js`), swiper (carousels), react-cookie. Alias `@` → `src/` (vite.config.js, jsconfig.json).

## Environment variables (`.env.local`, git-ignored)
Only the user/watch-list backend needs these; anime data needs no configuration.
- `VITE_API_USER_PROD` / `VITE_API_USER_LOCAL` — picked by `import.meta.env.MODE` in `src/services/userService.js`
- `VITE_API` is no longer read (still set on Vercel, harmless).

## Architecture (`src/`)
- `main.jsx` — providers: QueryClientProvider (no refetch on focus/mount, retry 1) → BrowserRouter.
- `App.jsx` — routes. `HomeLayout` (NavBar/Footer + Outlet) wraps: `/` Home, `<list>/page/:id` for every key in `api/animeLists.js` (recent, trending, popular, top-rated, airing, upcoming; all rendered by `pages/AnimeList.jsx`), `genres`, `schedule` (airing times by day, `?day=0..6`), `search`, `watch/:id` (StreamAnime), `user` → `profile` | `watch-list` (redirects to `auth` when logged out; `User` passes the loaded user through the Outlet context). `auth` is outside the layout; `*` → NotFound.
- `services/` — two axios instances (`apiService` for AniList GraphQL, `userService` for users/watch-list).
- `api/apiRequests.js` — the whole anime data layer: GraphQL queries plus `mapAnime`/`mapAnimeDetail`, which turn AniList media into the shape components use. Lists return `{ currentPage, hasNextPage, results }`. AniList allows about 30 requests per minute per IP.
- `components/Search.jsx` — search box with autocomplete (nav bar and mobile search page). AniList only matches whole words, so `utils/mergeSuggestions.js` first matches partial words against a cached top 100, then adds debounced AniList results.
- `pages/Genres.jsx` + `GenreFilter` — genre buttons; the selection lives in the URL (`?filter=[...]&page=`) and AniList returns anime matching all of them.
- `components/AnimeGrid.jsx` — loading/error/empty/loaded states for any list query, used by `AnimeList`, `Genres` and the home tabs (`BrowseTabs`).
- `components/NavBar.jsx` + `SideMenu.jsx` — top bar and slide-in menu (all screen sizes); add menu entries in `LINKS`.
- `components/AnimeHoverCard.jsx` — hover preview shared by `Cards` (grids) and `Slider` (rows).
- `features/` — account and watch-list calls (`account.js`, `addToWatchlist.js`, `removeToWatchlist.js`). The server (repo `animeesh-server`) answers 200 even when something fails, so `utils/checkMessage.js` turns its message into an error; components show `error.message`. Watch lists are limited to 10 by the server. `AddToListButton` is on the home carousel and watch page.
- `hooks/` — `UseFetchUserInfo` (React Query, key `["user", userID]`, includes the watch list; invalidate `["user"]` after changes), `useLogOut`, `UseLoading`.
- `pages/` — route components; `components/` — UI pieces (`ui/` = shadcn primitives, `Typography/` = Text/SubText); `Loaders/` — skeleton placeholders; `utils/` — small helpers (current season, strip HTML tags).

## Conventions / gotchas
- Auth state is client-side, only changed through `utils/session.js`: `userID` in `localStorage`, JWT in the `access-token` cookie. `userService` sends the token as `Authorization: Bearer`; a 401 clears the session and reloads. Also theme in `localStorage.theme` (dark mode via Tailwind `class`).
- `watch/:id` (StreamAnime) is a details page: `VideoPlayer` (YouTube playlist, else trailer) + `StreamingLinks` + `AnimeDetail` + `Recommendation`. The route kept its name so old links and watch-lists work.
- `vercel.json` rewrites every path to `index.html` so deep links work.
- Named exports for components/pages (`export const X`), `.jsx` for components, `.js` for logic. Import with `@/...`.
- Tailwind breakpoints are custom (`xs` 400, `sm` 640, `md` 768, `lg` 1024, `xl` 1280).
