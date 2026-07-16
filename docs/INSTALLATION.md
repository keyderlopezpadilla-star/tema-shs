# Installation guide

## Option A — Shopify CLI (recommended)

1. Install the CLI: `npm install -g @shopify/cli @shopify/theme`
2. Authenticate and preview against your store:
   ```bash
   shopify theme dev --store your-store.myshopify.com
   ```
   This starts a local server with hot reload at `http://127.0.0.1:9292`.
3. Push the theme as unpublished:
   ```bash
   shopify theme push --unpublished --theme "Aurora"
   ```
4. In the Shopify admin, go to **Online Store → Themes**, find **Aurora**, and click
   **Publish** when you're ready to go live.

## Option B — Upload a ZIP

1. Download this repository as a ZIP (**Code → Download ZIP** on GitHub), or run
   `git archive -o aurora.zip HEAD`.
2. In the Shopify admin: **Online Store → Themes → Add theme → Upload ZIP file**.
3. Select the ZIP and upload.

> The ZIP must contain the theme folders (`assets/`, `config/`, `layout/`, ...) at the
> root — not nested inside another folder.

## Post-install checklist

- **Menus** — create `main-menu` and `footer` link lists under **Navigation** (the header
  and footer reference these handles by default).
- **Colors & fonts** — open **Customize → Theme settings** to set brand colors, fonts,
  radius, and motion preferences.
- **Home page** — the `index.json` template ships with demo content; edit each section in
  the theme editor and pick your collections.
- **Product metafields (optional)** — for star ratings, install a reviews app that writes to
  `reviews.rating` / `reviews.rating_count`, or map your own metafields.
- **3D / AR** — add 3D models to products in the admin; the gallery renders them with
  `<model-viewer>` automatically, including AR on supported devices.

## Performance notes

- Heavy libraries (Three.js, GSAP, Lenis) load lazily from a CDN via an import map, so the
  initial HTML/CSS payload stays small.
- WebGL effects are automatically skipped on low-power/touch devices and when the user has
  `prefers-reduced-motion` enabled.
- Images use responsive `srcset` + `loading="lazy"` and explicit width/height to avoid CLS.
