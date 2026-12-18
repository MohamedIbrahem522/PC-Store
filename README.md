# PC Store

A bilingual computer-parts storefront demo built with React: 83 products across eight categories, a catalogue with search and filters, product pages, and a full Arabic RTL layout with an English switch.

**Live demo:** https://pc-store-six-peach.vercel.app/

![PC Store home page in Arabic](docs/preview.png)

## What it is

A front-end demo of an electronics store: processors, motherboards, graphics cards, RAM, cases, monitors, fans and coolers, and storage (SSD/HDD). It is a React single-page app with client-side routing. There is no backend, no accounts and no payments: the site says so itself in a demo bar at the top of every page.

Product data lives in `src/productsdata.js` (83 items with name, brand, category, price in EGP, discount and stock) and the Arabic/English copy in `src/i18n.js`.

## What works

- Home page with today's offers (the biggest discounts), category tiles with live product counts, and the whole catalogue.
- Search by name, brand or category, plus category filtering from the header and the sidebar.
- Product page with price, the crossed-out list price, discount, stock state and a short spec list.
- A per-product cart page: the demo has no shared cart, so the cart page belongs to one product at a time.
- Arabic RTL and English LTR across the whole page; the choice is saved in `localStorage`.
- `/login` and `/register` are routes, but they show a demo notice instead of a form: this project has no authentication.

## Run it locally

```bash
npm install
npm start          # http://localhost:3000
npm run build      # production build
```

The project is a Create React App (react-scripts 5) build.

## Structure

```
src/productsdata.js   the 83 demo products
src/i18n.js           Arabic/English strings, direction and the saved language choice
src/App.js            layout, header, routing
src/Home.js           offers, categories and the catalogue
src/Products.js       catalogue with search and filters
src/ProductDetails.js product page
src/ProductCart.js    per-product cart page
src/About.js          about page
```

## Honest notes

Demo only: no orders, no payments, no shared cart and no real login. Product photos are stock images bundled in `public/img/products/`.

Author: Mohamed Ibrahem - [GitHub](https://github.com/MohamedIbrahem522) - [Portfolio](https://my-portfolio-gamma-five-35.vercel.app/)
