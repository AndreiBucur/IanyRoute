# IanyRoute Astro

[IanyRoute](https://ianyroute.ro/) is an automotive service website for Botoșani, Romania. It uses Astro and deploys to GitHub Pages.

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

The [deployment workflow](.github/workflows/deploy.yml) builds and publishes the site on pushes to `main` or when started manually. The custom domain serves the site at the root path. The default `BASE_PATH` is `/`. For a subdirectory deployment, set `BASE_PATH` to the target path before building.

### Other Static Hosts

Deploy the contents of `dist/` to any static hosting provider, such as Netlify, Vercel, Cloudflare Pages, or a conventional web host.

Recommended build settings:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22.12.0` or newer
