# Decisions

## API and data

Fake Store API was the obvious pick — free, no auth, returns enough fields for a product grid and detail page. The catch is it has no variants or stock, so I faked both on the client. Stock is a deterministic number from the product id (`id * 7 + 13) % 21`) so it stays consistent across page loads. Colours and sizes are hardcoded arrays with Black/M as defaults when query params are missing or invalid.

I didn't add React Query or SWR. Two pages with straightforward fetch + `useState`/`useEffect` felt enough for this scope. A retry button on error states handles the main failure case.

## Cart architecture

Context API + a small `useLocalStorage` hook covers cart state without pulling in Redux or Zustand. Cart lines are keyed by `productId-color-size` so the same product in different variants shows as separate rows, which matches how most shops work.

The drawer lives in `Layout` rather than a portal. Simpler to wire up, and for a fixed header + one overlay it's fine. Body scroll is locked while open.

localStorage syncs on every cart change. No debounce — cart updates are infrequent and the payload is tiny.

## Routing and variants

Colour and size sit in URL search params so links are shareable and the back button behaves predictably. Selecting a variant updates params via `setSearchParams`; I didn't lift variant state into context because it only matters on the product page.

## Styling

SCSS modules with a single `_variables.scss` for colours and breakpoints. No component library — the brief asked for a clean but simple UI, and dropping in MUI or Tailwind would've felt like overkill for ~10 hours of work.

Layout is a basic responsive grid: 2 columns on mobile, 3–4 on wider screens. The cart drawer goes full-width on small screens (`max-width: 380px` on larger).

## What I'd do differently with more time

- Hook up a real stock check when adding to cart (right now you can add more than the fake stock allows).
- Extract a `useFetch` hook if more endpoints appear — didn't bother yet with only two fetch patterns.
- Add basic tests for cart reducer logic and variant URL parsing.
- Use `React.lazy` for route splitting, though the bundle is already small.
- Improve drawer enter/exit animation with a mount delay or a tiny transition library.

Overall I kept the structure flat and avoided abstractions I wasn't going to use twice. Happy to walk through any part in a review.
