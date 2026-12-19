# Horizon Properties

Premium real-estate marketing site. React 18 + Vite 6 single-page app with
client-side routing. There is no backend or database in this repository.

## Run

```sh
docker compose -f docker-compose.base44.yml up -d
```

The Vite dev server runs from the bind-mounted source on host port 3000, so
source edits hot-reload. Dependencies are installed into the `node_modules`
volume on container start (`npm install --no-package-lock`), so after editing
`package.json` restart the `web` service rather than rebuilding.

## Structure

- `src/pages` — one component per route: Home, Properties, PropertyDetail,
  About, Services, Team, Contact, NotFound.
- `src/components` — shared UI: `PropertyCard`, `TeamCard`, `FeaturedRail`
  (carousel), `Gallery` (incl. lightbox), `Modal`, `InquiryForm`, `Header`,
  `Footer`.
- `src/data/properties.js` — the property collection, shaped like a database
  row (id, slug, price, beds, gallery…). Filtering and sorting in
  `src/pages/Properties.jsx` read only from this module, so moving the data to
  an API means replacing it and nothing else.
- `src/data/site.js` — navigation, services, team, contact details, stats.
- `src/styles` — design tokens and primitives in `base.css`; the remaining
  files are scoped by area. No CSS framework is used.

## Notes

- Favourites live in `localStorage` under `horizon:favorites`, managed by
  `FavoritesProvider`.
- The contact and viewing forms validate and confirm **client-side only** —
  there is no API yet. Wire `InquiryForm` to a backend before launch.
- Team portraits: `TEAM[].image` is `null`, so `TeamCard` renders a monogram
  fallback. Drop portrait files into `public/images/team/` and set the path to
  switch to photography.
- Images live in `public/images`; `hero.jpg` is pre-compressed to ~2000px wide.
  Generated property imagery is 1264×848.
- `vite.config.js` sets `server.allowedHosts: true` for the development server
  only, because the preview proxy reaches it through a rotating hostname.
