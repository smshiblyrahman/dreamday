# DreamDay — Full-Stack E-Commerce & Grocery Delivery Platform

A production-grade omnichannel grocery and daily essentials delivery platform (inspired by Shwapno). Built with a microservices backend and multiple frontend apps.

## Tech Stack

- **Backend:** Node.js 20, TypeScript, NestJS 10, Prisma (PostgreSQL)
- **Frontend:** Next.js 14 (App Router), React 18, Tailwind CSS, Zustand, TanStack Query
- **Infrastructure:** Docker Compose (PostgreSQL, Redis, RabbitMQ, Elasticsearch, MinIO)

## Monorepo Structure

```
dreamday/
├── apps/
│   ├── api-gateway/       # NestJS API Gateway (port 3000)
│   ├── auth-service/      # Auth: OTP, JWT (port 3001)
│   ├── user-service/      # Users, addresses (port 3002)
│   ├── product-service/   # Products, categories (port 3003)
│   ├── order-service/     # Orders, cart, slots (port 3004)
│   └── customer-web/      # Next.js customer app (port 4000)
├── packages/
│   ├── prisma-schema/     # Shared Prisma schema & client
│   ├── shared-types/      # Shared TypeScript types
│   ├── shared-constants/  # RabbitMQ, etc.
│   ├── shared-utils/      # Utilities
│   └── rabbitmq-client/   # RabbitMQ client
├── infrastructure/docker/ # docker-compose.yml
└── scripts/seed.ts        # Database seed
```

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start infrastructure (PostgreSQL, Redis)

```bash
cd infrastructure/docker && docker-compose up -d postgres redis
cd ../..
```

### 3. Environment

Copy env for services that need DB/Redis:

- `packages/prisma-schema`: set `DATABASE_URL=postgresql://dreamday:dreamday_secret@localhost:5432/dreamday_db`
- `apps/auth-service`: copy `apps/auth-service/.env.example` to `.env`
- `apps/customer-web`: set `NEXT_PUBLIC_API_URL=http://localhost:3000/api/v1`

Root `.env` (optional):

```bash
DATABASE_URL=postgresql://dreamday:dreamday_secret@localhost:5432/dreamday_db
REDIS_URL=redis://localhost:6379
JWT_ACCESS_SECRET=dev-secret-change-in-production
```

### 4. Generate Prisma client & migrate

```bash
cd packages/prisma-schema && npx prisma generate && npx prisma db push
cd ../..
```

### 5. Seed database

```bash
npm run db:seed
```

(Or run `npx tsx scripts/seed.ts` from root.)

### 6. Run services

**Option A — All backend + customer web (multiple terminals):**

```bash
# Terminal 1 — API Gateway
npm run dev --workspace=@dreamday/api-gateway

# Terminal 2 — Auth
npm run dev --workspace=@dreamday/auth-service

# Terminal 3 — User
npm run dev --workspace=@dreamday/user-service

# Terminal 4 — Product
npm run dev --workspace=@dreamday/product-service

# Terminal 5 — Order
npm run dev --workspace=@dreamday/order-service

# Terminal 6 — Customer Web
npm run dev --workspace=@dreamday/customer-web
```

**Option B — From root (if turbo runs all):**

```bash
npm run dev
```

### 7. Open apps

- **Customer Web:** http://localhost:3000 (or 4000 if customer-web runs on 4000)
- **API:** http://localhost:3000/api/v1/health

## Auth (Customer)

1. Open customer web → Login.
2. Enter phone (e.g. `01711111111`) → Send OTP.
3. In dev, OTP is logged in auth-service console (e.g. `[DEV] OTP for +8801711111111: 123456`).
4. Enter OTP → Verify & Login.

## Admin login (dev)

Set `ADMIN_PASSWORD=admin123` in auth-service `.env`. Use any admin user email with that password (create admin user in DB or use seed).

## Build

```bash
npm run build
```

## License

Proprietary.
