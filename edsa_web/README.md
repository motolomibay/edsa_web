# EDSA Web

A single-page React application built with Vite that showcases the Ethiopian Dental Student Association (EDSA). The site highlights oral-health outreach, featured dental news, and student initiatives inside a clean bluish/mint theme with React Router navigation.

## Stack

- Vite + React (JavaScript, JSX)
- React Router DOM for client-side routing
- `react-calendar` for the events calendar widget
- Modern CSS modules consolidated in `src/main.css`

## Getting Started

```bash
npm install
npm run dev   # starts Vite on http://localhost:5173
npm run build # bundles for production
npm run preview # serves latest production build
```

## Project Structure

```
edsa_web/
├── public/
├── src/
│   ├── components/
│   │   └── Header.jsx
│   ├── pages/
│   │   ├── Events.jsx
│   │   ├── Home.jsx
│   │   └── News.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── main.css
├── index.html
├── package.json
└── vite.config.js
```

## Implementation Notes

- `App.jsx` registers routes for `/`, `/events`, and `/news`, wrapping the layout with the persistent `Header` component.
- `Header.jsx` uses `NavLink` for active link styling and stays sticky at the top with a translucent backdrop.
- `Home.jsx` features a dental-focused hero gradient block plus grid cards for highlights and initiatives.
- `Events.jsx` embeds `react-calendar` and surfaces curated oral-health outreach events with placeholder copy.
- `News.jsx` displays a featured dental article with a placeholder image plus a newsroom grid.
- `main.css` defines the bluish design system (color tokens, typography, card styles, calendar overrides, responsive tweaks).

Feel free to adapt copy or data arrays to plug into live sources later.
