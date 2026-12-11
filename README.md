# Hemant Nigam’s Astro portfolio

The Astro project lives at the repository root. Install dependencies and start development with:

```sh
npm ci
npm run dev
```

Open [localhost:4321](http://localhost:4321). For a local production preview, stop the development server and run:

```sh
npm run build
npm run preview
```

Astro writes the static site to `dist/`. Project and experience content lives in `src/portfolio.ts`. The canonical URL is set in `astro.config.mjs`.

## Search and GitHub Pages

The build generates `sitemap-index.xml` and preserves the old `sitemap.xml` address. The public `robots.txt` allows crawlers and points to the sitemap index. The custom domain remains `hemantnigam.dev`.

When ready to publish, set the repository’s **Settings → Pages → Source** to **GitHub Actions** and run **Deploy Astro to GitHub Pages** from the Actions tab. The workflow builds and publishes `dist/` and runs only when dispatched manually.
