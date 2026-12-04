# corunna-developers

The Corunna Developers website (https://corunnadevelopers.com): the studio and the products it builds, Chantello,
SportApply and UGuide.

Built with React 19, TypeScript, Vite and PrimeReact 10 (MIT), the same way as uguide-web, sportapply-web and
chantello-web. It's a static site: no backend, no environment variables.

## Design

Light and editorial ("Harbour", chosen by the owner on 3 Dec 2026 from three options): `src/Harbour.tsx` and
`src/harbour.css`, Inter throughout, navy on paper, and each product in its own brand colours.

## Content

Everything the site says about the studio and each product is in `src/content.ts`, with each product's own brand
colours (from its repository's README → Brand) and logo (`src/assets/`, copied from each product's repository).
Change a product's description there and every design shows it.

## Environments

| Branch    | Environment | Address                                      |
| --------- | ----------- | -------------------------------------------- |
| (laptop)  | LOCAL       | http://localhost:5173                        |
| `develop` | DEV         | https://develop.corunna-developers.pages.dev |
| `main`    | PROD        | https://corunnadevelopers.com                |

## Hosting (Cloudflare Pages)

Project `corunna-developers` (Cloudflare → Workers & Pages → Create → Pages → Connect to Git → this repo):
production branch `main`, build command `npm run build`, output directory `dist`, preview builds for `develop` only.
Then Custom domains → `corunnadevelopers.com` once the owner says to switch it over (its DNS is already on Cloudflare).
`public/_headers` sets the security and caching headers.

## First-time setup

1. Install Node.js 24 LTS and Git.
2. `npm install`
3. `npm run dev` and open http://localhost:5173

## Scripts

| Command           | What it does                     |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the local dev server       |
| `npm run build`   | Type-check and build to `dist/`  |
| `npm run preview` | Serve the built `dist/` locally  |
| `npm run lint`    | Lint with oxlint                 |

## Rallyreign pages

`rallyreign/*.html` are the public pages the App Store and Google Play link to (`/rallyreign/privacy`, `/terms`,
`/support`, `/delete-account`). Their content is in `src/rallyreign/`, and `npm run build` prerenders it into static
HTML (`scripts/prerender.mjs`), so each URL works on a fresh visit without JavaScript. Keep those URLs stable.
`public/app-ads.txt` is served at `/app-ads.txt` for AdMob (Rallyreign's publisher line).
