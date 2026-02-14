# 🛒 DreamDay — Full-Stack E-Commerce & Grocery Delivery Platform
## Complete Cursor IDE Build Prompt (Production-Grade)

> **Project:** DreamDay — A Shwapno-inspired omnichannel grocery & retail delivery platform  
> **Prompt Type:** Cursor IDE Full Codebase Generation  
> **Scope:** Microservices Backend + 5 Frontend Apps + Real-time Systems + RabbitMQ + Full DevOps  
> **Target:** Production-ready, deployable on Docker/Kubernetes

---

## 🧠 CURSOR INSTRUCTIONS — READ FIRST

You are an expert full-stack engineer. Build **DreamDay**, a complete production-grade grocery e-commerce platform from scratch. Follow every specification below **exactly**. Use best practices throughout: SOLID principles, clean architecture, proper error handling, input validation, security hardening, and comprehensive documentation.

**Build rules for Cursor:**
- Generate ALL files completely — no placeholders, no `// TODO`, no stubs
- Every function must be fully implemented with real logic
- All database schemas must include indexes, constraints, and relations
- All API endpoints must include validation middleware, auth guards, and error handling
- Generate `.env.example` for every service
- Generate `README.md` for every service and the root project
- Use TypeScript everywhere (strict mode)
- Add JSDoc comments on every exported function and class
- Every microservice must be independently runnable with `docker-compose up`

---

## 📋 TABLE OF CONTENTS

1. [Project Overview](#1-project-overview)
2. [Technology Stack](#2-technology-stack)
3. [Monorepo Structure](#3-monorepo-structure)
4. [Microservices Architecture](#4-microservices-architecture)
5. [Database Design](#5-database-design)
6. [RabbitMQ Message Bus](#6-rabbitmq-message-bus)
7. [Real-time Systems](#7-real-time-systems)
8. [Backend — All Microservices](#8-backend--all-microservices)
9. [Frontend — Customer Web App](#9-frontend--customer-web-app)
10. [Frontend — Admin Dashboard](#10-frontend--admin-dashboard)
11. [Frontend — Super Admin Panel](#11-frontend--super-admin-panel)
12. [Frontend — Rider Mobile App](#12-frontend--rider-mobile-app)
13. [Frontend — Franchise Portal](#13-frontend--franchise-portal)
14. [Authentication & Security](#14-authentication--security)
15. [Payment Integration](#15-payment-integration)
16. [Notification System](#16-notification-system)
17. [Loyalty & Points System](#17-loyalty--points-system)
18. [DevOps & Deployment](#18-devops--deployment)
19. [Testing Requirements](#19-testing-requirements)
20. [Environment Variables](#20-environment-variables)

---

## 1. PROJECT OVERVIEW

**DreamDay** is an omnichannel grocery and daily essentials delivery platform inspired by Shwapno (Bangladesh's largest supermarket chain). The platform connects:

- **Customers** who shop online via web and mobile
- **Store Admins** who manage inventory and fulfill orders
- **Zone Admins** who oversee clusters of stores
- **Super Admins** who control the entire platform
- **Riders** who deliver orders to customers
- **Franchise Partners** who own and operate stores

**Core Business Features:**
- Customers browse a catalogue of 5,000+ grocery/retail products
- Place orders with scheduled or ASAP delivery slots
- Multiple payment methods: COD, bKash, Nagad, Card, Wallet
- Riders pick up from nearest store and deliver within 2–4 hours
- Admin staff manage inventory, pricing, promotions, and operations
- Super Admin governs the entire platform with full analytics
- Real-time GPS tracking of delivery riders
- Live order status push to all participants
- Loyalty points ("DreamStars") program
- Flash sales with real-time stock countdowns
- Franchise partner revenue and commission management

---

## 2. TECHNOLOGY STACK

### Backend
```
Runtime:         Node.js 20 LTS + TypeScript 5.x (strict)
Framework:       NestJS 10.x (all microservices)
API Gateway:     NestJS API Gateway with HTTP Proxy + JWT validation
ORM:             Prisma 5.x (PostgreSQL) + Mongoose 8.x (MongoDB)
Primary DB:      PostgreSQL 16 (transactional data)
Document DB:     MongoDB 7 (product catalogue, search, analytics events)
Cache:           Redis 7 (sessions, rate limiting, real-time data, pub/sub)
Message Broker:  RabbitMQ 3.13 with management UI
Real-time:       Socket.IO 4.x (WebSocket server on Gateway + services)
Search:          Elasticsearch 8.x (product search, autocomplete)
File Storage:    MinIO (S3-compatible, self-hosted) + AWS S3 SDK
Email:           Nodemailer + SMTP / SendGrid
SMS:             Twilio / local BD SMS gateway adapter
Push:            Firebase Admin SDK (FCM)
Authentication:  Passport.js + JWT (access + refresh tokens) + OTP (Redis)
Validation:      class-validator + class-transformer
Logging:         Winston + Morgan (HTTP) → centralized via Loki
Monitoring:      Prometheus + Grafana
Tracing:         Jaeger (OpenTelemetry)
Documentation:   Swagger/OpenAPI 3.0 (auto-generated per service)
```

### Frontend — Customer Web App
```
Framework:       Next.js 14 (App Router, SSR + SSG)
Language:        TypeScript 5.x
Styling:         Tailwind CSS 3.x + shadcn/ui
State:           Zustand + React Query (TanStack Query v5)
Real-time:       Socket.IO Client
Maps:            react-google-maps / Leaflet.js
Payments:        bKash SDK, Nagad SDK, SSL Commerz React
Forms:           React Hook Form + Zod validation
Animations:      Framer Motion
i18n:            next-i18next (English + Bengali)
```

### Frontend — Admin & Super Admin Dashboard
```
Framework:       Next.js 14 (App Router)
Language:        TypeScript 5.x
UI Library:      Ant Design 5.x + custom overrides
Charts:          Recharts + Apache ECharts
State:           Zustand + React Query
Real-time:       Socket.IO Client
Maps:            React Leaflet (rider tracking)
Tables:          TanStack Table v8
```

### Frontend — Rider Mobile App
```
Framework:       React Native 0.74 (Expo SDK 51)
Language:        TypeScript 5.x
Navigation:      React Navigation v6
Maps:            react-native-maps + Google Maps SDK
Real-time:       Socket.IO Client
Background:      expo-task-manager (background GPS)
State:           Zustand
Notifications:   expo-notifications
```

### Frontend — Franchise Portal
```
Framework:       Next.js 14
Language:        TypeScript
UI:              shadcn/ui + Tailwind CSS
Charts:          Recharts
```

### DevOps
```
Containerization: Docker + Docker Compose (dev) + Kubernetes (prod)
Registry:         DockerHub / GitHub Container Registry
CI/CD:            GitHub Actions
Reverse Proxy:    Nginx (SSL termination, load balancing)
SSL:              Let's Encrypt / Certbot
Secrets:          HashiCorp Vault / Kubernetes Secrets
```

---

## 3. MONOREPO STRUCTURE

```
dreamday/
├── .github/
│   └── workflows/
│       ├── ci.yml                   # PR checks: lint, test, build
│       ├── cd-staging.yml           # Deploy to staging on merge to develop
│       └── cd-production.yml        # Deploy to prod on merge to main
│
├── apps/
│   ├── api-gateway/                 # NestJS API Gateway (port 3000)
│   ├── auth-service/                # Authentication microservice (port 3001)
│   ├── user-service/                # User management (port 3002)
│   ├── product-service/             # Product catalogue & inventory (port 3003)
│   ├── order-service/               # Order management & lifecycle (port 3004)
│   ├── payment-service/             # Payment processing (port 3005)
│   ├── delivery-service/            # Rider management & routing (port 3006)
│   ├── notification-service/        # Push/SMS/Email/In-app (port 3007)
│   ├── analytics-service/           # BI & reporting (port 3008)
│   ├── loyalty-service/             # DreamStars points engine (port 3009)
│   ├── search-service/              # Elasticsearch product search (port 3010)
│   ├── franchise-service/           # Franchise management (port 3011)
│   ├── realtime-service/            # Socket.IO hub service (port 3012)
│   │
│   ├── customer-web/                # Next.js customer-facing website
│   ├── admin-dashboard/             # Next.js store/zone admin panel
│   ├── superadmin-panel/            # Next.js super admin panel
│   ├── rider-app/                   # React Native Expo rider app
│   └── franchise-portal/            # Next.js franchise partner portal
│
├── packages/
│   ├── shared-types/                # Shared TypeScript interfaces & DTOs
│   ├── shared-utils/                # Common utility functions
│   ├── shared-constants/            # Enums, constants, event names
│   ├── rabbitmq-client/             # Shared RabbitMQ client wrapper
│   ├── prisma-schema/               # Shared Prisma schema
│   └── ui-components/               # Shared React component library
│
├── infrastructure/
│   ├── docker/
│   │   ├── docker-compose.yml           # Full dev environment
│   │   ├── docker-compose.staging.yml   # Staging overrides
│   │   └── docker-compose.prod.yml      # Production overrides
│   ├── kubernetes/
│   │   ├── namespace.yaml
│   │   ├── deployments/             # One YAML per service
│   │   ├── services/
│   │   ├── ingress/
│   │   ├── configmaps/
│   │   └── secrets/
│   ├── nginx/
│   │   ├── nginx.conf
│   │   └── ssl/
│   ├── prometheus/
│   │   └── prometheus.yml
│   └── grafana/
│       └── dashboards/
│
├── scripts/
│   ├── seed.ts                      # Full database seeding script
│   ├── migrate.ts                   # Run all migrations
│   └── generate-api-docs.ts
│
├── package.json                     # Turborepo root config
├── turbo.json                       # Turborepo pipeline
├── tsconfig.base.json               # Base TS config
├── .eslintrc.js                     # Root ESLint config
├── .prettierrc                      # Prettier config
└── README.md
```

---

## 4. MICROSERVICES ARCHITECTURE

### Communication Patterns

```
┌─────────────────────────────────────────────────────────────┐
│                     CLIENT APPLICATIONS                       │
│  customer-web │ admin-dashboard │ superadmin │ rider-app      │
└───────────────────────────┬─────────────────────────────────┘
                            │ HTTP/WebSocket
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      API GATEWAY :3000                        │
│  • JWT validation     • Rate limiting    • Request routing    │
│  • HTTP reverse proxy • WebSocket proxy  • Swagger aggregation│
└──────┬──────────┬──────────┬──────────┬───────────┬─────────┘
       │          │          │          │           │
       │ HTTP     │ HTTP     │ HTTP     │ HTTP      │ HTTP
       ▼          ▼          ▼          ▼           ▼
  auth-svc   user-svc  product-svc  order-svc  delivery-svc
  :3001      :3002     :3003        :3004       :3006
       │          │          │          │           │
       └──────────┴──────────┴────┬─────┴───────────┘
                                  │
                         ┌────────▼────────┐
                         │   RabbitMQ :5672 │
                         │  (Message Bus)   │
                         └────────┬────────┘
                                  │ AMQP
              ┌───────────────────┼───────────────────┐
              ▼                   ▼                   ▼
       notification-svc    analytics-svc       loyalty-svc
       :3007               :3008               :3009
```

### Service Responsibilities

| Service | Responsibility | DB |
|---|---|---|
| `api-gateway` | Auth, routing, rate-limiting, WebSocket proxy | Redis |
| `auth-service` | OTP, JWT, refresh tokens, MFA, sessions | PostgreSQL + Redis |
| `user-service` | Customers, admins, riders, addresses, profiles | PostgreSQL |
| `product-service` | Catalogue, inventory, pricing, categories, promotions | PostgreSQL + MongoDB |
| `order-service` | Order CRUD, lifecycle state machine, cart | PostgreSQL |
| `payment-service` | bKash, Nagad, card, COD, wallet, refunds | PostgreSQL |
| `delivery-service` | Rider assignment, route optimization, GPS, zones | PostgreSQL + Redis |
| `notification-service` | Push, SMS, email, in-app notifications | MongoDB |
| `analytics-service` | Events ingestion, reporting, BI aggregations | MongoDB + ClickHouse |
| `loyalty-service` | DreamStars earn/burn/expire, tiers | PostgreSQL |
| `search-service` | Elasticsearch indexing, autocomplete, faceted search | Elasticsearch |
| `franchise-service` | Franchise stores, commissions, compliance | PostgreSQL |
| `realtime-service` | Socket.IO hub, GPS broadcasting, live events | Redis |

---

## 5. DATABASE DESIGN

### PostgreSQL — Full Schema (Prisma)

```prisma
// packages/prisma-schema/schema.prisma
// Generate this complete Prisma schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ─────────────────── USERS ───────────────────

model User {
  id                String        @id @default(cuid())
  phone             String        @unique
  email             String?       @unique
  name              String?
  avatar            String?
  role              UserRole      @default(CUSTOMER)
  status            UserStatus    @default(ACTIVE)
  isEmailVerified   Boolean       @default(false)
  isPhoneVerified   Boolean       @default(true)
  lastLoginAt       DateTime?
  createdAt         DateTime      @default(now())
  updatedAt         DateTime      @updatedAt
  deletedAt         DateTime?

  // Relations
  addresses         Address[]
  orders            Order[]
  cart              Cart?
  loyaltyAccount    LoyaltyAccount?
  adminProfile      AdminProfile?
  riderProfile      RiderProfile?
  franchiseProfile  FranchiseProfile?
  sessions          UserSession[]
  reviews           Review[]
  notifications     Notification[]
  wishlistItems     WishlistItem[]

  @@index([phone])
  @@index([email])
  @@index([role])
  @@index([status])
}

enum UserRole {
  CUSTOMER
  STORE_ADMIN
  ZONE_ADMIN
  SUPER_ADMIN
  RIDER
  FRANCHISE_OWNER
  PICKER
}

enum UserStatus {
  ACTIVE
  SUSPENDED
  PENDING_VERIFICATION
  DELETED
}

model AdminProfile {
  id           String    @id @default(cuid())
  userId       String    @unique
  user         User      @relation(fields: [userId], references: [id])
  storeId      String?
  store        Store?    @relation(fields: [storeId], references: [id])
  zoneId       String?
  zone         Zone?     @relation(fields: [zoneId], references: [id])
  permissions  Json      @default("{}")
  employeeId   String?   @unique
  department   String?
  createdAt    DateTime  @default(now())
  updatedAt    DateTime  @updatedAt
}

model RiderProfile {
  id                 String         @id @default(cuid())
  userId             String         @unique
  user               User           @relation(fields: [userId], references: [id])
  storeId            String
  store              Store          @relation(fields: [storeId], references: [id])
  vehicleType        VehicleType    @default(MOTORCYCLE)
  vehicleNumber      String?
  licenseNumber      String?
  nidNumber          String?
  isOnline           Boolean        @default(false)
  isAvailable        Boolean        @default(true)
  currentLat         Float?
  currentLng         Float?
  currentBearing     Float?
  lastLocationAt     DateTime?
  avgRating          Float          @default(5.0)
  totalDeliveries    Int            @default(0)
  acceptanceRate     Float          @default(100.0)
  onTimeRate         Float          @default(100.0)
  status             RiderStatus    @default(OFFLINE)
  bankAccountName    String?
  bankAccountNumber  String?
  bankName           String?
  createdAt          DateTime       @default(now())
  updatedAt          DateTime       @updatedAt

  deliveries         Delivery[]
  earnings           RiderEarning[]
}

enum VehicleType {
  BICYCLE
  MOTORCYCLE
  CAR
}

enum RiderStatus {
  OFFLINE
  ONLINE_IDLE
  PICKING_UP
  ON_DELIVERY
  ON_BREAK
}

model UserSession {
  id            String    @id @default(cuid())
  userId        String
  user          User      @relation(fields: [userId], references: [id])
  refreshToken  String    @unique
  deviceId      String?
  deviceType    String?
  ipAddress     String?
  userAgent     String?
  isValid       Boolean   @default(true)
  expiresAt     DateTime
  createdAt     DateTime  @default(now())

  @@index([userId])
  @@index([refreshToken])
}

model Address {
  id           String       @id @default(cuid())
  userId       String
  user         User         @relation(fields: [userId], references: [id])
  label        String       @default("Home")
  recipientName String?
  phone        String?
  addressLine1 String
  addressLine2 String?
  area         String
  district     String
  division     String
  postalCode   String?
  lat          Float?
  lng          Float?
  isDefault    Boolean      @default(false)
  createdAt    DateTime     @default(now())
  updatedAt    DateTime     @updatedAt
  deletedAt    DateTime?

  orders       Order[]
  @@index([userId])
}

// ─────────────────── GEOGRAPHY ───────────────────

model Division {
  id        String   @id @default(cuid())
  name      String   @unique
  nameBn    String?
  districts District[]
}

model District {
  id          String   @id @default(cuid())
  name        String
  nameBn      String?
  divisionId  String
  division    Division @relation(fields: [divisionId], references: [id])
  zones       Zone[]
  stores      Store[]
}

model Zone {
  id          String    @id @default(cuid())
  name        String
  districtId  String
  district    District  @relation(fields: [districtId], references: [id])
  boundary    Json?     // GeoJSON polygon for delivery zone
  stores      Store[]
  admins      AdminProfile[]
  deliveryFees DeliveryFee[]
}

// ─────────────────── STORES ───────────────────

model Store {
  id              String          @id @default(cuid())
  name            String
  code            String          @unique
  type            StoreType       @default(FRANCHISE)
  status          StoreStatus     @default(ACTIVE)
  zoneId          String
  zone            Zone            @relation(fields: [zoneId], references: [id])
  districtId      String
  district        District        @relation(fields: [districtId], references: [id])
  addressLine     String
  lat             Float
  lng             Float
  phone           String
  email           String?
  openTime        String          @default("08:00")
  closeTime       String          @default("22:00")
  isAcceptingOrders Boolean       @default(true)
  maxConcurrentOrders Int         @default(50)
  deliveryRadiusKm    Float       @default(5.0)
  franchiseId     String?
  franchise       FranchiseProfile? @relation(fields: [franchiseId], references: [id])
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt

  admins          AdminProfile[]
  riders          RiderProfile[]
  inventory       StoreInventory[]
  orders          Order[]
  deliveries      Delivery[]
  deliverySlots   DeliverySlot[]

  @@index([zoneId])
  @@index([status])
}

enum StoreType {
  OWNED
  FRANCHISE
}

enum StoreStatus {
  ACTIVE
  INACTIVE
  TEMPORARILY_CLOSED
  UNDER_RENOVATION
}

model FranchiseProfile {
  id                  String    @id @default(cuid())
  userId              String    @unique
  user                User      @relation(fields: [userId], references: [id])
  businessName        String
  tradeLicenseNo      String?   @unique
  nidNumber           String?
  tinNumber           String?
  bankAccountName     String?
  bankAccountNumber   String?
  bankName            String?
  commissionRate      Float     @default(12.0) // percentage
  contractStartDate   DateTime?
  contractEndDate     DateTime?
  status              FranchiseStatus @default(ACTIVE)
  createdAt           DateTime  @default(now())
  updatedAt           DateTime  @updatedAt

  stores              Store[]
  payouts             FranchisePayout[]
}

enum FranchiseStatus {
  PENDING
  ACTIVE
  SUSPENDED
  TERMINATED
}

// ─────────────────── PRODUCTS ───────────────────

model Category {
  id          String      @id @default(cuid())
  name        String
  nameBn      String?
  slug        String      @unique
  description String?
  image       String?
  icon        String?
  parentId    String?
  parent      Category?   @relation("CategoryHierarchy", fields: [parentId], references: [id])
  children    Category[]  @relation("CategoryHierarchy")
  sortOrder   Int         @default(0)
  isActive    Boolean     @default(true)
  vatRate     Float       @default(0)
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt

  products    Product[]
  @@index([slug])
  @@index([parentId])
}

model Brand {
  id        String    @id @default(cuid())
  name      String    @unique
  logo      String?
  country   String?
  isActive  Boolean   @default(true)
  createdAt DateTime  @default(now())

  products  Product[]
}

model Product {
  id              String          @id @default(cuid())
  name            String
  nameBn          String?
  slug            String          @unique
  description     String?
  descriptionBn   String?
  categoryId      String
  category        Category        @relation(fields: [categoryId], references: [id])
  brandId         String?
  brand           Brand?          @relation(fields: [brandId], references: [id])
  sku             String          @unique
  barcode         String?         @unique
  unit            String          @default("piece")
  weight          Float?
  weightUnit      String?
  dimensions      Json?
  basePrice       Decimal         @db.Decimal(10, 2)
  mrp             Decimal?        @db.Decimal(10, 2)
  images          String[]
  thumbnailImage  String?
  tags            String[]
  isOrganic       Boolean         @default(false)
  isGlutenFree    Boolean         @default(false)
  isDiabeticFriendly Boolean      @default(false)
  isShuddo        Boolean         @default(false)  // Premium chemical-free label
  allergens       String[]
  nutritionFacts  Json?
  origin          String?
  shelfLifeDays   Int?
  storageTemp     String?
  status          ProductStatus   @default(ACTIVE)
  isFeatured      Boolean         @default(false)
  searchKeywords  String[]
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt
  deletedAt       DateTime?

  inventory       StoreInventory[]
  orderItems      OrderItem[]
  cartItems       CartItem[]
  reviews         Review[]
  promotionItems  PromotionItem[]
  wishlistItems   WishlistItem[]

  @@index([categoryId])
  @@index([slug])
  @@index([sku])
  @@index([status])
}

enum ProductStatus {
  ACTIVE
  INACTIVE
  DISCONTINUED
}

model StoreInventory {
  id              String    @id @default(cuid())
  storeId         String
  store           Store     @relation(fields: [storeId], references: [id])
  productId       String
  product         Product   @relation(fields: [productId], references: [id])
  quantity        Int       @default(0)
  reservedQty     Int       @default(0)    // soft-locked for pending orders
  reorderLevel    Int       @default(20)
  reorderQty      Int       @default(100)
  purchasePrice   Decimal?  @db.Decimal(10, 2)
  sellingPrice    Decimal   @db.Decimal(10, 2)
  discountedPrice Decimal?  @db.Decimal(10, 2)
  discountExpiry  DateTime?
  lastRestockedAt DateTime?
  location        String?   // shelf/aisle code
  batchNumber     String?
  expiryDate      DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  @@unique([storeId, productId])
  @@index([storeId])
  @@index([productId])
  @@index([quantity])
}

// ─────────────────── PROMOTIONS ───────────────────

model Promotion {
  id              String          @id @default(cuid())
  name            String
  description     String?
  type            PromotionType
  discountType    DiscountType
  discountValue   Decimal         @db.Decimal(10, 2)
  minOrderValue   Decimal?        @db.Decimal(10, 2)
  maxDiscount     Decimal?        @db.Decimal(10, 2)
  code            String?         @unique
  usageLimit      Int?
  usedCount       Int             @default(0)
  perUserLimit    Int?
  startDate       DateTime
  endDate         DateTime
  isActive        Boolean         @default(true)
  storeId         String?
  bannerImage     String?
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt

  items           PromotionItem[]
  orderUsages     OrderPromotion[]
}

enum PromotionType {
  FLASH_SALE
  COUPON
  BUNDLE
  FIRST_ORDER
  SEASONAL
  CATEGORY_DISCOUNT
  PRODUCT_DISCOUNT
}

enum DiscountType {
  PERCENTAGE
  FLAT_AMOUNT
  BUY_X_GET_Y
  FREE_DELIVERY
}

model PromotionItem {
  id          String    @id @default(cuid())
  promotionId String
  promotion   Promotion @relation(fields: [promotionId], references: [id])
  productId   String
  product     Product   @relation(fields: [productId], references: [id])
  minQty      Int       @default(1)
  maxQty      Int?
}

// ─────────────────── CART ───────────────────

model Cart {
  id         String      @id @default(cuid())
  userId     String      @unique
  user       User        @relation(fields: [userId], references: [id])
  storeId    String?
  note       String?
  expiresAt  DateTime?
  createdAt  DateTime    @default(now())
  updatedAt  DateTime    @updatedAt

  items      CartItem[]
}

model CartItem {
  id         String    @id @default(cuid())
  cartId     String
  cart       Cart      @relation(fields: [cartId], references: [id], onDelete: Cascade)
  productId  String
  product    Product   @relation(fields: [productId], references: [id])
  quantity   Int       @default(1)
  note       String?
  addedAt    DateTime  @default(now())

  @@unique([cartId, productId])
}

model WishlistItem {
  id         String    @id @default(cuid())
  userId     String
  user       User      @relation(fields: [userId], references: [id])
  productId  String
  product    Product   @relation(fields: [productId], references: [id])
  addedAt    DateTime  @default(now())

  @@unique([userId, productId])
}

// ─────────────────── ORDERS ───────────────────

model Order {
  id                  String          @id @default(cuid())
  orderNumber         String          @unique
  userId              String
  user                User            @relation(fields: [userId], references: [id])
  storeId             String
  store               Store           @relation(fields: [storeId], references: [id])
  addressId           String
  address             Address         @relation(fields: [addressId], references: [id])
  status              OrderStatus     @default(PENDING)
  paymentStatus       PaymentStatus   @default(UNPAID)
  paymentMethod       PaymentMethod
  deliverySlotId      String
  deliverySlot        DeliverySlot    @relation(fields: [deliverySlotId], references: [id])
  scheduledDate       DateTime?

  subtotal            Decimal         @db.Decimal(10, 2)
  deliveryFee         Decimal         @db.Decimal(10, 2) @default(0)
  discount            Decimal         @db.Decimal(10, 2) @default(0)
  vatAmount           Decimal         @db.Decimal(10, 2) @default(0)
  totalAmount         Decimal         @db.Decimal(10, 2)
  paidAmount          Decimal         @db.Decimal(10, 2) @default(0)
  loyaltyPointsUsed   Int             @default(0)
  loyaltyPointsEarned Int             @default(0)

  customerNote        String?
  internalNote        String?
  cancellationReason  String?
  rejectionReason     String?

  confirmedAt         DateTime?
  processedAt         DateTime?
  packedAt            DateTime?
  dispatchedAt        DateTime?
  deliveredAt         DateTime?
  cancelledAt         DateTime?

  createdAt           DateTime        @default(now())
  updatedAt           DateTime        @updatedAt

  items               OrderItem[]
  delivery            Delivery?
  payments            Payment[]
  promotions          OrderPromotion[]
  statusHistory       OrderStatusHistory[]
  returnRequests      ReturnRequest[]

  @@index([userId])
  @@index([storeId])
  @@index([status])
  @@index([orderNumber])
  @@index([createdAt])
}

enum OrderStatus {
  PENDING
  CONFIRMED
  PROCESSING
  PICKING
  PACKED
  DISPATCHED
  OUT_FOR_DELIVERY
  DELIVERED
  CANCELLED
  REJECTED
  RETURN_REQUESTED
  RETURN_IN_PROGRESS
  RETURNED
}

enum PaymentStatus {
  UNPAID
  PENDING
  PAID
  PARTIALLY_PAID
  REFUNDED
  PARTIALLY_REFUNDED
  FAILED
}

enum PaymentMethod {
  CASH_ON_DELIVERY
  BKASH
  NAGAD
  CREDIT_CARD
  DEBIT_CARD
  WALLET
  DREAMSTARS
  MIXED
}

model OrderItem {
  id              String    @id @default(cuid())
  orderId         String
  order           Order     @relation(fields: [orderId], references: [id])
  productId       String
  product         Product   @relation(fields: [productId], references: [id])
  quantity        Int
  unitPrice       Decimal   @db.Decimal(10, 2)
  totalPrice      Decimal   @db.Decimal(10, 2)
  discount        Decimal   @db.Decimal(10, 2) @default(0)
  vatRate         Float     @default(0)
  vatAmount       Decimal   @db.Decimal(10, 2) @default(0)
  note            String?
  status          ItemStatus @default(PENDING)
  substituteFor   String?   // original productId if substituted
  pickedAt        DateTime?
  pickedBy        String?   // userId

  @@index([orderId])
}

enum ItemStatus {
  PENDING
  PICKED
  UNAVAILABLE
  SUBSTITUTED
  CANCELLED
}

model OrderStatusHistory {
  id          String      @id @default(cuid())
  orderId     String
  order       Order       @relation(fields: [orderId], references: [id])
  fromStatus  OrderStatus?
  toStatus    OrderStatus
  changedBy   String
  reason      String?
  note        String?
  metadata    Json?
  createdAt   DateTime    @default(now())

  @@index([orderId])
}

model OrderPromotion {
  id           String    @id @default(cuid())
  orderId      String
  order        Order     @relation(fields: [orderId], references: [id])
  promotionId  String
  promotion    Promotion @relation(fields: [promotionId], references: [id])
  discountAmt  Decimal   @db.Decimal(10, 2)
  appliedAt    DateTime  @default(now())
}

model ReturnRequest {
  id            String        @id @default(cuid())
  orderId       String
  order         Order         @relation(fields: [orderId], references: [id])
  userId        String
  reason        String
  description   String?
  evidenceUrls  String[]
  status        ReturnStatus  @default(PENDING)
  refundMethod  PaymentMethod?
  refundAmount  Decimal?      @db.Decimal(10, 2)
  resolvedBy    String?
  resolvedAt    DateTime?
  createdAt     DateTime      @default(now())
  updatedAt     DateTime      @updatedAt
}

enum ReturnStatus {
  PENDING
  APPROVED
  REJECTED
  PICKUP_SCHEDULED
  PICKED_UP
  REFUND_INITIATED
  REFUNDED
}

// ─────────────────── DELIVERY ───────────────────

model DeliverySlot {
  id            String    @id @default(cuid())
  storeId       String
  store         Store     @relation(fields: [storeId], references: [id])
  label         String    // "9:00 AM - 11:00 AM"
  startTime     String    // "09:00"
  endTime       String    // "11:00"
  dayOfWeek     Int?      // 0=Sunday, 1=Monday, null=all days
  maxOrders     Int       @default(30)
  bookedCount   Int       @default(0)
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  orders        Order[]
  @@index([storeId])
}

model DeliveryFee {
  id            String    @id @default(cuid())
  zoneId        String
  zone          Zone      @relation(fields: [zoneId], references: [id])
  minOrderValue Decimal   @db.Decimal(10, 2) @default(0)
  fee           Decimal   @db.Decimal(10, 2)
  freeDeliveryThreshold Decimal? @db.Decimal(10, 2)
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())
}

model Delivery {
  id              String          @id @default(cuid())
  orderId         String          @unique
  order           Order           @relation(fields: [orderId], references: [id])
  storeId         String
  store           Store           @relation(fields: [storeId], references: [id])
  riderId         String?
  rider           RiderProfile?   @relation(fields: [riderId], references: [id])
  status          DeliveryStatus  @default(PENDING)
  pickupLat       Float
  pickupLng       Float
  dropLat         Float
  dropLng         Float
  dropAddress     String
  estimatedDist   Float?          // km
  actualDist      Float?          // km
  estimatedTime   Int?            // minutes
  actualTime      Int?            // minutes
  assignedAt      DateTime?
  pickedUpAt      DateTime?
  deliveredAt     DateTime?
  proofType       ProofType?
  proofData       String?         // OTP or photo URL
  failureReason   String?
  deliveryFee     Decimal         @db.Decimal(10, 2)
  riderEarning    Decimal?        @db.Decimal(10, 2)
  riderRating     Float?
  riderComment    String?
  route           Json?           // polyline for map display
  gpsLogs         Json?           // array of {lat, lng, ts}
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt
}

enum DeliveryStatus {
  PENDING
  SEARCHING_RIDER
  RIDER_ASSIGNED
  RIDER_AT_STORE
  PICKED_UP
  OUT_FOR_DELIVERY
  DELIVERED
  FAILED
  CANCELLED
}

enum ProofType {
  OTP
  SIGNATURE
  PHOTO
  CONTACTLESS
}

model RiderEarning {
  id          String    @id @default(cuid())
  riderId     String
  rider       RiderProfile @relation(fields: [riderId], references: [id])
  type        EarningType
  amount      Decimal   @db.Decimal(10, 2)
  description String?
  isPaid      Boolean   @default(false)
  paidAt      DateTime?
  weekNumber  Int
  year        Int
  createdAt   DateTime  @default(now())
}

enum EarningType {
  DELIVERY_BASE
  TIP
  BONUS_PERFORMANCE
  BONUS_PEAK
  FUEL_REIMBURSEMENT
  DEDUCTION
}

// ─────────────────── PAYMENTS ───────────────────

model Payment {
  id              String          @id @default(cuid())
  orderId         String
  order           Order           @relation(fields: [orderId], references: [id])
  userId          String
  method          PaymentMethod
  gateway         String?         // 'bkash', 'nagad', 'sslcommerz', 'internal'
  amount          Decimal         @db.Decimal(10, 2)
  currency        String          @default("BDT")
  status          TxnStatus       @default(PENDING)
  gatewayTxnId    String?
  gatewayRef      String?
  gatewayResponse Json?
  failureReason   String?
  isRefunded      Boolean         @default(false)
  refundedAmount  Decimal?        @db.Decimal(10, 2)
  refundedAt      DateTime?
  createdAt       DateTime        @default(now())
  updatedAt       DateTime        @updatedAt

  @@index([orderId])
  @@index([status])
}

enum TxnStatus {
  PENDING
  COMPLETED
  FAILED
  CANCELLED
  REFUNDED
}

model Wallet {
  id          String    @id @default(cuid())
  userId      String    @unique
  balance     Decimal   @db.Decimal(10, 2) @default(0)
  currency    String    @default("BDT")
  isActive    Boolean   @default(true)
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  transactions WalletTransaction[]
}

model WalletTransaction {
  id          String    @id @default(cuid())
  walletId    String
  wallet      Wallet    @relation(fields: [walletId], references: [id])
  type        WalletTxnType
  amount      Decimal   @db.Decimal(10, 2)
  balance     Decimal   @db.Decimal(10, 2)  // balance after transaction
  description String?
  referenceId String?
  createdAt   DateTime  @default(now())
}

enum WalletTxnType {
  CREDIT_REFUND
  CREDIT_TOPUP
  CREDIT_ADMIN
  DEBIT_PAYMENT
  DEBIT_WITHDRAWAL
}

// ─────────────────── LOYALTY ───────────────────

model LoyaltyAccount {
  id              String    @id @default(cuid())
  userId          String    @unique
  user            User      @relation(fields: [userId], references: [id])
  points          Int       @default(0)
  lifetimePoints  Int       @default(0)
  tier            LoyaltyTier @default(BRONZE)
  tierUpdatedAt   DateTime?
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt

  transactions    LoyaltyTransaction[]
}

model LoyaltyTransaction {
  id           String              @id @default(cuid())
  accountId    String
  account      LoyaltyAccount      @relation(fields: [accountId], references: [id])
  type         LoyaltyTxnType
  points       Int
  balance      Int
  description  String
  referenceId  String?
  expiresAt    DateTime?
  createdAt    DateTime            @default(now())
}

enum LoyaltyTxnType {
  EARN_PURCHASE
  EARN_REVIEW
  EARN_REFERRAL
  EARN_BIRTHDAY
  EARN_BONUS
  BURN_REDEMPTION
  EXPIRE
  ADMIN_CREDIT
  ADMIN_DEBIT
}

enum LoyaltyTier {
  BRONZE
  SILVER
  GOLD
  PLATINUM
}

// ─────────────────── REVIEWS ───────────────────

model Review {
  id              String    @id @default(cuid())
  userId          String
  user            User      @relation(fields: [userId], references: [id])
  productId       String?
  product         Product?  @relation(fields: [productId], references: [id])
  orderId         String?
  deliveryRating  Float?
  productRating   Float?
  comment         String?
  images          String[]
  isVerifiedPurchase Boolean @default(true)
  isApproved      Boolean   @default(false)
  helpfulCount    Int       @default(0)
  createdAt       DateTime  @default(now())
  updatedAt       DateTime  @updatedAt
}

// ─────────────────── NOTIFICATIONS ───────────────────

model Notification {
  id          String              @id @default(cuid())
  userId      String
  user        User                @relation(fields: [userId], references: [id])
  type        NotificationType
  title       String
  body        String
  imageUrl    String?
  data        Json?
  channel     NotificationChannel @default(PUSH)
  isRead      Boolean             @default(false)
  readAt      DateTime?
  createdAt   DateTime            @default(now())

  @@index([userId, isRead])
}

enum NotificationType {
  ORDER_CONFIRMED
  ORDER_PROCESSING
  ORDER_PACKED
  ORDER_DISPATCHED
  ORDER_DELIVERED
  ORDER_CANCELLED
  RIDER_ASSIGNED
  PAYMENT_SUCCESS
  PAYMENT_FAILED
  REFUND_INITIATED
  REFUND_COMPLETED
  FLASH_SALE
  PROMOTION
  LOYALTY_EARNED
  LOYALTY_REDEEMED
  ACCOUNT_SECURITY
  SYSTEM
}

enum NotificationChannel {
  PUSH
  SMS
  EMAIL
  IN_APP
  ALL
}

// ─────────────────── FRANCHISE PAYOUTS ───────────────────

model FranchisePayout {
  id              String            @id @default(cuid())
  franchiseId     String
  franchise       FranchiseProfile  @relation(fields: [franchiseId], references: [id])
  periodStart     DateTime
  periodEnd       DateTime
  grossRevenue    Decimal           @db.Decimal(12, 2)
  platformFee     Decimal           @db.Decimal(12, 2)
  netPayable      Decimal           @db.Decimal(12, 2)
  status          PayoutStatus      @default(PENDING)
  processedAt     DateTime?
  bankRef         String?
  createdAt       DateTime          @default(now())
}

enum PayoutStatus {
  PENDING
  PROCESSING
  PAID
  FAILED
  ON_HOLD
}

// ─────────────────── AUDIT LOGS ───────────────────

model AuditLog {
  id          String    @id @default(cuid())
  actorId     String
  actorRole   UserRole
  action      String
  resource    String
  resourceId  String?
  changes     Json?
  ipAddress   String?
  userAgent   String?
  metadata    Json?
  createdAt   DateTime  @default(now())

  @@index([actorId])
  @@index([resource, resourceId])
  @@index([createdAt])
}
```

---

## 6. RABBITMQ MESSAGE BUS

### Exchange & Queue Architecture

```typescript
// packages/shared-constants/src/rabbitmq.ts

export const EXCHANGES = {
  ORDER_EVENTS:       'dreamday.orders',
  PAYMENT_EVENTS:     'dreamday.payments',
  DELIVERY_EVENTS:    'dreamday.delivery',
  USER_EVENTS:        'dreamday.users',
  NOTIFICATION_EVENTS:'dreamday.notifications',
  INVENTORY_EVENTS:   'dreamday.inventory',
  ANALYTICS_EVENTS:   'dreamday.analytics',
} as const;

export const QUEUES = {
  // Order Service → Notification Service
  ORDER_CONFIRMED_NOTIFY:     'order.confirmed.notify',
  ORDER_PACKED_NOTIFY:        'order.packed.notify',
  ORDER_DISPATCHED_NOTIFY:    'order.dispatched.notify',
  ORDER_DELIVERED_NOTIFY:     'order.delivered.notify',
  ORDER_CANCELLED_NOTIFY:     'order.cancelled.notify',

  // Order Service → Delivery Service
  ORDER_READY_FOR_PICKUP:     'order.ready.pickup',

  // Order Service → Inventory Service
  ORDER_ITEMS_RESERVE:        'order.items.reserve',
  ORDER_ITEMS_RELEASE:        'order.items.release',
  ORDER_ITEMS_DEDUCT:         'order.items.deduct',

  // Order Service → Loyalty Service
  ORDER_DELIVERED_EARN_POINTS: 'order.delivered.earn.points',

  // Order Service → Analytics Service
  ORDER_ANALYTICS_EVENT:      'order.analytics.event',

  // Payment Service → Order Service
  PAYMENT_CONFIRMED:          'payment.confirmed',
  PAYMENT_FAILED:             'payment.failed',
  REFUND_PROCESSED:           'refund.processed',

  // Delivery Service → Notification Service
  RIDER_ASSIGNED_NOTIFY:      'rider.assigned.notify',
  RIDER_LOCATION_UPDATE:      'rider.location.update',

  // Delivery Service → Order Service
  DELIVERY_STATUS_UPDATE:     'delivery.status.update',

  // User Service → Notification Service
  USER_REGISTERED_NOTIFY:     'user.registered.notify',
  PASSWORD_RESET_NOTIFY:      'user.password.reset',

  // Loyalty Service → Notification Service
  POINTS_EARNED_NOTIFY:       'loyalty.points.earned',

  // Inventory Service → Notification Service
  LOW_STOCK_ALERT:            'inventory.low.stock',

  // Dead Letter Queues
  DLQ_NOTIFICATIONS:          'dlq.notifications',
  DLQ_ORDERS:                 'dlq.orders',
} as const;
```

### Message Payload Contracts

```typescript
// packages/shared-types/src/events/order.events.ts

export interface OrderConfirmedEvent {
  eventId: string;
  eventType: 'ORDER_CONFIRMED';
  timestamp: string;
  orderId: string;
  orderNumber: string;
  userId: string;
  storeId: string;
  items: Array<{
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
  }>;
  totalAmount: number;
  deliverySlot: string;
  scheduledDate: string;
  paymentMethod: string;
}

export interface RiderLocationEvent {
  eventId: string;
  eventType: 'RIDER_LOCATION_UPDATE';
  timestamp: string;
  riderId: string;
  deliveryId: string;
  orderId: string;
  lat: number;
  lng: number;
  bearing: number;
  speed: number;
  accuracy: number;
}

export interface PaymentConfirmedEvent {
  eventId: string;
  eventType: 'PAYMENT_CONFIRMED';
  timestamp: string;
  orderId: string;
  paymentId: string;
  amount: number;
  method: string;
  gatewayTxnId: string;
}

export interface InventoryReserveEvent {
  eventId: string;
  eventType: 'INVENTORY_RESERVE';
  timestamp: string;
  orderId: string;
  storeId: string;
  items: Array<{
    productId: string;
    quantity: number;
  }>;
}
```

### RabbitMQ Client (Shared Package)

```typescript
// packages/rabbitmq-client/src/RabbitMQClient.ts

import amqp, { Connection, Channel, ConsumeMessage } from 'amqplib';

// Implement a full RabbitMQ client with:
// - Connection pooling with retry logic (exponential backoff)
// - Publisher with confirm mode (guaranteed delivery)
// - Consumer with manual acknowledgment
// - Dead letter queue routing
// - Message serialization/deserialization
// - Correlation ID tracking for request-reply patterns
// - Health check endpoint
// - Graceful shutdown handling

export class RabbitMQClient {
  private connection: Connection | null = null;
  private channel: Channel | null = null;

  async connect(url: string): Promise<void> { /* implement */ }
  async publish(exchange: string, routingKey: string, message: object): Promise<void> { /* implement */ }
  async subscribe(queue: string, handler: (msg: ConsumeMessage) => Promise<void>): Promise<void> { /* implement */ }
  async createExchange(name: string, type: 'direct' | 'topic' | 'fanout'): Promise<void> { /* implement */ }
  async createQueue(name: string, options?: { durable?: boolean; dlx?: string }): Promise<void> { /* implement */ }
  async bindQueue(queue: string, exchange: string, routingKey: string): Promise<void> { /* implement */ }
  async disconnect(): Promise<void> { /* implement */ }
  isConnected(): boolean { return this.connection !== null; }
}
```

---

## 7. REAL-TIME SYSTEMS

### Socket.IO Architecture

```typescript
// apps/realtime-service/src/realtime.gateway.ts
// Implement a full Socket.IO gateway that manages:

// NAMESPACES:
// /customer  — customer apps subscribe here for order tracking
// /admin     — admin dashboard receives live order/inventory/rider feeds
// /rider     — rider app connects here for order assignments + navigation
// /franchise — franchise portal real-time revenue feed

// ROOMS (auto-join on auth):
// order:{orderId}          → all parties tracking this order
// store:{storeId}          → admins of this store
// zone:{zoneId}            → zone admins
// rider:{riderId}          → this specific rider
// user:{userId}            → this specific user
// platform:superadmin      → all super admins

// EVENTS EMITTED TO CUSTOMERS:
// 'order:status_changed'   → { orderId, newStatus, timestamp }
// 'order:rider_assigned'   → { orderId, rider: { name, phone, photo, vehicle } }
// 'rider:location'         → { orderId, lat, lng, bearing, etaMinutes }
// 'order:eta_updated'      → { orderId, etaMinutes, reason }
// 'slot:availability'      → { slotId, available, remaining }
// 'flash_sale:update'      → { promotionId, remainingStock, endsAt }
// 'cart:price_changed'     → { productId, oldPrice, newPrice }

// EVENTS EMITTED TO ADMINS:
// 'order:new'              → full order object
// 'order:status_changed'   → { orderId, newStatus, changedBy }
// 'inventory:low_stock'    → { storeId, productId, currentQty, reorderLevel }
// 'rider:status_changed'   → { riderId, newStatus, location }
// 'payment:failed'         → { orderId, amount, method, reason }
// 'customer:support_ticket'→ { ticketId, userId, message, priority }
// 'analytics:tick'         → { ordersToday, revenueToday, activeRiders, ... }

// EVENTS EMITTED TO RIDERS:
// 'order:new_assignment'   → { deliveryId, order summary, pickup/drop details }
// 'order:cancelled'        → { orderId, reason }
// 'order:reassigned'       → { orderId, newRiderId }
// 'message:from_customer'  → { orderId, message }

// EVENTS RECEIVED FROM RIDERS:
// 'rider:location_update'  → { lat, lng, bearing, speed, accuracy }
// 'rider:status_update'    → { status: 'IDLE' | 'PICKING_UP' | 'ON_DELIVERY' }
// 'delivery:proof'         → { deliveryId, type, data }
// 'delivery:failed'        → { deliveryId, reason }

// AUTHENTICATION:
// All connections must include a valid JWT in the handshake auth header
// Extract user/role from token, auto-join appropriate rooms
// Disconnect unauthorized connections immediately

// REDIS ADAPTER:
// Use @socket.io/redis-adapter for horizontal scaling
// Rider locations stored in Redis with 30-second TTL
// Use Redis Pub/Sub for cross-instance event broadcasting
```

### GPS Tracking Implementation

```typescript
// apps/delivery-service/src/tracking/gps-tracker.service.ts

// Implement GPS tracking service that:
// 1. Receives location updates from rider WebSocket events
// 2. Stores in Redis: rider:{riderId}:location → { lat, lng, bearing, speed, ts }
//    with 30-second TTL (if no update in 30s, location is stale)
// 3. Publishes to RabbitMQ: rider.location.update queue
// 4. Calculates real-time ETA using:
//    - Haversine formula for base distance
//    - Traffic multiplier based on time of day
//    - Historical delivery data for the route
// 5. Logs GPS coordinates to PostgreSQL Delivery.gpsLogs (every 60s batch write)
// 6. Broadcasts location to all order:orderId rooms via Socket.IO

// GPS Update Rate: Every 5 seconds from rider app
// ETA Recalculation: Every 30 seconds or on significant deviation (>200m off route)
// Geofencing:
//   - When rider within 500m of store: auto-update status to RIDER_AT_STORE
//   - When rider within 100m of customer: send "almost there" notification
//   - When rider at customer coordinates: prompt delivery confirmation
```

---

## 8. BACKEND — ALL MICROSERVICES

### 8.1 API Gateway (`apps/api-gateway`)

```
Build a NestJS API Gateway with the following complete implementation:

MODULES TO IMPLEMENT:
├── AppModule (root)
├── GatewayModule
│   ├── HTTP proxy to all downstream services using @nestjs/axios
│   ├── Route definitions for all service endpoints
│   └── Request/response transformation middleware
├── AuthMiddleware
│   ├── Extract JWT from Authorization: Bearer header
│   ├── Validate against Redis blacklist
│   ├── Inject decoded user into request context
│   └── Public route whitelisting (login, register, product browse)
├── RateLimitModule
│   ├── Redis-backed rate limiting with @nestjs/throttler
│   ├── Rules: 100 req/min for customers, 500 req/min for admins
│   ├── Separate limits per endpoint (login: 10/min, payment: 20/min)
│   └── Sliding window algorithm
├── WebSocketProxyModule
│   ├── Proxy WebSocket connections to realtime-service
│   └── Inject auth context into WS connections
├── HealthModule
│   ├── /health endpoint checking all downstream services
│   └── Circuit breaker pattern for failing services
├── LoggingModule
│   ├── Morgan HTTP logger → Winston → Loki
│   └── Correlation ID injection (UUID per request)
└── SwaggerModule
    └── Aggregate Swagger specs from all services

ROUTES (prefix all with /api/v1):
  /auth/*        → auth-service:3001
  /users/*       → user-service:3002
  /products/*    → product-service:3003
  /categories/*  → product-service:3003
  /orders/*      → order-service:3004
  /cart/*        → order-service:3004
  /payments/*    → payment-service:3005
  /delivery/*    → delivery-service:3006
  /notifications/*→ notification-service:3007
  /analytics/*   → analytics-service:3008
  /loyalty/*     → loyalty-service:3009
  /search/*      → search-service:3010
  /franchise/*   → franchise-service:3011
  /admin/*       → routes to relevant services with ADMIN role check
  /superadmin/*  → routes with SUPER_ADMIN role check only
```

### 8.2 Auth Service (`apps/auth-service`)

```
Implement complete authentication service:

ENDPOINTS:
POST /auth/send-otp
  Body: { phone: string }
  - Validate phone number format (BD: +880XXXXXXXXXX)
  - Generate 6-digit OTP
  - Store in Redis with 5-minute TTL: otp:{phone} → { otp, attempts: 0 }
  - Send via SMS gateway
  - Rate limit: max 3 OTPs per phone per 10 minutes
  Response: { message: 'OTP sent', expiresIn: 300 }

POST /auth/verify-otp
  Body: { phone: string, otp: string }
  - Retrieve OTP from Redis
  - Increment attempt counter (max 5 attempts before lockout)
  - On success: check if user exists → login or auto-register
  - Generate access token (15min) + refresh token (30 days)
  - Store refresh token in UserSession table
  - Store in Redis: session:{userId} → user metadata
  - Delete OTP from Redis
  Response: { accessToken, refreshToken, user, isNewUser }

POST /auth/refresh-token
  Body: { refreshToken: string }
  - Validate refresh token exists in DB and not expired
  - Generate new access token
  - Rotate refresh token (one-time use)
  Response: { accessToken, refreshToken }

POST /auth/logout
  Headers: Authorization: Bearer {accessToken}
  Body: { refreshToken: string, allDevices?: boolean }
  - Blacklist access token in Redis (TTL = remaining token lifetime)
  - Invalidate refresh token(s) in DB
  Response: { message: 'Logged out' }

POST /auth/admin/login
  Body: { email: string, password: string, mfaCode?: string }
  - Admin/staff login with email + bcrypt password
  - MFA verification (TOTP via speakeasy) for admin roles
  - IP whitelist check for SUPER_ADMIN
  Response: { accessToken, refreshToken, user }

POST /auth/password/reset-request
POST /auth/password/reset

GET /auth/me
  - Returns current user from token
```

### 8.3 User Service (`apps/user-service`)

```
Implement complete user management service:

CUSTOMER ENDPOINTS:
GET    /users/profile              → Get own profile
PUT    /users/profile              → Update profile (name, email, avatar)
POST   /users/profile/avatar       → Upload avatar to MinIO
GET    /users/addresses            → List all addresses
POST   /users/addresses            → Create address
PUT    /users/addresses/:id        → Update address
DELETE /users/addresses/:id        → Delete address
PUT    /users/addresses/:id/default → Set default address

ADMIN ENDPOINTS (SUPER_ADMIN only):
GET    /admin/users                → List users with pagination/filter/search
GET    /admin/users/:id            → Get user details
PUT    /admin/users/:id/status     → Activate/suspend/delete user
POST   /admin/users/admin          → Create admin account with role assignment
PUT    /admin/users/:id/role       → Change user role
GET    /admin/users/:id/orders     → User's order history
GET    /admin/users/:id/activity   → Login/activity log

RIDER MANAGEMENT (ADMIN+):
GET    /admin/riders               → List riders with status/zone filter
GET    /admin/riders/:id           → Rider profile + stats
POST   /admin/riders               → Onboard new rider
PUT    /admin/riders/:id           → Update rider details
PUT    /admin/riders/:id/status    → Activate/suspend rider
GET    /admin/riders/:id/earnings  → Rider earning history
POST   /admin/riders/:id/payout    → Trigger manual payout
```

### 8.4 Product Service (`apps/product-service`)

```
Implement complete product and inventory service:

PUBLIC ENDPOINTS:
GET    /products                   → List products (paginated, filtered, sorted)
  Query: category, brand, minPrice, maxPrice, tags, inStock, storeId, 
         isOrganic, isShuddo, sort (price_asc/desc, popularity, newest)
GET    /products/:slug             → Product detail with store inventory
GET    /products/:id/reviews       → Product reviews (paginated)
GET    /categories                 → Category tree
GET    /categories/:slug           → Category with subcategories + products
GET    /brands                     → List brands
GET    /home/featured              → Featured products, banners, flash sales
GET    /home/promotions            → Active promotions

ADMIN ENDPOINTS:
POST   /admin/products             → Create product (with image upload)
PUT    /admin/products/:id         → Update product
DELETE /admin/products/:id         → Soft delete product (set deletedAt)
POST   /admin/products/bulk-import → CSV bulk import
GET    /admin/products/export      → Export product CSV

POST   /admin/categories           → Create category
PUT    /admin/categories/:id       → Update category
DELETE /admin/categories/:id       → Delete category (if no products)

GET    /admin/inventory            → List inventory (with low stock filter)
PUT    /admin/inventory/:storeId/:productId → Update stock, price
POST   /admin/inventory/receive    → Receive stock (purchase order fulfillment)
POST   /admin/inventory/transfer   → Initiate inter-store transfer
GET    /admin/inventory/expiry     → Near-expiry items report

POST   /admin/promotions           → Create promotion
PUT    /admin/promotions/:id       → Update promotion
DELETE /admin/promotions/:id       → Deactivate promotion
GET    /admin/promotions/:id/stats → Promotion usage stats
POST   /admin/promotions/:id/flash-sale → Configure and activate flash sale

ELASTICSEARCH SYNC:
- On product create/update/delete → sync to Elasticsearch index
- Index fields: name, nameBn, description, tags, category, brand, price, isActive
- Enable autocomplete on name field with edge-n-gram tokenizer
```

### 8.5 Order Service (`apps/order-service`)

```
Implement complete order management service with state machine:

ORDER STATE MACHINE:
PENDING → CONFIRMED → PROCESSING → PICKING → PACKED → DISPATCHED 
  → OUT_FOR_DELIVERY → DELIVERED
  → CANCELLED (from any state before DISPATCHED)
  → REJECTED (by store admin)
  → RETURN_REQUESTED → RETURN_IN_PROGRESS → RETURNED

CUSTOMER ENDPOINTS:
GET    /orders                     → Customer's order history (paginated)
GET    /orders/:id                 → Order detail
GET    /orders/:id/tracking        → Real-time tracking data
POST   /orders                     → Place new order
DELETE /orders/:id                 → Cancel order (only if PENDING/CONFIRMED)
POST   /orders/:id/return          → Submit return request
GET    /orders/:id/invoice         → Download PDF invoice

CART ENDPOINTS:
GET    /cart                       → Get current cart
POST   /cart/items                 → Add item to cart
PUT    /cart/items/:productId      → Update item quantity
DELETE /cart/items/:productId      → Remove item from cart
DELETE /cart                       → Clear cart
POST   /cart/validate              → Validate cart before checkout (stock check)
POST   /cart/apply-coupon          → Apply promotion/coupon code

DELIVERY SLOT ENDPOINTS:
GET    /slots/:storeId             → Available slots for next 3 days
  Response: { date, slots: [{ id, label, startTime, endTime, available, remaining }] }

ADMIN ENDPOINTS:
GET    /admin/orders               → All orders with filters (status, store, date, rider)
GET    /admin/orders/:id           → Order detail
PUT    /admin/orders/:id/status    → Update order status with history entry
PUT    /admin/orders/:id/assign-rider → Manually assign rider
POST   /admin/orders/:id/substitute-item → Substitute out-of-stock item
PUT    /admin/orders/:id/note      → Add internal note
GET    /admin/orders/picking-list  → Today's picking list by store
GET    /admin/orders/analytics     → Orders analytics dashboard data

ORDER PLACEMENT FLOW (POST /orders):
1. Validate cart items availability in storeInventory
2. Calculate pricing: subtotal, delivery fee, VAT, discount
3. Verify coupon/promotion if applied
4. Verify loyalty points if used
5. Verify delivery slot availability (decrement bookedCount)
6. Create Order + OrderItems in DB
7. Publish INVENTORY_RESERVE event to RabbitMQ
8. Initiate payment flow (if not COD)
9. On payment success: publish ORDER_CONFIRMED event
10. Notify store via Socket.IO room store:{storeId}
11. Send confirmation push/SMS to customer
```

### 8.6 Payment Service (`apps/payment-service`)

```
Implement complete multi-gateway payment service:

bKash INTEGRATION (SANDBOX + PRODUCTION):
POST /payments/bkash/create        → Create bKash payment session
POST /payments/bkash/execute       → Execute payment after user confirmation
POST /payments/bkash/webhook       → bKash IPN webhook endpoint
POST /payments/bkash/refund        → Initiate refund via bKash API

Use bKash Tokenized Checkout API v1.2:
- Token-based payment flow (no redirect required in app)
- Store bKash token in encrypted form in DB
- Implement proper idempotency (duplicate webhook protection)

Nagad INTEGRATION:
POST /payments/nagad/create
POST /payments/nagad/verify
POST /payments/nagad/webhook
POST /payments/nagad/refund

SSL Commerz INTEGRATION (cards):
POST /payments/sslcommerz/init     → Initialize card payment
POST /payments/sslcommerz/success  → IPN success handler
POST /payments/sslcommerz/fail     → IPN fail handler
POST /payments/sslcommerz/cancel   → IPN cancel handler
POST /payments/sslcommerz/validate → Server-side transaction validation

WALLET ENDPOINTS:
GET  /payments/wallet              → Get wallet balance
POST /payments/wallet/topup        → Top up wallet
POST /payments/wallet/pay          → Pay from wallet

ADMIN ENDPOINTS:
GET    /admin/payments             → Transaction list with filters
GET    /admin/payments/:id         → Transaction detail
POST   /admin/payments/:id/refund  → Manual refund
GET    /admin/payments/revenue     → Revenue summary
GET    /admin/payments/reconcile   → Gateway reconciliation report

ALL PAYMENT METHODS:
- Idempotency key per transaction (UUID in header)
- Webhook signature verification (HMAC-SHA256)
- Retry mechanism for failed webhooks (3 retries with exponential backoff)
- Automatic refund triggers on order cancellation
- PCI-DSS compliance: no raw card data stored
```

### 8.7 Delivery Service (`apps/delivery-service`)

```
Implement complete delivery and rider management service:

RIDER APP ENDPOINTS:
GET    /delivery/rider/profile           → Get rider profile
PUT    /delivery/rider/availability      → Toggle online/offline
POST   /delivery/rider/location          → Update GPS location
GET    /delivery/rider/assignments       → Current and pending assignments
POST   /delivery/rider/assignments/:id/accept  → Accept delivery
POST   /delivery/rider/assignments/:id/reject  → Reject delivery
POST   /delivery/rider/assignments/:id/pickup  → Mark picked up from store
POST   /delivery/rider/assignments/:id/deliver → Mark as delivered (with proof)
POST   /delivery/rider/assignments/:id/fail    → Report delivery failure
GET    /delivery/rider/earnings          → Earnings dashboard
GET    /delivery/rider/history           → Delivery history

ADMIN ENDPOINTS:
GET    /admin/delivery/riders            → Rider list with real-time status
GET    /admin/delivery/riders/:id/location → Last known location
GET    /admin/delivery/live-map          → All active riders + active deliveries
POST   /admin/delivery/assign            → Manually assign order to rider
POST   /admin/delivery/reassign          → Reassign delivery to different rider
GET    /admin/delivery/zones             → Zone management
POST   /admin/delivery/zones             → Create zone with polygon
PUT    /admin/delivery/zones/:id         → Update zone boundary

RIDER ASSIGNMENT ALGORITHM:
1. When order is PACKED, trigger rider search
2. Query Redis for available riders within deliveryRadiusKm of store
3. Score riders by: distance + acceptance rate weight + current queue size
4. Send assignment push to top-scored rider
5. Wait 45 seconds for acceptance
6. If rejected/timeout: try next rider in list
7. After 3 failures: alert admin + allow manual assignment
8. On acceptance: create Delivery record, broadcast to customer
```

### 8.8 Notification Service (`apps/notification-service`)

```
Implement complete multi-channel notification service:

CHANNELS TO IMPLEMENT:
1. PUSH (Firebase FCM)
   - Single device notification
   - Topic-based broadcast (e.g., 'flash_sale_all_customers')
   - Rich notifications with action buttons
   - Badge count management

2. SMS (BD SMS Gateway + Twilio fallback)
   - OTP delivery (< 30s target)
   - Order status updates
   - Bangla + English support
   - Delivery reports

3. EMAIL (SendGrid / SMTP)
   - HTML email templates (React Email)
   - Order confirmation (with PDF attachment)
   - Refund notification
   - Admin weekly reports
   - Account security alerts

4. IN-APP
   - Persist to Notification table in PostgreSQL
   - Real-time delivery via Socket.IO
   - Mark as read API

TEMPLATES TO IMPLEMENT (for all channels):
- order_confirmed
- order_processing
- order_packed
- order_dispatched (with tracking link)
- order_delivered (with rating prompt)
- order_cancelled
- rider_assigned (with rider details)
- payment_success
- payment_failed
- refund_initiated
- refund_completed
- flash_sale_started
- low_stock_alert (admin)
- welcome_new_user
- loyalty_points_earned
- birthday_offer

RABBITMQ CONSUMERS:
- Consume all notification queue messages
- Match event type to template
- Determine channels based on user preferences
- Apply retry with dead letter queue
- Log delivery status

ADMIN BROADCAST API:
POST /admin/notifications/broadcast
  Body: { segment: 'all' | 'zone' | 'custom', zoneId?, userIds?, title, body, data }
  - Support user segmentation
  - Schedule for future delivery
  - A/B test message variants
```

### 8.9 Analytics Service (`apps/analytics-service`)

```
Implement BI and analytics service:

EVENT INGESTION:
- Consume analytics events from RabbitMQ
- Store raw events in MongoDB (analytics_events collection)
- Real-time aggregation into ClickHouse for fast queries

DASHBOARD APIs:
GET /analytics/overview              → Platform KPIs (orders, revenue, users, riders)
GET /analytics/orders                → Order analytics (trend, by status, by store)
GET /analytics/revenue               → Revenue analytics (by store, category, payment method)
GET /analytics/customers             → Customer analytics (new vs returning, LTV, cohorts)
GET /analytics/inventory             → Inventory analytics (turnover, wastage, low stock)
GET /analytics/delivery              → Delivery analytics (on-time rate, avg time, by rider)
GET /analytics/riders                → Rider performance rankings
GET /analytics/products              → Product analytics (top sellers, low performers)
GET /analytics/promotions            → Campaign ROI and redemption analytics
GET /analytics/franchise/:id         → Franchise-specific analytics

REAL-TIME METRICS (Redis-cached, 30s refresh):
GET /analytics/realtime              → { ordersPerMinute, activeRiders, openOrders, ... }

REPORT GENERATION:
POST /analytics/reports/export       → Generate PDF/Excel report
  Supported: daily_summary, weekly_ops, monthly_p&l, inventory_status

FILTERS SUPPORTED:
- storeId, zoneId, dateRange, granularity (hourly/daily/weekly/monthly)
```

### 8.10 Search Service (`apps/search-service`)

```
Implement Elasticsearch-powered search:

ENDPOINTS:
GET /search/products               → Full-text product search
  Query: q (search term), category, brand, minPrice, maxPrice, 
         tags, inStock, page, limit
  Returns: { hits, total, facets, suggestions, tookMs }

GET /search/suggestions            → Autocomplete suggestions (< 100ms target)
  Query: q (partial term), limit (default 5)
  Returns: { suggestions: [{ text, type, id }] }

GET /search/popular                → Popular search terms (Redis-cached)
GET /search/trending               → Trending products this week

ELASTICSEARCH SETUP:
Index: dreamday_products
Analyzer: custom (lowercase + BD stop words + edge-n-gram for autocomplete)
Fields: name (text, searchable), nameBn (text), description (text), 
        category (keyword), brand (keyword), tags (keyword[]),
        price (float), isActive (boolean), isInStock (boolean)

Indexing:
- Full re-index on service startup (if index doesn't exist)
- Incremental sync via RabbitMQ product events
- Index aliases for zero-downtime re-indexing

Aggregations:
- Category facets (count per category)
- Brand facets
- Price range histogram
- In-stock count
```

---

## 9. FRONTEND — CUSTOMER WEB APP

**Path:** `apps/customer-web/`  
**Framework:** Next.js 14 App Router + TypeScript + Tailwind CSS

### Pages & Routes

```
app/
├── (auth)/
│   ├── login/                   → Phone number + OTP login page
│   └── register/                → Auto-shown for new phone numbers
│
├── (main)/                      → Layout with header + bottom nav
│   ├── page.tsx                 → HOME PAGE
│   │   ├── HeroBanner           → Rotating promotional banners (auto-play)
│   │   ├── FlashSaleSection     → Countdown timer + products carousel
│   │   ├── CategoryGrid         → All categories with icons
│   │   ├── FeaturedProducts     → AI-recommended / featured items
│   │   ├── DealsSection         → Active promotions
│   │   └── RecentOrders         → Last 3 orders with reorder button
│   │
│   ├── products/
│   │   ├── page.tsx             → PRODUCT LISTING
│   │   │   ├── FilterSidebar    → Category, brand, price, dietary filters
│   │   │   ├── SortDropdown     → Sort by price, popularity, newest
│   │   │   └── ProductGrid      → Responsive grid with add-to-cart
│   │   └── [slug]/
│   │       └── page.tsx         → PRODUCT DETAIL
│   │           ├── ImageGallery → Multiple product images (zoom on hover)
│   │           ├── ProductInfo  → Price, stock, brand, origin, certifications
│   │           ├── NutritionTab → Nutritional facts table
│   │           ├── AddToCart    → Quantity selector + Add to Cart
│   │           ├── Reviews      → Customer reviews with rating breakdown
│   │           └── RelatedProducts → Carousel of similar items
│   │
│   ├── categories/
│   │   └── [slug]/page.tsx      → CATEGORY PAGE with sub-categories
│   │
│   ├── search/page.tsx          → SEARCH RESULTS PAGE
│   │   ├── SearchBar            → Real-time autocomplete
│   │   ├── FilterPanel          → Faceted filters
│   │   └── ResultGrid
│   │
│   ├── cart/page.tsx            → CART PAGE
│   │   ├── CartItemsList        → Edit quantities, remove items, item notes
│   │   ├── OrderSummary         → Subtotal, delivery fee, VAT, discount
│   │   ├── CouponInput          → Coupon/voucher code input
│   │   └── LoyaltyPointsToggle  → Use DreamStars partial payment
│   │
│   ├── checkout/
│   │   ├── address/page.tsx     → SELECT DELIVERY ADDRESS
│   │   ├── slot/page.tsx        → SELECT DELIVERY SLOT (date + time window)
│   │   ├── payment/page.tsx     → SELECT PAYMENT METHOD
│   │   └── confirm/page.tsx     → ORDER CONFIRMATION PAGE (order summary)
│   │
│   ├── orders/
│   │   ├── page.tsx             → ORDER HISTORY LIST
│   │   └── [id]/
│   │       ├── page.tsx         → ORDER DETAIL PAGE
│   │       ├── tracking/page.tsx → LIVE TRACKING PAGE
│   │       │   ├── RiderMap     → Google Map with animated rider marker
│   │       │   ├── ETADisplay   → "Arriving in 12 minutes"
│   │       │   ├── StatusTimeline → Step-by-step status progress
│   │       │   └── RiderInfo    → Rider photo, name, rating, call button
│   │       └── return/page.tsx  → RETURN REQUEST FORM
│   │
│   ├── account/
│   │   ├── page.tsx             → ACCOUNT DASHBOARD
│   │   ├── profile/page.tsx     → Edit profile + avatar upload
│   │   ├── addresses/page.tsx   → Manage saved addresses
│   │   ├── wishlist/page.tsx    → Wishlist management
│   │   ├── loyalty/page.tsx     → DreamStars balance + history + tier
│   │   ├── wallet/page.tsx      → Wallet balance + transactions
│   │   └── notifications/page.tsx → Notification preferences
│   │
│   └── promotions/page.tsx      → ALL PROMOTIONS & DEALS

COMPONENTS TO BUILD:
├── Header
│   ├── Logo + search bar (full-width autocomplete)
│   ├── Location selector (detect / select area)
│   ├── Cart icon with item count badge
│   └── Account dropdown / login button
├── ProductCard
│   ├── Image, name, price (with crossed-out MRP if discounted)
│   ├── Discount badge ("20% OFF")
│   ├── Organic/Shuddo certification badges
│   ├── Stock status ("Only 3 left!")
│   ├── Add to Cart button (instant, no page reload)
│   └── Wishlist toggle heart icon
├── CartDrawer → Slide-in cart from right (all pages)
├── OrderStatusBadge → Color-coded status chip
├── DeliverySlotPicker → Date tabs + time slot grid
├── PaymentSelector → Payment method cards with icons
├── TrackingMap → Full-screen map with rider + route
├── ReviewForm → Star rating + comment + image upload
├── AddressForm → Address creation with map pin
├── OTPInput → 6-digit OTP input with auto-advance
├── FlashSaleTimer → Countdown with hours:minutes:seconds
└── Skeleton Loaders → For every data-loading state
```

### State Management

```typescript
// apps/customer-web/src/store/

// useAuthStore.ts (Zustand)
interface AuthStore {
  user: User | null;
  accessToken: string | null;
  isAuthenticated: boolean;
  login: (phone: string, otp: string) => Promise<void>;
  logout: () => void;
  refreshToken: () => Promise<void>;
}

// useCartStore.ts (Zustand + localStorage persistence)
interface CartStore {
  items: CartItem[];
  storeId: string | null;
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalAmount: () => number;
  getItemCount: () => number;
  syncWithServer: () => Promise<void>;
}

// useOrderTrackingStore.ts (Zustand + Socket.IO)
interface OrderTrackingStore {
  order: Order | null;
  riderLocation: { lat: number; lng: number; bearing: number } | null;
  etaMinutes: number | null;
  connectionStatus: 'connected' | 'disconnected' | 'reconnecting';
  subscribeToOrder: (orderId: string) => void;
  unsubscribeFromOrder: () => void;
}
```

---

## 10. FRONTEND — ADMIN DASHBOARD

**Path:** `apps/admin-dashboard/`  
**Framework:** Next.js 14 + Ant Design 5.x

### Pages

```
app/
├── login/                       → Email + password + MFA login
├── (dashboard)/                 → Protected layout with sidebar nav
│   ├── page.tsx                 → DASHBOARD OVERVIEW
│   │   ├── KPI Cards            → Today's orders, revenue, active riders, issues
│   │   ├── LiveOrderFeed        → Real-time order queue (Socket.IO)
│   │   ├── RevenueChart         → Hourly revenue (today vs yesterday)
│   │   ├── StockAlerts          → Low stock items list
│   │   └── RiderStatusMap       → Mini live map of assigned riders
│   │
│   ├── orders/
│   │   ├── page.tsx             → ALL ORDERS (filterable, searchable table)
│   │   │   Filters: status, date range, store, payment method
│   │   │   Actions: view, update status, assign rider, print picking list
│   │   └── [id]/page.tsx        → ORDER DETAIL + MANAGEMENT
│   │       ├── OrderTimeline    → Status history
│   │       ├── ItemsList        → With picked/unavailable toggles
│   │       ├── SubstituteModal  → Find alternative product
│   │       ├── RiderAssignment  → Manual rider assignment map
│   │       └── CustomerInfo     → Customer details + contact
│   │
│   ├── inventory/
│   │   ├── page.tsx             → INVENTORY TABLE (all products for this store)
│   │   ├── receive/page.tsx     → RECEIVE STOCK (scan or manual)
│   │   ├── expiry/page.tsx      → NEAR-EXPIRY REPORT
│   │   └── transfer/page.tsx    → INTER-STORE TRANSFER
│   │
│   ├── products/
│   │   ├── page.tsx             → PRODUCT LIST (with edit/toggle)
│   │   └── [id]/edit/page.tsx   → EDIT PRODUCT FORM
│   │
│   ├── riders/
│   │   ├── page.tsx             → RIDER LIST with status + performance metrics
│   │   ├── live-map/page.tsx    → LIVE RIDER MAP (full screen Leaflet)
│   │   ├── schedule/page.tsx    → SHIFT SCHEDULE CALENDAR
│   │   └── [id]/page.tsx        → RIDER PROFILE + PERFORMANCE + EARNINGS
│   │
│   ├── promotions/
│   │   ├── page.tsx             → PROMOTIONS LIST
│   │   ├── create/page.tsx      → CREATE PROMOTION FORM
│   │   └── [id]/page.tsx        → PROMOTION DETAIL + STATS
│   │
│   ├── slots/page.tsx           → DELIVERY SLOT MANAGEMENT
│   │
│   ├── customers/
│   │   ├── page.tsx             → CUSTOMER LIST (search, filter)
│   │   └── [id]/page.tsx        → CUSTOMER DETAIL + ORDERS + LOYALTY
│   │
│   ├── analytics/
│   │   ├── page.tsx             → ANALYTICS OVERVIEW
│   │   ├── orders/page.tsx      → ORDER ANALYTICS DEEP DIVE
│   │   ├── inventory/page.tsx   → INVENTORY ANALYTICS
│   │   └── delivery/page.tsx    → DELIVERY PERFORMANCE
│   │
│   ├── notifications/
│   │   └── broadcast/page.tsx   → SEND BROADCAST NOTIFICATION FORM
│   │
│   └── settings/page.tsx        → STORE SETTINGS (hours, delivery zone, etc.)
```

---

## 11. FRONTEND — SUPER ADMIN PANEL

**Path:** `apps/superadmin-panel/`  
**Framework:** Next.js 14 + Ant Design 5.x

### Pages

```
app/
├── (dashboard)/
│   ├── page.tsx                 → PLATFORM OVERVIEW
│   │   ├── PlatformKPIs         → GMV, total orders, active users, riders on duty
│   │   ├── LiveRevenueChart     → Real-time revenue ticker (Socket.IO)
│   │   ├── StorePerformanceMap  → BD map with store markers colored by performance
│   │   ├── SystemHealthPanel    → All microservice status indicators
│   │   └── AlertFeed            → Critical platform alerts
│   │
│   ├── stores/
│   │   ├── page.tsx             → ALL STORES (owned + franchise)
│   │   └── [id]/page.tsx        → STORE DETAIL + full analytics
│   │
│   ├── franchise/
│   │   ├── page.tsx             → FRANCHISE MANAGEMENT
│   │   ├── onboard/page.tsx     → FRANCHISE ONBOARDING WIZARD
│   │   └── [id]/
│   │       ├── page.tsx         → FRANCHISE PROFILE + FINANCIAL
│   │       └── payouts/page.tsx → PAYOUT HISTORY + GENERATE PAYOUT
│   │
│   ├── users/
│   │   ├── page.tsx             → ALL USERS
│   │   ├── admins/page.tsx      → ADMIN ACCOUNTS MANAGEMENT
│   │   └── [id]/page.tsx        → USER DETAIL
│   │
│   ├── analytics/
│   │   ├── platform/page.tsx    → FULL PLATFORM BI DASHBOARD
│   │   ├── financial/page.tsx   → P&L, GMV, fee analysis
│   │   ├── customers/page.tsx   → Cohort analysis, retention, LTV
│   │   └── supply-chain/page.tsx→ Inventory turnover, wastage, procurement
│   │
│   ├── config/
│   │   ├── business-rules/page.tsx → Configure all platform rules
│   │   ├── delivery-fees/page.tsx  → Zone-based fee configuration
│   │   ├── loyalty/page.tsx        → Loyalty program configuration
│   │   ├── payment-limits/page.tsx → COD limits, wallet limits
│   │   └── feature-flags/page.tsx  → A/B tests & feature toggles
│   │
│   ├── audit-logs/page.tsx      → IMMUTABLE AUDIT LOG VIEWER
│   │
│   ├── notifications/
│   │   └── broadcast/page.tsx   → PLATFORM-WIDE BROADCASTS
│   │
│   ├── fraud/page.tsx           → FRAUD DETECTION DASHBOARD
│   │
│   ├── integrations/page.tsx    → API KEY MANAGEMENT (gateways, maps, FCM)
│   │
│   └── emergency/page.tsx       → EMERGENCY CONTROLS (freeze zone, bulk cancel)
```

---

## 12. FRONTEND — RIDER MOBILE APP

**Path:** `apps/rider-app/`  
**Framework:** React Native + Expo SDK 51

### Screens

```
src/screens/
├── Auth/
│   ├── LoginScreen.tsx          → Phone + OTP login
│   └── ProfileSetupScreen.tsx   → First-time profile completion
│
├── Main/
│   ├── HomeScreen.tsx           → RIDER DASHBOARD
│   │   ├── OnlineToggle         → Go online/offline switch (prominent)
│   │   ├── EarningsSummary      → Today's deliveries + earnings
│   │   ├── PerformanceScore     → Rating, on-time %, acceptance rate
│   │   └── CurrentDelivery      → If active, shows order in progress
│   │
│   ├── OrderAssignmentScreen.tsx → NEW ORDER NOTIFICATION MODAL
│   │   ├── OrderSummary         → Items count, pickup address, drop area
│   │   ├── EstimatedEarning     → Base + tip estimate
│   │   ├── DistanceToPickup     → km + estimated travel time
│   │   ├── AcceptButton         → Green (45s timer countdown)
│   │   └── RejectButton         → Red (with reason selection)
│   │
│   ├── ActiveDeliveryScreen.tsx  → CURRENT DELIVERY WORKFLOW
│   │   ├── NavigationMap        → Full-screen turn-by-turn navigation
│   │   ├── StepIndicator        → Go to store → Pick up → Deliver
│   │   ├── OrderItems           → What to pick (with barcode scan option)
│   │   ├── CustomerInfo         → Name, call button, masked chat
│   │   ├── MarkPickedUp         → Confirm picked up from store
│   │   ├── DeliveryConfirmation → OTP input / Photo capture / Signature
│   │   └── ReportIssue          → Issue reporting form
│   │
│   ├── ChatScreen.tsx           → MASKED CHAT WITH CUSTOMER
│   │
│   ├── EarningsScreen.tsx       → EARNINGS DASHBOARD
│   │   ├── WeeklyEarnings       → Bar chart
│   │   ├── TransactionHistory   → List of payments received
│   │   ├── BonusProgress        → Current bonus challenge progress
│   │   └── PaymentInfo          → Bank account + next payout date
│   │
│   ├── HistoryScreen.tsx        → DELIVERY HISTORY (with ratings)
│   │
│   └── ProfileScreen.tsx        → RIDER PROFILE
│       ├── ProfileEdit          → Name, photo, vehicle details
│       ├── PerformanceStats     → Ratings breakdown
│       ├── Documents            → NID, license uploads
│       └── Settings             → Notifications, language

BACKGROUND TASKS (expo-task-manager):
- GPS_LOCATION_TASK: Runs every 5s while rider is online
  → Sends location to realtime-service via Socket.IO
  → Works even when app is backgrounded/locked

PUSH NOTIFICATION HANDLING:
- New order assignment → Wake screen, play loud alert, show modal
- Order cancelled → Vibrate + update UI
- Support message → Standard notification
```

---

## 13. FRONTEND — FRANCHISE PORTAL

**Path:** `apps/franchise-portal/`  
**Framework:** Next.js 14 + shadcn/ui

### Pages

```
app/
├── login/
├── (dashboard)/
│   ├── page.tsx                 → MY STORES OVERVIEW
│   ├── stores/[id]/
│   │   ├── page.tsx             → STORE PERFORMANCE DASHBOARD
│   │   ├── inventory/page.tsx   → MY STORE INVENTORY
│   │   └── orders/page.tsx      → MY STORE ORDERS
│   ├── financials/page.tsx      → REVENUE, COMMISSION, PAYOUTS
│   ├── supply/page.tsx          → ORDER STOCK FROM CENTRAL WAREHOUSE
│   ├── compliance/page.tsx      → AUDITS, CHECKLISTS, GUIDELINES
│   └── settings/page.tsx        → FRANCHISE PROFILE + DOCUMENTS
```

---

## 14. AUTHENTICATION & SECURITY

```
Implement complete security hardening:

JWT CONFIGURATION:
- Access token: RS256 asymmetric signing, 15-minute expiry
- Refresh token: HS256, 30-day expiry, stored in HTTP-only cookie + DB
- Token payload: { sub, role, storeId, zoneId, iat, exp, jti }
- JTI (JWT ID) blacklist in Redis for logout/invalidation

PASSWORD SECURITY (for admin accounts):
- bcrypt with cost factor 12
- Password complexity: min 8 chars, uppercase, number, special char
- Breached password check (Have I Been Pwned API)
- Temporary lockout after 5 failed attempts (30-min window)

MFA (SUPER_ADMIN + ZONE_ADMIN):
- TOTP via speakeasy library (Google Authenticator compatible)
- Backup codes (8 single-use codes, bcrypt-hashed)
- MFA enforcement on first login

SESSION MANAGEMENT:
- Device fingerprinting (user agent + IP hash)
- Concurrent session limit: 5 per user (configurable)
- Admin sessions: IP change triggers re-auth warning
- Super Admin: IP whitelist mandatory

API SECURITY:
- Helmet.js headers on all services
- CORS: whitelist specific origins per environment
- Input validation: class-validator on all DTOs
- SQL injection prevention: Prisma parameterized queries
- XSS protection: sanitize HTML in user-generated content
- Rate limiting: per-IP + per-user sliding window
- Request size limits: 10MB for uploads, 100KB for API requests

AUDIT LOGGING:
- Log all admin actions to AuditLog table
- Include: actorId, actorRole, action, resource, resourceId, changes, ip, timestamp
- Immutable (no UPDATE/DELETE on audit_logs table)
- Exported to cold storage monthly
```

---

## 15. PAYMENT INTEGRATION

### bKash Integration (Full Implementation)

```typescript
// apps/payment-service/src/providers/bkash.provider.ts

// Implement bKash Tokenized Checkout API v1.2
// Endpoints:
//   Base URL (sandbox): https://tokenized.sandbox.bka.sh/v1.2.0-beta
//   Base URL (prod):    https://tokenized.pay.bka.sh/v1.2.0-beta

// Step 1: Grant Token
POST /tokenized/checkout/token/grant
Body: { app_key, app_secret }
Response: { id_token, token_type, expires_in, refresh_token }

// Step 2: Create Payment
POST /tokenized/checkout/create
Headers: { Authorization: id_token, X-APP-Key: app_key }
Body: { mode: '0011', payerReference, callbackURL, amount, currency, intent, merchantInvoiceNumber }
Response: { statusCode, statusMessage, createTime, paymentID, bkashURL, callbackURL, successCallbackURL, failureCallbackURL, cancelledCallbackURL }

// Step 3: Execute Payment (after user completes in bKash)
POST /tokenized/checkout/execute
Body: { paymentID }
Response: { statusCode, trxID, paymentID, payerReference, customerMsisdn, amount, currency, intent, merchantInvoiceNumber, ... }

// Step 4: Refund
POST /tokenized/checkout/refund
Body: { paymentID, amount, trxID, sku, reason }

// Implement:
// - Token caching (refresh before expiry)
// - Idempotency keys
// - Webhook signature verification
// - Full error code handling
// - Test with bKash sandbox credentials
```

### SSL Commerz Integration

```typescript
// apps/payment-service/src/providers/sslcommerz.provider.ts

// Implement SSL Commerz standard integration
// Init URL: https://sandbox.sslcommerz.com/gwprocess/v4/api.php

// Parameters: store_id, store_passwd, total_amount, currency, tran_id,
//             success_url, fail_url, cancel_url, ipn_url,
//             cus_name, cus_email, cus_phone, cus_add1, cus_city,
//             shipping_method, product_name, product_category

// Validation endpoint: /validator/api/validationserverAPI.php
// Implement server-side transaction validation after IPN callback
// Verify: val_id, amount, store_id, tran_id match
```

---

## 16. NOTIFICATION SYSTEM

### Firebase FCM Implementation

```typescript
// apps/notification-service/src/providers/fcm.provider.ts

import * as admin from 'firebase-admin';

// Initialize Firebase Admin SDK with service account JSON
// Implement:

async sendToDevice(token: string, payload: FCMPayload): Promise<void>
async sendToMultipleDevices(tokens: string[], payload: FCMPayload): Promise<void>
async sendToTopic(topic: string, payload: FCMPayload): Promise<void>
async subscribeToTopic(tokens: string[], topic: string): Promise<void>
async sendDataMessage(token: string, data: Record<string, string>): Promise<void>

interface FCMPayload {
  title: string;
  body: string;
  imageUrl?: string;
  data?: Record<string, string>;
  android?: {
    priority: 'normal' | 'high';
    channelId: string;
    sound?: string;
  };
  apns?: {
    badge?: number;
    sound?: string;
  };
}

// Device token management:
// - Store FCM tokens in User profile (array for multiple devices)
// - Auto-remove invalid/expired tokens from DB
// - Handle batch size limits (500 tokens per multicast)
```

### Email Templates (React Email)

```typescript
// apps/notification-service/src/templates/

// Build HTML email templates using @react-email/components for:

// OrderConfirmationEmail.tsx
//   Props: { orderNumber, customerName, items, total, deliverySlot, address }
//   Design: DreamDay branded header, itemized list with images, total breakdown, tracking CTA

// OrderDeliveredEmail.tsx
//   Props: { orderNumber, deliveredAt, riderName, ratingLink }
//   Design: Delivery success, rate your experience stars

// RefundConfirmationEmail.tsx
//   Props: { orderNumber, amount, refundMethod, expectedDate }
```

---

## 17. LOYALTY & POINTS SYSTEM

```typescript
// apps/loyalty-service/src/loyalty.service.ts

// EARNING RULES (configurable via Super Admin):
const EARN_RULES = {
  PURCHASE:    { pointsPerTaka: 0.05 },        // 5 points per ৳100
  FIRST_ORDER: { flatPoints: 50 },
  REVIEW:      { flatPoints: 10, dailyMax: 3 },
  REFERRAL:    { flatPoints: 100 },            // on referee's first order
  BIRTHDAY:    { multiplier: 2.0 },            // double points entire birthday month
};

// TIER THRESHOLDS:
const TIERS = {
  BRONZE:   { min: 0,      maxRedemption: 0.20 },  // up to 20% of order
  SILVER:   { min: 500,    maxRedemption: 0.25 },
  GOLD:     { min: 2000,   maxRedemption: 0.30 },
  PLATINUM: { min: 5000,   maxRedemption: 0.40 },
};

// REDEMPTION:
// 1 DreamStar = ৳0.01
// Max redemption per order: based on tier percentage of order value
// Points expiry: unused points expire after 12 months

// ENDPOINTS:
GET    /loyalty/balance                → Current points + tier + expiry info
GET    /loyalty/history                → Transaction history
POST   /loyalty/earn                   → [Internal] Trigger point earning event
POST   /loyalty/redeem                 → Redeem points at checkout
GET    /loyalty/tiers                  → Tier benefits information

// ADMIN:
POST   /admin/loyalty/config           → Update earning rules
POST   /admin/loyalty/award            → Manually award points to user
POST   /admin/loyalty/deduct           → Manually deduct points
GET    /admin/loyalty/report           → Points issued, redeemed, outstanding liability
```

---

## 18. DEVOPS & DEPLOYMENT

### Docker Compose (Full Development Environment)

```yaml
# infrastructure/docker/docker-compose.yml
# Generate a complete docker-compose.yml that starts:

version: '3.9'

services:
  # Infrastructure
  postgres:         # PostgreSQL 16 with health check
  mongodb:          # MongoDB 7 with replication for change streams
  redis:            # Redis 7 with persistence enabled
  rabbitmq:         # RabbitMQ 3.13 with management plugin (port 15672)
  elasticsearch:    # Elasticsearch 8 with security disabled for dev
  minio:            # MinIO latest with two buckets: products, avatars

  # All 13 microservices with:
  api-gateway:      # port 3000, depends_on all services
  auth-service:     # port 3001
  user-service:     # port 3002
  product-service:  # port 3003
  order-service:    # port 3004
  payment-service:  # port 3005
  delivery-service: # port 3006
  notification-service: # port 3007
  analytics-service: # port 3008
  loyalty-service:  # port 3009
  search-service:   # port 3010
  franchise-service: # port 3011
  realtime-service: # port 3012

  # Monitoring
  prometheus:       # port 9090
  grafana:          # port 3100 (default admin/admin)
  jaeger:           # port 16686 (tracing UI)

networks:
  dreamday-network:
    driver: bridge

volumes:
  postgres-data:
  mongodb-data:
  redis-data:
  rabbitmq-data:
  elasticsearch-data:
  minio-data:
```

### Kubernetes Deployment

```yaml
# infrastructure/kubernetes/
# Generate the following Kubernetes manifests:

# namespace.yaml
# Create: dreamday-prod, dreamday-staging namespaces

# For EACH microservice, create:
# deployments/{service}-deployment.yaml
#   - replicas: 2 (min) with HPA (max 10)
#   - resource requests/limits
#   - liveness + readiness probes (/health endpoint)
#   - env from ConfigMap + Secrets
#   - anti-affinity rules (spread across nodes)

# services/{service}-service.yaml
#   - ClusterIP for internal, LoadBalancer for api-gateway

# ingress/ingress.yaml
#   - nginx ingress controller
#   - TLS with cert-manager (Let's Encrypt)
#   - Routes: api.dreamday.com → api-gateway
#             dreamday.com → customer-web (separate deployment)

# hpa/{service}-hpa.yaml
#   - CPU > 70% → scale up
#   - Memory > 80% → scale up
```

### GitHub Actions CI/CD

```yaml
# .github/workflows/ci.yml
# Triggers on: PR to develop or main
# Jobs:
# 1. lint: ESLint + Prettier check on all packages
# 2. type-check: tsc --noEmit on all services
# 3. test: jest unit tests on all services (parallel)
# 4. build: docker build for each service
# 5. security: npm audit + snyk scan

# .github/workflows/cd-staging.yml
# Triggers on: push to develop
# Jobs:
# 1. build-and-push: Build Docker images, tag with git SHA, push to GHCR
# 2. deploy-staging: kubectl set image for all deployments in dreamday-staging
# 3. smoke-test: Run smoke test suite against staging API
# 4. notify: Slack notification on success/failure

# .github/workflows/cd-production.yml
# Triggers on: push to main (requires PR review + approval)
# Jobs:
# 1. build-and-push: Production Docker build
# 2. deploy-production: Blue-green deployment via kubectl
# 3. integration-test: Full integration test suite
# 4. rollback: Auto-rollback if health checks fail
```

---

## 19. TESTING REQUIREMENTS

```typescript
// Each service must have:

// Unit Tests (Jest):
// - Service layer: all business logic methods
// - Controller layer: request/response transformation
// - Guard layer: auth + role checks
// - Coverage target: > 80%

// Integration Tests:
// - API endpoints with supertest
// - DB operations with test database
// - RabbitMQ event publishing/consuming

// E2E Tests (for customer-web — Playwright):
// test('Complete order flow', async ({ page }) => {
//   // Login → Browse → Add to cart → Checkout → Payment → Confirmation
// });
// test('Order tracking updates in real-time')
// test('Return request flow')

// Load Tests (k6):
// - Target: 1,000 concurrent users
// - API Gateway: 500 req/s sustained
// - WebSocket: 10,000 concurrent connections
// - DB query p95 < 100ms

// Example test structure for order-service:
describe('OrderService', () => {
  describe('placeOrder', () => {
    it('should create order with correct pricing calculation')
    it('should reserve inventory via RabbitMQ event')
    it('should reject order if stock insufficient')
    it('should apply valid coupon code discount')
    it('should fail if delivery slot is full')
  })
  describe('updateOrderStatus', () => {
    it('should validate state machine transitions')
    it('should reject invalid transitions')
    it('should emit WebSocket event on status change')
    it('should publish RabbitMQ notification event')
  })
})
```

---

## 20. ENVIRONMENT VARIABLES

```bash
# infrastructure/.env.example — COPY TO EACH SERVICE AS NEEDED

# App
NODE_ENV=development
PORT=3000
SERVICE_NAME=api-gateway

# Database
DATABASE_URL=postgresql://dreamday:password@localhost:5432/dreamday_db
MONGODB_URI=mongodb://localhost:27017/dreamday

# Cache
REDIS_URL=redis://localhost:6379
REDIS_PASSWORD=

# Message Broker
RABBITMQ_URL=amqp://dreamday:password@localhost:5672
RABBITMQ_MANAGEMENT_URL=http://localhost:15672

# Auth
JWT_ACCESS_SECRET=your-256-bit-rsa-private-key
JWT_REFRESH_SECRET=your-refresh-secret-key
JWT_ACCESS_EXPIRY=15m
JWT_REFRESH_EXPIRY=30d

# Payment Gateways
BKASH_APP_KEY=
BKASH_APP_SECRET=
BKASH_USERNAME=
BKASH_PASSWORD=
BKASH_BASE_URL=https://tokenized.sandbox.bka.sh/v1.2.0-beta

NAGAD_MERCHANT_ID=
NAGAD_MERCHANT_PRIVATE_KEY=
NAGAD_NAGAD_PUBLIC_KEY=
NAGAD_BASE_URL=https://api.mynagad.com

SSLCOMMERZ_STORE_ID=
SSLCOMMERZ_STORE_PASS=
SSLCOMMERZ_BASE_URL=https://sandbox.sslcommerz.com

# Firebase
FIREBASE_SERVICE_ACCOUNT_JSON={"type":"service_account",...}

# Email
SENDGRID_API_KEY=
FROM_EMAIL=noreply@dreamday.com.bd

# SMS
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=

# Storage
MINIO_ENDPOINT=localhost
MINIO_PORT=9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin
MINIO_BUCKET_PRODUCTS=dreamday-products
MINIO_BUCKET_AVATARS=dreamday-avatars
AWS_S3_BUCKET=  # For production S3

# Search
ELASTICSEARCH_URL=http://localhost:9200
ELASTICSEARCH_INDEX_PRODUCTS=dreamday_products

# Maps
GOOGLE_MAPS_API_KEY=
GOOGLE_MAPS_DIRECTIONS_KEY=

# Monitoring
PROMETHEUS_ENABLED=true
JAEGER_ENDPOINT=http://localhost:14268/api/traces

# App URLs
CUSTOMER_WEB_URL=http://localhost:4000
ADMIN_DASHBOARD_URL=http://localhost:4001
API_GATEWAY_URL=http://localhost:3000

# Super Admin IP Whitelist
SUPERADMIN_IP_WHITELIST=127.0.0.1,10.0.0.0/8
```

---

## 📂 SEED DATA REQUIREMENTS

```typescript
// scripts/seed.ts
// Generate comprehensive seed data:

// 1. Bangladesh geography: 8 divisions, 64 districts, zones
// 2. 30 product categories (with icons, 3 levels deep)
// 3. 50 brands
// 4. 500 products (across all categories, with realistic BD prices in BDT)
// 5. 15 stores (3 owned, 12 franchise) across Dhaka, Chattogram, Sylhet
// 6. 10 delivery zones with polygon boundaries
// 7. Delivery slots (6 per store per day: 9-11, 11-1, 1-3, 3-5, 5-7, 7-9)
// 8. Store inventory (all products × all stores with realistic quantities)
// 9. Users: 50 customers, 5 store admins, 2 zone admins, 1 super admin, 20 riders
// 10. 200 sample orders in various statuses
// 11. Active promotions: 2 flash sales, 5 coupons
// 12. Loyalty accounts for all customers
```

---

## 🚀 QUICK START

```bash
# Clone and setup
git clone https://github.com/your-org/dreamday.git
cd dreamday

# Install all dependencies
npm install

# Copy environment files
cp infrastructure/.env.example .env
cp apps/api-gateway/.env.example apps/api-gateway/.env
# ... repeat for each service

# Start all infrastructure services
docker-compose -f infrastructure/docker/docker-compose.yml up -d \
  postgres mongodb redis rabbitmq elasticsearch minio

# Run database migrations
npm run db:migrate

# Seed database
npm run db:seed

# Start all services (development)
npm run dev

# Or start specific service
npm run dev --filter=api-gateway
npm run dev --filter=customer-web

# Run tests
npm run test
npm run test:e2e

# Build for production
npm run build
```

---

## 📐 ADDITIONAL IMPLEMENTATION NOTES FOR CURSOR

1. **Generate every file completely** — no `// implement later` comments
2. **Use Prisma transactions** for any multi-table writes (order placement, payment processing)
3. **Implement circuit breaker** (using `opossum`) on all inter-service HTTP calls
4. **Add correlation IDs** (X-Correlation-ID header) propagated through all services for distributed tracing
5. **WebSocket reconnection** — implement exponential backoff reconnection in all client apps
6. **Offline support** — customer cart must work offline (IndexedDB sync)
7. **Image optimization** — Next.js Image component + WebP conversion on upload via Sharp
8. **SEO** — Product pages must have proper meta tags (OpenGraph, structured data)
9. **Accessibility** — WCAG 2.1 AA compliance on all web apps
10. **Bengali language** — All customer-facing pages must support bn-BD locale
11. **Mobile-first** — Customer web must be fully functional on 320px viewport
12. **Error boundaries** — Implement React error boundaries on all pages
13. **Loading states** — Every async operation must have a loading skeleton
14. **Optimistic updates** — Cart operations (add/remove) must be instant (optimistic), server sync in background
15. **Pagination** — All list endpoints must implement cursor-based pagination (not offset-based)

---

*This prompt is complete. Begin building DreamDay from the project root. Start with the monorepo setup (package.json, turbo.json), then infrastructure (docker-compose), then shared packages, then microservices (start with auth-service → api-gateway → user-service), then frontends.*
