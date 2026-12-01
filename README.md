# Inventory Manager — Stockroom

An independent portfolio project for local inventory operations, built with Angular 15, Angular Material, TypeScript and SCSS.

## Features
- Add, edit and delete products with unique SKUs and numeric validation.
- Stock adjustments, low-stock alerts and a movement log.
- Search, category/status filters, sorting and CSV export.
- Responsive layout and persistence via browser localStorage.

All data are fictional. This demo has no server, authentication or external integrations.

## Run locally

Node 16.20.2 and npm 8.19.4:
    npm ci
    npm start

Open http://localhost:4200.

    npm run build
    npm test -- --watch=false --browsers=ChromeHeadless

Legacy Angular and Node dependencies should be reviewed and upgraded before production use.
