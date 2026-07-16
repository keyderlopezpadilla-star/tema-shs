# Development guide

## Architecture overview

Aurora follows the Shopify **Online Store 2.0** model: JSON templates compose reusable
sections, and sections compose snippets.

```
layout/theme.liquid
  ├── snippets/css-variables.liquid   → design tokens from settings
  ├── snippets/meta-tags.liquid       → SEO + JSON-LD
  ├── assets/base.css                 → design system
  ├── assets/theme.js  (type=module)  → behaviour + custom elements
  ├── {% sections 'header-group' %}   → announcement-bar + header
  ├── {{ content_for_layout }}        → the page's JSON template
  └── {% sections 'footer-group' %}   → footer
```

### CSS
- Single stylesheet `assets/base.css`. All theming flows through CSS custom properties that
  are emitted per-store by `snippets/css-variables.liquid`.
- Dark/light are driven by `data-theme` on `<html>` (persisted in `localStorage`, with an
  auto mode that follows the OS).

### JavaScript
- `assets/theme.js` is a single ES module. Third-party libs are resolved through the import
  map declared in `theme.liquid` (`three`, `gsap`, `gsap/ScrollTrigger`, `lenis`).
- UI is built with **native custom elements** so sections stay self-contained and the
  Shopify theme editor can add/remove/reorder them safely (`shopify:section:load` re-inits).

Custom elements:

| Tag | Responsibility |
|-----|----------------|
| `aurora-scene` | Fullscreen animated WebGL gradient background |
| `hero-scene` | Interactive 3D object in the hero |
| `product-gallery` | Thumbnail/main media sync + hover zoom |
| `variant-selector` | Live variant switching, price, availability, URL, media |
| `quantity-input` | Accessible quantity stepper |
| `facet-filters` | AJAX collection/search filtering + sorting |
| `load-more` | Load-more button / infinite scroll |

### Data contracts (used by JS)
- Product form: `form[data-product-form]` containing `input[name="id"]`.
- Add button: `[data-add-button]` with inner `[data-add-text]`.
- Price node: `[data-price-target]`.
- Cart count: `[data-cart-count]`.
- Product grid: `[data-product-grid]`; results count `[data-results-count]`.
- AJAX cart re-renders the `cart-drawer` section; predictive search renders the
  `predictive-search` section.

## Adding a section

1. Create `sections/my-section.liquid` with markup + a `{% schema %}` block (add a
   `presets` entry so it appears in **Add section**).
2. Use design-system classes (`.section`, `.page-width`, `.button`, `.surface`, `.glass`,
   `data-reveal`) for consistency.
3. Reference shared snippets (`product-card`, `responsive-image`, `icon`, `price`).

## Local quality checks

```bash
# Theme Check (linting for Liquid/JSON/performance/a11y)
shopify theme check

# Live preview
shopify theme dev --store your-store.myshopify.com
```

## Conventions

- Keep Liquid logic in `{%- liquid -%}` blocks at the top of files where practical.
- Prefer CSS custom properties over hard-coded values so the theme editor stays in control.
- Never block first paint: defer/lazy-load anything heavy; guard all WebGL behind capability
  and reduced-motion checks.
