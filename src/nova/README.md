# NOVA — curated electronics storefront

A self-contained storefront that lives entirely under `src/nova/`. Nothing outside this
folder was modified except three files: `index.html` (entry + metadata), `tailwind.config.js`
(additive theme extension), and `tsconfig.json` (new).

## Running it

```bash
npm run dev      # http://localhost:5173
npm run build
npx tsc --noEmit # type check (the build itself uses esbuild and does not type check)
```

## Restoring the previous storefront

The old Redux/PayPal app is untouched in `src/App.jsx`, `src/main.jsx` and `src/pages/`.
To switch back, change the script tag in `index.html`:

```html
<script type="module" src="/src/main.jsx"></script>
```

Both apps can coexist; only one entry point is active at a time.

## Structure

```
src/nova/
  main.tsx            entry — mounts the router, retires the pre-hydration splash
  App.tsx             providers, persistent chrome, lazy routes
  styles.css          design tokens, base layer, the handful of custom utilities
  types/              Product, Category, CartLine, Filters
  data/               images.ts (verified photo ids), products.ts (38 products), categories.ts
  lib/                utils.ts (format, storage), motion.ts (one easing vocabulary)
  store/              cart, wishlist, recently-viewed, overlay state, add-to-cart flight
  hooks/              media queries, scroll lock, focus trap, magnetic pointer, drag rail
  components/
    ui/               Button, Reveal, SmartImage, Bits (label, badge, rating, counter…), States
    chrome/           Header, Footer, MobileMenu, SearchOverlay, CartDrawer, Cursor, Feedback
    product/          ProductCard, Gallery, Specs, Story
    shop/             Filters (shared by the desktop sidebar and the mobile sheet)
  sections/home/      Hero, Ticker, Featured, StickyShowcase, NewTechnology, Manifesto,
                      CategoryStage, Selection, EditorialClose
  pages/              Home, Shop, ProductDetail, Categories, Collections, Wishlist,
                      Checkout, Account, NotFound
```

## Conventions worth knowing

- **Colour** lives in CSS custom properties, not Tailwind classes, wherever a section can
  flip between the ink and paper palettes. Add `class="on-paper"` to a light section and
  every hairline, muted text colour and `.stage` inverts with it.
- **Motion** comes from `lib/motion.ts`. Use `EASE.out` and the shared variants rather than
  inventing new curves — the single easing vocabulary is most of why the site reads as one
  hand. `MotionConfig reducedMotion="user"` in `App.tsx` covers the accessibility side.
- **Images** are Unsplash photo ids, not URLs. `SmartImage` builds the `srcSet`, lazy-loads
  below the fold, blurs up, and falls back to a designed state if a file never arrives.
- **The custom cursor** reads `data-cursor="view | drag | zoom | close | default"` off the
  nearest ancestor. It is disabled entirely without a fine pointer.
- **Overlays** (search, cart, menu, filter sheet, lightbox) all pair `useLockScroll` with
  `lockSmoothScroll` and `useFocusTrap`, and carry `data-lenis-prevent`.
- **`overflow-x: clip`** on `html`/`body` — not `hidden`, which would break every
  `position: sticky` on the site.
