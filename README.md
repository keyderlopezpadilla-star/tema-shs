# Aurora — Premium Shopify Theme

Aurora is an original, production-ready Shopify Online Store 2.0 theme built for brands that
want an Awwwards-level storefront without sacrificing speed. It pairs a glassmorphic,
dark/light design system with WebGL (Three.js) ambience, smooth scrolling (Lenis), and
scroll-triggered motion — while staying fully theme-editor driven and dependency-light.

> Not a Dawn fork. Every section, snippet, and asset in this repo is written from scratch.

---

## Highlights

- **Design system** — CSS custom-property tokens, automatic dark / light / auto modes, glass panels, aurora gradients, fluid typography, configurable radius/spacing.
- **Motion** — Lenis smooth scroll, IntersectionObserver reveals, parallax, animated counters, magnetic buttons. Fully respects `prefers-reduced-motion`.
- **3D / WebGL** — animated shader background (`<aurora-scene>`) + interactive hero object (`<hero-scene>`), auto-disabled on low-power devices.
- **Commerce** — AJAX slide cart with free-shipping progress bar & upsells, predictive search, live variant switching, quick add, filtering/sorting with load-more/infinite scroll, recently viewed.
- **Product page** — immersive gallery (image / video / 3D model / AR via `model-viewer`), sticky buy panel, inventory status, trust badges, collapsible rows, related products.
- **SEO** — JSON-LD for Organization, WebSite, Product, Article, Breadcrumbs, FAQPage; Open Graph + Twitter cards; canonical URLs.
- **Accessibility** — semantic landmarks, skip link, focus-visible styles, ARIA on interactive components, keyboard-friendly.
- **Zero build step** — heavy libraries load lazily via ESM CDN + import maps, so the theme deploys straight to Shopify with no bundler required.

---

## Requirements

- A Shopify store (Online Store 2.0 compatible — any current plan).
- [Shopify CLI](https://shopify.dev/docs/themes/tools/cli) `3.x` for local development and deployment.

## Quick start

```bash
# 1. Clone
git clone https://github.com/keyderlopezpadilla-star/tema-shs.git
cd tema-shs

# 2. Connect to your store and preview live
shopify theme dev --store your-store.myshopify.com

# 3. Push as an unpublished theme when ready
shopify theme push --unpublished --theme "Aurora"
```

See [`docs/INSTALLATION.md`](docs/INSTALLATION.md) for the full setup checklist and
[`docs/DEVELOPMENT.md`](docs/DEVELOPMENT.md) for architecture and contribution notes.

## Theme structure

```
assets/      base.css design system + theme.js (ES module, custom elements)
config/      settings_schema, settings_data, header/footer section groups
layout/      theme.liquid, password.liquid
locales/     en.default.json (+ schema locale)
sections/    all page + home + customer sections (every one has {% schema %})
snippets/    reusable building blocks (product-card, price, icon, facets, ...)
templates/   JSON templates for every page type incl. customers/ + gift_card.liquid
docs/        installation & development guides
```

## Customisation

Everything is editable from **Online Store → Themes → Customize**:
colors (light & dark), typography, layout spacing/radius, motion toggles & speed,
product-card options, cart behaviour, social links and SEO. No code required.

## License

Released under the MIT License — see [`LICENSE`](LICENSE).

Third-party libraries are loaded from CDN at runtime and retain their own licenses:
Three.js (MIT), GSAP (Standard "No Charge" license), Lenis (MIT).
