# Moneta — Money Manager Frontend

A React + Vite frontend for the existing Spring Boot Money Manager backend.

## Design direction

The UI blends the existing Moneta finance dashboard with the supplied Lucky Strike references:
- warm off-white / cream surfaces and the original finance dashboard structure;
- oversized condensed headings and bold uppercase editorial labels;
- Lucky Strike-inspired coral red, hot pink and yellow accents;
- 2px black outlines and offset black button/card shadows;
- playful circular decorations, while keeping the charts and finance data readable.

## Run locally

```bash
npm install
npm run dev
```

## Backend connection

Set the backend URL in `.env`:

```env
VITE_API_BASE_URL=https://wallet-app-yt81.onrender.com
```

`src/api/http.js` creates the shared Axios client. Its request interceptor reads the JWT from `localStorage` and attaches `Authorization: Bearer <token>` to protected calls. `src/api/services.js` contains the endpoint functions used by the pages.

The frontend expects these routes:
- `POST /login`
- `POST /register`
- `GET /activate?token=...`
- `GET /dashboard`
- `/incomes` CRUD
- `/expenses` CRUD
- `/categories` (including `GET /categories` for category selectors)

Check the actual DTO property names and response fields against the Java backend before production deployment. The frontend normalizes some common response shapes but cannot guarantee unknown DTOs.

## Deploy

Build with `npm run build` and deploy the `dist` directory to Netlify. Configure the backend's `FRONTEND_URL` environment variable to the exact Netlify origin so Spring Boot CORS accepts the frontend.
