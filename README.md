# F-150 2026 — Landing Page

A modern, responsive landing page for the (concept) 2026 Ford F-150, built with
**Vite + React** and **Tailwind CSS v4**. Rugged dark theme with blue/steel
accents, custom SVG truck illustration, and zero external image dependencies.

## Stack

- [Vite](https://vite.dev/) — build tool & dev server
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/vite`

## Getting started

```bash
npm install
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # production build to dist/
npm run preview  # preview the production build
```

## Structure

```
src/
├── App.jsx                  # page composition
├── index.css                # Tailwind import + custom theme tokens
└── components/
    ├── Navbar.jsx           # sticky nav with scroll state + mobile menu
    ├── Hero.jsx             # impactful hero + quick-stat bar
    ├── TruckSilhouette.jsx  # custom SVG truck illustration
    ├── Specs.jsx            # performance metrics + powertrain table
    ├── Features.jsx         # technology feature cards
    ├── Design.jsx           # design highlights + dimensions/trims
    ├── CTA.jsx              # build & price call-to-action
    ├── Footer.jsx           # footer with link columns
    └── Icons.jsx            # inline SVG icon set
```

## Sections

1. **Hero** — headline, CTAs, animated SVG truck, headline stats (torque, towing, 0–60).
2. **Performance & Capability** — power/torque/towing metrics and a 5-powertrain table.
3. **Intelligent by Design** — SYNC® 4, Pro Power Onboard™, Co-Pilot360™, and more.
4. **Design Highlights** — body, lighting, interior, plus dimensions and available trims.
5. **Call to Action** — Build & Price / Schedule a Test Drive.

> Specs are illustrative and this project is not affiliated with Ford Motor Company.
