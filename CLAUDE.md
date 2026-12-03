# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

`ticketing-tickets` is the tickets microservice of a ticketing system: Express 5 + TypeScript (ESM, `NodeNext`) + Mongoose, validated with Zod. It shares auth/errors/validation helpers via the private package `@ticketing-server/common` (`JwtService`, `errorHandler`, `validateRequest`, `NotFoundError`, `BadRequestError`, ...). ESLint/Prettier configs also come from `@ticketing-server/*` packages. Requires Node >=24.21 (`.nvmrc`). Code comments and user-facing messages are in Spanish.

## Commands

- `npm run dev` — run with `tsx watch --env-file=.env src/index.ts`
- `npm run build` / `npm start` — compile with `tsconfig.build.json` into `dist/`, run it
- `npm run typecheck`, `npm run lint` (zero warnings allowed), `npm run format:check`
- `npm test` (vitest run); single test: `npx vitest run path/to/file.test.ts` or `-t "name"`. `mongodb-memory-server` and `supertest` are available for integration tests. (No tests exist yet; `tsconfig.json` expects `tests/**` and `vitest.config.ts`.)
- `npm run check` — typecheck + lint + format check + tests; `npm run validate` — check + docs build + build
- `npm run docs:build` — regenerate `docs/openapi.json` (`scripts/generate-openapi.ts`), lint with Redocly, regenerate the Postman collection. Generated files in `docs/` are committed.

## Environment

`src/config/env.ts` validates env with Zod (`loadEnv`); the process fails on startup if invalid: `APP_ORIGIN`, `MONGO_URI`, `JWT_SECRET` (>=32 chars), `JWT_ISSUER`, `JWT_AUDIENCE` are required; `PORT`, `NODE_ENV`, `COOKIE_SECURE`, `TRUST_PROXY` have defaults. In production `COOKIE_SECURE` must be `true`.

## Architecture

Layered with manual constructor DI, wired in `src/container.ts` (no DI framework):

`routes/` → `controllers/` → `services/` → `interfaces/` (repository contract) ← `repositories/` (Mongo implementation over `models/`). `mappers/` + `dto/` convert persistence documents to API shapes; `schemas/` hold Zod request schemas.

- `src/index.ts` bootstraps: loadEnv → createContainer → connect Mongo → `createApp(env, container)` → graceful shutdown on SIGINT/SIGTERM.
- `src/app.ts` is a factory (`createApp`) taking env and container, which makes it testable with supertest. Middleware order matters: helmet, JSON body (100kb), cookie-session (unsigned; the JWT lives in `req.session.jwt`), health router, rate limit on tickets, Swagger (development only), tickets router, 404, JSON-parse error translation, then the shared `errorHandler` last.
- Auth: `currentUser` middleware verifies the session JWT with `JwtService` and sets `req.currentUser` (typed in `src/types/express.d.ts`); invalid tokens clear the session. `requireAuth` rejects unauthenticated requests. Mutating routes (POST/PUT) chain `validateOrigin` (checks against `APP_ORIGIN`) → `currentUser` → `requireAuth` → `validateRequest(schema)` → controller; GETs are public.
- Route paths live in `src/constants/*-routes-path.const.ts`.
- OpenAPI: routes are documented through `@asteasolutions/zod-to-openapi` in `src/docs/*.openapi.ts`, reusing the Zod schemas from `src/schemas/`. When changing a route or schema, update the matching `*.openapi.ts` and re-run `npm run docs:build`.
- Each folder has an `index.ts` barrel; imports use explicit `.js` extensions (NodeNext).
