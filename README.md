# Familienhotel Adler

This repository contains the public website for Familienhotel Adler in Lingenau, in Austria’s Bregenzerwald region. Guests can browse rooms and rates, explore holiday packages and last-minute offers, and find information about the restaurant, family facilities, and how to get to the hotel.

The site uses Nuxt 4, Vue 3, and TypeScript. It serves German, Dutch, and English under `/de`, `/nl`, and `/en`, with German as the default. It also supports installation as a progressive web app.

## Local development

Use Node.js 26 and pnpm 12.29.0.

```bash
pnpm install
pnpm dev
```

Open [the local site](http://localhost:3000/de/). Nuxt’s server endpoints fetch content from the hotel’s WordPress REST API at `api.adler-lingenau.com`, so CMS-backed pages need access to that host.

To enable the Google Maps embed locally, set `NUXT_PUBLIC_SCRIPTS_GOOGLE_MAPS_API_KEY` in `.env`.

## Project structure

| Path | Contents |
| --- | --- |
| `app/` | Vue pages, components, composables, and styles |
| `server/api/` | Nuxt endpoints that fetch and shape WordPress content |
| `server/schemas/` | Zod schemas for validating and transforming API data |
| `i18n/locales/` | German, Dutch, and English interface translations |
| `modules/prerender.ts` | Discovery of localized WordPress routes for prerendering |
| `public/` | Static assets and Netlify redirects |

## Pull request checks

Run the same checks locally from the repository root. Installation runs `nuxt prepare` through the `postinstall` script. These checks do not require a Google Maps key or a live WordPress site.

```bash
pnpm install --frozen-lockfile
pnpm typecheck
pnpm lint:js:check
pnpm lint:css:check
```

Type checking includes Vue components and server code. Both lint checks report errors without editing files. To apply automatic fixes locally, run `pnpm lint`.

## Build and deployment

Use `pnpm build` to create a production build and `pnpm preview` to preview it locally.

Netlify runs `pnpm generate` and publishes `dist`, as configured in `netlify.toml`. Generation fetches routes and content from WordPress to prerender the localized pages.
