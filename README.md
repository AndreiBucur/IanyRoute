# IanyRoute Astro

Static Astro website for IanyRoute, a car service landing page for Botosani.

## Requirements

- Node.js 22.12 or newer
- npm

## Setup

```sh
npm install
```

## Development

```sh
npm run dev
```

The local dev server runs at `http://localhost:4321`.

## Production Build

```sh
npm run build
```

The static site is generated in `dist/`.

Preview the production build locally:

```sh
npm run preview
```

## Publish

### GitHub Pages

This repository includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

1. Push the project to a GitHub repository.
2. In GitHub, open `Settings` -> `Pages`.
3. Set `Build and deployment` -> `Source` to `GitHub Actions`.
4. Push to the `main` branch, or run the `Deploy to GitHub Pages` workflow manually.

The workflow builds the site with `BASE_PATH` set to the repository name, which is required for project pages such as `https://username.github.io/IanyRouteAstro/`.

For a custom domain or a `username.github.io` repository, set `BASE_PATH=/` when building.

### Other Static Hosts

Deploy the contents of `dist/` to any static hosting provider, such as Netlify, Vercel, Cloudflare Pages, or a conventional web host.

Recommended build settings:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22.12.0` or newer

Before going live, replace placeholder contact details such as `0700 000 000` and `contact@ianyroute.ro` with the final business information.
