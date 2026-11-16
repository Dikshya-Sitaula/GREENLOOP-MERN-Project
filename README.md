# GreenLoop

**Give Things Another Life.** A circular marketplace for Nepal where people **sell, swap, donate or repair** used items — and see their estimated impact.

Cities: Kathmandu · Lalitpur · Bhaktapur · Pokhara. Currency: NPR.

> All listings, members and stories are **demo data**. All impact figures are **estimates**.

## Screenshots

| Home | Explore | Item detail |
| --- | --- | --- |
| _screenshot placeholder_ | _screenshot placeholder_ | _screenshot placeholder_ |

| Create listing | Dashboard | Impact |
| --- | --- | --- |
| _screenshot placeholder_ | _screenshot placeholder_ | _screenshot placeholder_ |

## Tech stack

- **Frontend:** React, JavaScript, Vite, Tailwind CSS, React Router, Framer Motion, Axios, Lucide, Recharts, react-hot-toast
- **Backend:** Node.js, Express, JWT, bcryptjs, multer, express-validator, helmet, cors, morgan, express-rate-limit
- **Database:** MongoDB + Mongoose

Data flow: React → Axios → Express → Mongoose → MongoDB → JSON → React state → UI. No fake data lives in components.

## Setup

Prerequisites: Node 18+ and a running MongoDB (local or Atlas).

```bash
npm run install:all   # installs root, server and client dependencies
npm run dev           # starts API (5000) and client (5173) together
```

Open http://localhost:5173.

`server/.env` is created for local use; copy `server/.env.example` if you need to recreate it.

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | API port |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/greenloop` | Local MongoDB or an Atlas connection string |
| `JWT_SECRET` | _change me_ | Signs auth tokens |
| `JWT_EXPIRES_IN` | `7d` | Token lifetime |
| `CLIENT_URL` | `http://localhost:5173` | Allowed CORS origin |

If MongoDB is unreachable the server logs `Is MongoDB running? Check MONGO_URI` and exits.

### Seed data

The database seeds itself on first start when it has no items. To reset and reseed:

```bash
npm run seed
```

## Demo login

| Email | Password |
| --- | --- |
| `aarati@demo.np` | `demo1234` |
| `admin@demo.np` (admin) | `demo1234` |

## Features

- **Circularity Score** (0–100) on every item: condition + category longevity + repairability + reuse demand + pass-it-on bonus, with a visible breakdown
- **Explore** with search, filters, sort, pagination and URL-synced state; filters become a drawer on mobile
- **Create listing** wizard: type → photos (max 5, 5MB, images only) → details with live score preview → review
- **Swaps:** propose with one of your items; accepting completes both items and updates both people's impact
- **Dashboard:** my listings (edit / delete / complete), saved items, incoming and outgoing swaps
- **Impact:** animated stats, monthly area chart, action donut, levels (Seedling → Circular Champion), badges and a "How we calculate" explainer
- Ownership checks on every update and delete, validation on every write, centralized error handler

## Project structure

```
greenloop/
  client/  src/{components, pages, api, context, lib}
  server/  src/{config, models, routes, controllers, middleware, services, seed}
```

Business logic (score, impact, filtering) lives in `server/src/services/`; controllers stay thin; all HTTP calls live in `client/src/api/`.
