# Copilot Instructions for EDSA

## Startup & Tooling
- Use `npm run dev` for local work, `npm run build` for production bundles, `npm run preview` to sanity-check the build, and `npm run lint` to enforce the flat ESLint config in `eslint.config.js`.
- Tooling is plain JavaScript: no TypeScript configs remain, and Vite is configured via `vite.config.js` with the default React plugin.
- React Router DOM and `react-calendar` are the only extra runtime deps; keep installs lean so the site stays beginner-friendly.

## Architecture & Routing
- `src/main.jsx` guards the `#root` lookup, wraps `App` with `BrowserRouter`, and is the only place global CSS (`main.css`) is imported—keep new global imports there.
- `src/App.jsx` defines the `/`, `/events`, and `/news` routes plus a wildcard that falls back to `<Home />`; add new pages by updating both the `<Routes>` map and the navigation data in `Header.jsx`.
- `src/components/Header.jsx` renders once for the entire app, so cross-page banners or calls to action should live here.

## Styling System
- `src/main.css` centralizes tokens (CSS variables for the blue palette), layout primitives (`.page-section`, `.card-grid`), and shared UI atoms (`.tag`, `.primary-link`). Extend this file instead of scattering inline styles.
- The sticky header relies on `.site-header` and `.header-content`; if you adjust header height, also revisit the `main` element’s top padding so content clears the navbar.
- Responsive behavior is handled with a single `@media (max-width: 768px)` block—mirror this breakpoint when adding new layouts for consistency.

## Content Patterns
- EDSA stands for Ethiopian Dental Student Association—keep copy grounded in oral-health initiatives, outreach, and clinical training.
- Pages are pure functions with local placeholder data arrays; follow the shape used in `Home.jsx`, `Events.jsx`, and `News.jsx` (`title`, `date`, `description/excerpt`) to keep cards consistent.
- The hero copy is capitalized as “EDSA” and uses `.hero` plus `.hero-card`; reuse those classes for additional highlight blocks.
- Featured news imagery currently uses a `via.placeholder.com` URL—if you swap in assets, drop them in `public/` and reference `/assets/...` so Vite can cache-bust.

## Calendar Behavior
- `src/pages/Events.jsx` imports `'react-calendar/dist/Calendar.css'` and layers local overrides in `main.css`; keep any additional calendar styles in the same file to avoid cascade surprises.
- Dates are stored as `YYYY-MM-DD` strings and normalized through `calendarKey()` (using `en-CA` locale) before comparison; reuse that helper when adding filters or badges so timezone shifts don’t break highlighting.
- Event days add the custom `calendar-has-event` class, which draws a dot indicator; if you change the class name, update both the component and the `.calendar-has-event` styles.

## Component Guidelines
- Navigation labels live in the `navLinks` array inside `Header.jsx`; update that array (not hard-coded markup) when you add or rename sections.
- Cards share the `.info-card`, `.event-card`, and `.news-card` styles; when creating new card types, extend these classes or add variants nearby to retain the bluish theme and box shadow.
- Buttons use the `.primary-link` helper, and tags rely on `.tag`; align new CTAs with those classes for visual consistency.
- Keep new hooks local to each page component—there’s no global state manager, so lift state only if multiple pages truly need it.
