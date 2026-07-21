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

Create a `.env` file in the project root with the required environment variables.

Required variables:

```txt
DATABASE_URL
JWT_SECRET
REFRESH_TOKEN_SECRET
```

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
