# Copilot Instructions

## Project Overview

`ticketing-tickets` is the ticket API microservice in a larger ticketing system. It uses Express 5, strict TypeScript with NodeNext ESM, Mongoose/MongoDB, and Zod. Shared JWT, validation, and error-handling helpers come from `@ticketing-server/common`.

## Build, Test, and Lint

Use Node.js `>=24.21.0 <25` (see `.nvmrc`) and install locked dependencies with `npm ci`.

- `npm run dev` — run with `tsx` watch mode and load `.env`.
- `npm run build` — clean and compile production code to `dist/`; `npm start` runs it.
- `npm run typecheck` — TypeScript check without emitting files.
- `npm run lint` / `npm run lint:fix` — ESLint; warnings fail the lint command.
- `npm run format:check` / `npm run format` — check or apply the shared Prettier configuration.
- `npm test` — run Vitest once; `npm run test:watch` runs it interactively and `npm run test:coverage` collects coverage.
- Run one test file with `npx vitest run tests/<file>.test.ts`; add `-t "test name"` to select a test by name.
- `npm run check` — typecheck, lint, formatting check, and tests.
- `npm run docs:build` — regenerate the OpenAPI JSON and Postman collection, then lint the OpenAPI document.
- `npm run validate` — run checks, docs generation/linting, and production build.

The test setup expects tests under `tests/`; use Vitest with Supertest and `mongodb-memory-server` for HTTP or database integration coverage.

## Architecture

- `src/index.ts` is the process entry point: it validates environment configuration, creates dependencies, connects MongoDB, starts the HTTP server, and handles graceful shutdown.
- `src/app.ts` exports `createApp(env, container)` so the application can be exercised independently of server startup. Middleware order is intentional: security and parsing middleware, session setup, health route, ticket rate limiting, development-only Swagger, ticket routes, not-found handling, JSON parse error translation, then the shared error handler.
- Dependencies are wired manually in `src/container.ts`; keep the request flow layered: `routes` → `controllers` → `services` → `interfaces`, with `repositories` implementing repository contracts over `models`.
- Keep API schemas in `src/schemas/`, response types in `src/dto/`, and persistence-to-response conversion in `src/mappers/`. The repository converts ticket prices to/from integer cents and uses version checks for concurrent updates; preserve these behaviors.
- Ticket GET routes are public. Mutating routes validate the request origin, resolve the current user, require authentication, validate the body, and then invoke the controller.
- OpenAPI definitions in `src/docs/*.openapi.ts` reuse the Zod schemas. When changing a route or API schema, update its OpenAPI registration and run `npm run docs:build`; the generated `docs/openapi.json` and `docs/postman/ticketing-tickets.postman_collection.json` are committed.

## Repository Conventions

- Use explicit `.js` extensions in relative imports for NodeNext ESM, and `import type` for type-only imports.
- Treat Zod schemas as the source of truth for request validation and inferred input types. Creation schemas reject unknown keys; keep validation and API documentation aligned.
- `src/config/env.ts` validates and transforms environment variables at startup. Required values include `APP_ORIGIN`, `MONGO_URI`, `JWT_SECRET`, `JWT_ISSUER`, and `JWT_AUDIENCE`; production requires `COOKIE_SECURE=true`.
- Follow the existing `*.service.ts`, `*.repository.ts`, `*.controller.ts`, `*.route.ts`, and `*.schema.ts` naming patterns. Feature directories expose barrel `index.ts` files where present.
- Keep code comments and user-facing messages in Spanish, matching the existing service.