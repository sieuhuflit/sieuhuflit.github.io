# sieuhuflit.github.io

Personal site of Sieu Thai: projects and coding notes. Built with [Astro](https://astro.build), served by GitHub Pages at https://sieuhuflit.github.io.

## Where things are

| Path | What |
|---|---|
| `src/pages/index.astro` | Home page |
| `src/pages/capybara-defense/*.md` | Capybara Defense home, privacy policy, terms, support (URLs used by the App Store, Google Play and AdMob: keep them) |
| `docs/**/*.md` | Coding notes, served at `/docs/<folder>/<file>`. Each folder's `_category_.json` gives its label and order |
| `public/` | Files served as they are: `app-ads.txt` (AdMob), `favicon.svg` |
| `src/layouts/`, `src/styles/global.css` | Page frame and styles |
| `src/plugins/callouts.mjs` | `:::info[Title]` ... `:::` callout boxes in notes (also `danger`, `success`) |

## Commands

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
npm run preview  # serve dist/
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`: build, then publish `dist/` to the `gh-pages` branch, which GitHub Pages serves. Pull requests only run the build (`test-deploy.yml`).
