# Ketabi (كتابي) — Refactored Bookstore

Full-stack TypeScript refactor of the Ketabi bookstore, separated into independently deployable `frontend/` and `backend/` folders.

## Project Structure

```text
ketabe/
├── frontend/
│   ├── html/          # Descriptive HTML pages (index.html, cart.html, admin.html)
│   ├── css/           # Feature-scoped CSS files (base, header, hero, catalog, modal, etc.)
│   ├── types/         # Pure TypeScript type & interface definitions only
│   ├── components/    # Reusable UI components (BrandLogo, BookCard, ModalPanel, etc.)
│   ├── ts/            # Application logic (api/, config/, dom/, storage/, state/, services/, controllers/, pages/)
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
└── backend/
    ├── src/
    │   ├── config/        # Environment parsing
    │   ├── types/         # Domain & API types
    │   ├── data/          # Initial seed data (UUIDs generated via `uuid`)
    │   ├── repositories/  # Async interfaces + in-memory implementations (ready for PostgreSQL)
    │   ├── middleware/    # Rate limiters, admin auth, error & 404 handlers
    │   ├── validators/    # Request payload & UUID validation
    │   ├── services/      # Business logic layer
    │   ├── controllers/   # Express HTTP handlers
    │   ├── routes/        # Modular route definitions
    │   ├── app.ts         # Express app & repository composition root
    │   └── server.ts      # Server entry point
    ├── .env.example
    ├── package.json
    └── tsconfig.json
```

## Running Locally

### 1. Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Runs at `http://localhost:4000` (API base URL: `http://localhost:4000/api`).

### 2. Frontend
```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```
Runs at `http://localhost:5173`.

## API Setup & Per-Call Credential/Header Options

The frontend configures Axios once in `frontend/ts/api/api-client.ts` with `baseURL`, timeout, `withCredentials: true`, and default headers (`Accept`, `Content-Type`, `X-Client-Name`, optional `Authorization`). Route constants live in `frontend/ts/api/api-routes.ts`.

Each API function accepts an optional `ApiRequestOptions` object to control cookies/headers per call:
- `shouldIncludeCredentials?: boolean`
- `shouldIncludeDefaultHeaders?: boolean`
- `shouldIncludeAuthHeader?: boolean`
- `customHeaders?: Record<string, string>`
- `queryParameters?: Record<string, string | number | boolean | undefined>`
- `timeoutMs?: number`

## Backend Features

- **UUID v4 IDs**: Every created `Book`, `Offer`, `BookRequest`, `Order`, `OrderItem`, and `AdminSession` uses `uuid` (`v4`), validated via `uuid.validate`.
- **Rate Limiting**: Tiered `express-rate-limit` middleware applied across:
  - `/api` (general limiter)
  - `POST /api/auth/login` (strict auth limiter)
  - Admin mutations (`POST`/`PUT`/`PATCH`/`DELETE` books, offers, exports)
  - Public form submissions (`POST /api/book-requests`, `POST /api/orders`)
- **PostgreSQL Readiness**: All repositories implement async interfaces under `backend/src/repositories/interfaces/`. To integrate PostgreSQL later, add implementations using `pg` in `backend/src/repositories/postgres/` and swap them inside `createRepositories()` in `backend/src/app.ts`.
