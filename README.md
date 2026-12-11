# FinFlow AI API

API backend do **FinFlow AI**, um assistente financeiro criado para registrar, organizar e acompanhar receitas, despesas, categorias, orçamentos e resumo financeiro.

A ideia do projeto é permitir que o usuário gerencie sua vida financeira de forma simples e, futuramente, registre movimentações através do WhatsApp usando mensagens em linguagem natural.

Exemplos de mensagens futuras:

```txt
mercado 120 description
salário 3500 description
uber 35,50 description
```

---

## Features

- User registration
- JWT authentication
- Access token and refresh token
- Refresh token rotation
- Logout with refresh token revocation
- Authenticated user endpoint
- Categories CRUD
- Transactions CRUD
- Budgets CRUD
- Financial dashboard
- Simple financial message parser
- Swagger API documentation

---

## Tech Stack

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Docker
- JWT
- Bcrypt
- Swagger / OpenAPI

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Start database

```bash
docker compose up -d
```

### Configure environment variables

Copy `.env.example` to `.env` and fill it in:

```bash
cp .env.example .env
```

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `DATABASE_URL` | yes | | PostgreSQL connection string |
| `JWT_SECRET` | yes | | Access token secret (32+ characters in production) |
| `REFRESH_TOKEN_SECRET` | yes | | Refresh token secret (32+ characters in production) |
| `CORS_ORIGIN` | no | `http://localhost:3000,http://localhost:5173` | Comma-separated front-end URLs allowed by CORS |
| `ALLOW_SIGNUP` | no | `true` | Set to `false` to close `POST /users` after creating your account |
| `TZ` | no | server time zone | Time zone for the week/month/year filters, e.g. `America/Sao_Paulo` |
| `ENABLE_DOCS` | no | on in dev, off in production | Serve Swagger UI at `/api-docs` |
| `PORT` | no | `3333` | HTTP port |

### Run database migrations

```bash
npx prisma migrate dev
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Start development server

```bash
npm run dev
```

The API will be available at:

```txt
http://localhost:3333
```

---

## API Documentation

Swagger documentation is available at:

```txt
http://localhost:3333/api-docs
```

You can use Swagger to inspect routes, request bodies, responses and authentication requirements.

For protected routes, authenticate using:

```txt
Bearer your_access_token
```

---

## Authentication Flow

The authentication flow uses access and refresh tokens.

```txt
Login
↓
Receive accessToken and refreshToken
↓
Use accessToken on protected routes
↓
Use refreshToken to renew the session
↓
Logout revokes the current refreshToken
```

The refresh token uses rotation, which means each refresh request invalidates the previous refresh token and generates a new one.

---

## Main Routes

### Auth

```txt
POST /auth/login
POST /auth/refresh
POST /auth/logout
```

### Users

```txt
POST /users
GET /users/me
```

### Categories

```txt
POST /categories
GET /categories
PATCH /categories/:id
DELETE /categories/:id
```

### Transactions

Each transaction has a `date` (when it happened), set by the user on create or update as `YYYY-MM-DD` or an ISO date-time. It defaults to now. Period filters and the dashboard use `date`, not `createdAt`.

```txt
POST /transactions
GET /transactions
PATCH /transactions/:id
DELETE /transactions/:id
```

### Budgets

```txt
POST /budgets
GET /budgets
PATCH /budgets/:id
DELETE /budgets/:id
```

### Dashboard

```txt
GET /dashboard
```

### Parser

```txt
POST /parser
```

Full request and response details are available in the Swagger documentation.

---

## Deploy

Step-by-step guide (Render + Neon, free): [DEPLOY.md](DEPLOY.md).

```bash
npm run build        # prisma generate + tsc -> dist/
npm run start:prod   # prisma migrate deploy + node dist/src/server.js
```

Production hardening: `helmet` security headers, CORS allowlist from `CORS_ORIGIN`, login rate limit (10 failed attempts per IP every 15 minutes), signup switch (`ALLOW_SIGNUP`), `GET /health` for health checks.

---

## Useful Commands

### Start development server

```bash
npm run dev
```

### Run migrations

```bash
npx prisma migrate dev
```

### Create a new migration

```bash
npx prisma migrate dev --name migration_name
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Open Prisma Studio

```bash
npx prisma studio
```

### Start database

```bash
docker compose up -d
```

### Stop database

```bash
docker compose down
```

---

## Roadmap

- Create frontend with Next.js
- Build financial dashboard interface
- Integrate with WhatsApp
- Improve parser with AI
- Add automated tests
- Prepare production deploy

---

## Author

Developed by Felipe Torlai.
