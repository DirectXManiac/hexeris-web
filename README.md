# hexeris-web

Marketing site & documentation for **HxEngine** (codename *Hexeris*) — published at
**[hexeris.io](https://hexeris.io)**.

Built with [Astro](https://astro.build) + [Starlight](https://starlight.astro.build),
deployed to GitHub Pages.

## Stack

- **Astro** — the marketing landing (`/`) and SampleGame page (`/sample-game`) are
  custom Astro pages.
- **Starlight** — the documentation lives under `/docs`, themed to the HxEngine brand.
- **Fonts** — Space Grotesk + JetBrains Mono via `@fontsource`.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output → dist/
npm run preview  # preview the production build
```

## Project structure

```
public/
  brand/              brand assets (logo, mark, icon, splash) — from HxEngine Brand Kit
  screenshots/        marketing/gameplay screenshots (drop real images here)
  CNAME               custom domain: hexeris.io
src/
  styles/
    brand.css         brand tokens (palette, fonts) — source of truth for the look
    landing.css       marketing-page styles (.lp-*)
    starlight-theme.css  maps Starlight tokens onto the brand palette
  components/         Nav, Footer (shared by marketing pages)
  layouts/Landing.astro   shell for marketing pages (SEO head, nav, footer)
  pages/
    index.astro       landing page
    sample-game.astro SampleGame case study
  content/docs/docs/  documentation (Markdown) → served under /docs
  content.config.ts   Starlight content collection
astro.config.mjs      site config + Starlight sidebar
.github/workflows/deploy.yml   GitHub Pages deploy
```

## Adding screenshots

The landing and SampleGame pages have image slots that fall back to a labelled
placeholder if the file is missing. Drop real images into `public/screenshots/` using
these names:

| File | Used on |
|------|---------|
| `sample-game-hero.png`   | landing + SampleGame hero |
| `sample-game-level.png`  | SampleGame gallery |
| `sample-game-hook.png`   | SampleGame gallery |
| `sample-game-editor.png` | SampleGame gallery |

## Custom domain

`public/CNAME` contains `hexeris.io`. After the first deploy, set the custom domain in
the repo's **Settings → Pages**, and add DNS records at your registrar:

- **Apex (`hexeris.io`)** → four `A` records to GitHub Pages IPs
  (`185.199.108.153`, `.109.153`, `.110.153`, `.111.153`), or an `ALIAS`/`ANAME` to
  `DirectXManiac.github.io`.
- **`www`** → `CNAME` to `DirectXManiac.github.io`.

Then enable **Enforce HTTPS**.

## Deploy

Push to `main`. The workflow builds with Astro and publishes `dist/` to GitHub Pages.
In the repo settings, set **Pages → Build and deployment → Source = GitHub Actions**.
