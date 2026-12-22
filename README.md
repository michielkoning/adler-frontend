# Familienhotel Adler

This repository contains the public website for Familienhotel Adler in Lingenau, in Austria’s Bregenzerwald region. Guests can browse rooms and rates, explore holiday packages and last-minute offers, and find information about the restaurant, family facilities, and how to get to the hotel.

The site uses Nuxt 4, Vue 3, and TypeScript. It serves German, Dutch, and English under `/de`, `/nl`, and `/en`, with German as the default. It also supports installation as a progressive web app.

## Local development

Use Node.js 26 and pnpm.

```bash
pnpm install
pnpm dev
```

Open [the local site](http://localhost:3000/de/). Nuxt’s server endpoints fetch content from the hotel’s WordPress REST API at `api.adler-lingenau.com`, so CMS-backed pages need access to that host.

To enable the Google Maps embed locally, set `NUXT_PUBLIC_SCRIPTS_GOOGLE_MAPS_API_KEY` in `.env`. Use a Google Cloud project with billing and the Maps JavaScript API enabled. The contact page loads the map on request. The directions link also works without a key.

Set `NUXT_SCRIPTS_PROXY_SECRET` in the server environment for Nuxt Scripts proxy signature verification. Keep it out of public runtime config and version control.

Nuxt generates translation types from German during development. Run `pnpm exec eslint app` to catch unknown literal translation keys in scripts and templates. Keep dynamic keys and nested messages in sync across all three locale files.

## Project structure

| Path | Contents |
| --- | --- |
| `app/` | Vue pages, components, composables, and styles |
| `server/api/` | Nuxt endpoints that fetch and shape WordPress content |
| `server/schemas/` | Zod schemas for validating and transforming API data |
| `i18n/locales/` | German, Dutch, and English interface translations |
| `modules/prerender.ts` | Discovery of localized WordPress routes for prerendering |
| `public/` | Static assets and Netlify redirects |

## Build and deployment

Run `pnpm typecheck` to check TypeScript. Use `pnpm build` to create a production build and `pnpm preview` to preview it locally.

Netlify runs `pnpm generate` and publishes `dist`, as configured in `netlify.toml`. Generation fetches routes and content from WordPress to prerender the localized pages.
