# Repository Guidelines

## Project Structure & Module Organization

This TypeScript microservice serves the tickets API with Express, Mongoose, and Zod. `src/index.ts` starts the server, `src/app.ts` exports the Express app factory, and `src/container.ts` wires dependencies. Follow the route → controller → service → repository flow. Keep persistence models in `src/models/`, request schemas in `src/schemas/`, and response mapping in `src/mappers/` and `src/dto/`.

OpenAPI definitions live in `src/docs/`. When changing an endpoint or schema, update its OpenAPI definition and commit the regenerated OpenAPI JSON and Postman collection under `docs/`.

## Build, Test, and Development Commands

- Use Node 24.21.0 from `.nvmrc` and run `npm ci` to install locked dependencies.
- `npm run dev` watches the service and loads `.env`. Set `APP_ORIGIN`, `MONGO_URI`, `JWT_SECRET`, `JWT_ISSUER`, and `JWT_AUDIENCE` as defined in `src/config/env.ts`. Keep secrets out of Git.
- `npm run build` compiles into `dist/`. `npm start` runs the compiled service.
- `npm run check` runs type checking, ESLint, Prettier, and Vitest. `npm run validate` also runs the docs and production builds.
- `npm run docs:build` regenerates the OpenAPI JSON, lints it with Redocly, and rebuilds the Postman collection.

## Coding Style & Naming Conventions

Use strict TypeScript and explicit `.js` extensions in relative imports for NodeNext ESM. The shared Prettier config uses two-space indentation, single quotes, and no semicolons. ESLint permits zero warnings. Follow filenames such as `ticket.service.ts` and `ticket.repository.ts`, and use Spanish for new code comments to match surrounding code.

## Testing Guidelines

Place new Vitest tests under `tests/` with names such as `ticket.service.test.ts`. Use Supertest with the app factory for HTTP integration tests and `mongodb-memory-server` when MongoDB is needed. Run `npm test` or target a file with `npx vitest run tests/ticket.service.test.ts`. Use `npm run test:coverage` to generate coverage reports. The repository has no checked-in tests or configured coverage threshold.

## Commit & Pull Request Guidelines

Follow the Git history with descriptive Spanish commit subjects, typically starting with verbs such as “Agregar” or “Actualizar”. In pull requests, summarize the change, record verification results, and link related issues when applicable.
