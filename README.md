# frontend-base

Generic single-page starter: **Vue 3**, **Vite**, **Tailwind CSS v4**. Use this repo as the default frontend template; clone or fork it for new sites.

**Repository:** `git@github.com:Anhelmz/frontend-base.git`

## Prerequisites

- **Node.js** [`.nvmrc`](.nvmrc) — **24.15.0** (current Active LTS “Krypton”). Run `nvm use` so local dev matches CI and [`package.json`](package.json) `engines`.

## Local development

```bash
make install   # or: npm ci
make dev       # or: npm run dev
```

Open **http://localhost:3000**. Vite provides **hot module replacement (HMR)** — edits to Vue, JS, and CSS update in the browser without a full reload.

Optional: copy [`.env.example`](.env.example) to `.env` for `VITE_*` build-time overrides.

## Production build

```bash
make build     # or: npm run build
```

Output is **`dist/`**. Production builds **minify JavaScript** (`esbuild`) and **CSS** (`cssMinify: true` in [`vite.config.js`](vite.config.js)).

Preview locally:

```bash
make preview
```

## Deploy (GitHub Actions → Bunny)

Workflow: [`.github/workflows/deploy-bunny.yml`](.github/workflows/deploy-bunny.yml).

Configure **Actions secrets**: `BUNNY_ACCESS_KEY`, `BUNNY_STORAGE_ZONE`, and optionally `BUNNY_PULL_ZONE` to purge the CDN after upload.

## Layout

```
├── .cursor/rules/       AI guidance for this repo and child sites
├── .github/workflows/   CI deploy
├── public/              Static files (copied into dist)
├── src/
│   ├── components/      Reusable Vue SFCs (add as the app grows)
│   ├── App.vue          Single-page root UI
│   ├── main.js          Entry point
│   └── style.css        Tailwind + global CSS
├── index.html
├── package.json
├── vite.config.js
└── Makefile
```

## Customizing a child site

1. Rename branding in [`src/App.vue`](src/App.vue) (`siteName`, `headline`, `tagline`).
2. Adjust colors in [`src/style.css`](src/style.css) `@theme`.
3. Add components under `src/components/` when sections grow.
4. Add **vue-router** only when you need multiple pages.

See [`.cursor/rules/frontend-base-structure.mdc`](.cursor/rules/frontend-base-structure.mdc) for conventions.
