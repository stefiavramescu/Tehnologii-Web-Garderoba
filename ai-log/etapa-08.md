# Stage 8: AI log

## Tools
- Claude

## Conversations
- no share links provided yet

## Key requests
- Asked: How to split the app into pages with React Router (list, detail page at `/haine/:id`, about page, 404 page), build a shared `Layout` with `Outlet` and `NavLink`, and move the styles into CSS Modules.
- Got: The route map in `App.jsx`, the `Layout` component, a detail page that reads the id with `useParams` and loads one item with `fetchHaina(id)`, and the CSS split into `*.module.css` files plus a small global `index.css`.
- Changed or rejected: Kept my own design (gradient header, light/dark toggle, card layout) and my own field names (`titlu`, `sezon`, `gata`); added a `categorie` field that is shown only on the detail page.

## What I learned / what did not work
- I learned the difference between `<Link>` and `<a href>`, why `NavLink` needs `end` on the `/` link, and why `useParams` returns text.
- I learned how CSS Modules generate unique class names so styles from one component do not clash with another.
