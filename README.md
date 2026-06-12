# Basics Shop

A small shop front-end I put together for a take-home assignment. Products come from the [Fake Store API](https://fakestoreapi.com), the cart sticks around in `localStorage`, and styling is SCSS modules — no component library.

## Stack

- React 18
- Vite + TypeScript
- React Router
- Context API (cart)
- SCSS modules

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:5173

Production build:

```bash
npm run build
npm run preview
```

## What works

- Product grid with category filter
- Product page with colour/size in the URL (`?color=Black&size=M`)
- Cart drawer from the right — update qty, remove items
- Loading, error, empty cart, low-stock, and sold-out states
- Layout works on mobile and desktop

## Heads up

- Stock numbers are made up on the client — the API doesn't send inventory.
- Checkout is disabled; there's no payment flow, just the UI.
- Cart saves under `basics-shop-cart` in localStorage.

## Project layout

```
src/
  components/   cart, layout, products, shared UI
  context/      cart provider
  hooks/        useLocalStorage
  pages/        home + product detail
  services/     API calls
  styles/       globals and SCSS variables
  types/        shared types
  utils/        cart, stock, variant helpers
```

Trade-offs and things I'd change with more time are in `DECISIONS.md`.
