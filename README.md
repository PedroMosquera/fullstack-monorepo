# tiny shop monorepo

Practice monorepo for a fake shop. Trying out pnpm workspaces + turborepo with a couple of
frontends and a couple of backend services.

| path | what | port |
| --- | --- | --- |
| apps/storefront | Next.js shop front | 3000 |
| apps/admin | Vite + React admin | 5173 |
| services/api | Express + Prisma, products | 4000 |
| services/orders | NestJS, orders | 4100 |
| packages/types | shared TS types | |

## Requirements

- node 18 (see .nvmrc)
- pnpm 8
- docker for postgres (and redis for the orders queue)

## Setup

```
docker compose up -d
pnpm install
cp services/api/.env.example services/api/.env   # same for the others
pnpm --filter orders exec prisma migrate dev
pnpm --filter api db:migrate
pnpm --filter api exec prisma db seed
pnpm dev
```

## TODO

- [x] product list + detail
- [x] cart
- [x] checkout -> orders service
- [x] decrement stock when an order is placed
- [ ] order emails
- [ ] auth for admin (half done: api checks a static token, admin login is fake)
- [ ] decide on the queue: fix the reconnect loop or rip out redis
- [ ] move the rest of the storefront to app/
- [ ] orders e2e in CI (needs postgres service)

## Orders queue

Experimental, off by default (`QUEUE_ENABLED=false`). The worker gets into a reconnect loop when redis
restarts and I haven't figured out why yet.

