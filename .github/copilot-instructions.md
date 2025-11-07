## Purpose
Short, actionable guidance for coding agents working on the Elecciones monorepo (NestJS API + Angular frontend + Postgres). Use these notes to make safe, consistent changes and follow project conventions.

## Big picture
- Backend: NestJS + TypeORM (Postgres). Source: `backend/src`.
- Frontend: Angular (v17) single-page app. Source: `frontend/src`.
- DB: SQL schema and seed data in `db/schema.sql` and `db/seeds.sql`. Container orchestration in `docker-compose.yml`.

Key runtime: Docker Compose for full stack; local dev uses `npm` scripts in each package.

## How to run (most common flows)
- Quick (recommended): from project root: `docker compose up --build`. This builds and runs DB + API + frontend (per README).
- Backend local dev:
  - `cd backend`
  - `npm install`
  - copy root `.env.example` to `.env` and adjust if needed
  - `npm run start:dev` (uses `nodemon` + `ts-node/esm`; the code uses ESM imports with `.js` extensions)
- Frontend local dev:
  - `cd frontend`
  - `npm install`
  - `npm start` (runs `ng serve` on port 4200)

## Important environment & runtime notes
- Root `.env.example` controls Postgres and DATABASE_URL used by backend. Backend expects `DATABASE_URL` (used in `backend/src/app.module.ts`).
- Backend runs with `ts-node/esm` and uses ESM-style imports (TypeScript files import with `.js` extension). Keep that pattern when moving/renaming files.
- TypeORM: `synchronize: false` in `app.module.ts` — migrations/SQL scripts are the source of truth. Do not flip to `true`.

## Project-specific patterns and conventions
- Entities live under `backend/src/entities` and use TypeORM decorators. Example: `Persona` has `cedula` column with `unique: true` (see `persona.entity.ts`).
- Controllers and services are grouped by feature under `backend/src` (e.g., `personas/`, `resumen/`, `catalogos/`). Follow the same folder-per-feature layout.
- Validation: controllers rely on NestJS `ValidationPipe` + DTOs (`class-validator` + `class-transformer`). Use Transform for numeric query params (see `common/pagination.dto.ts`).
- Upsert semantics: POST /personas performs an upsert-by-cedula pattern enforced in `PersonasService.upsertByCedula`. If a cedula already exists the service throws `ConflictException` with shape `{ code: 'ALREADY_EXISTS', id, message }` — preserve and surface this format when modifying behavior.
- Fecha format: `fechaNacimiento` is stored as `date` and expects `YYYY-MM-DD` strings.

## Frontend conventions
- API base: `frontend/src/app/services/api.service.ts` uses `globalThis.API_BASE_URL || 'http://localhost:3000'`. To point the running UI at another API, set `globalThis.API_BASE_URL` before app boot or adjust the build-time/index.html injection used in your deployment.
- Routes: See `frontend/src/app/app.routes.ts`. Add new top-level routes here; route components live in `features/`.
- UI libs: PrimeNG + Angular Material are used — match existing components and theming.

## Common edits and where to change things
- Add a new entity: create file in `backend/src/entities`. Because `TypeOrmModule.forRoot` uses `autoLoadEntities: true`, the entity will be discovered if it is imported by a module or used in `forFeature`. For clarity, add it to `TypeOrmModule.forFeature([...])` in `app.module.ts` and update providers/controllers as needed.
- Add an API endpoint: add controller under `backend/src/<feature>` and the corresponding service; update `backend/src/app.module.ts` controllers/providers arrays.
- Frontend API changes: update `ApiService` methods (example names: `listPersonas`, `upsertPersona`, `updatePersona`) and update consuming components under `frontend/src/app/features/personas`.

## Integration & cross-component checks (before PR)
- DB: If schema changes are required, update `db/schema.sql` and `db/seeds.sql` and document migration steps. The project does not use TypeORM migrations in-source.
- ESM quirks: keep `.js` extensions on imports inside `src` when editing TypeScript files because `ts-node/esm` resolves those at runtime.
- Contracts to preserve: request/response shapes used by the UI (e.g., personas list pagination { items, total, page, limit }) and error formats (ConflictException). Breaking those requires simultaneous frontend and backend changes.

## Useful files to inspect
- `README.md` — quickstart and high-level notes
- `docker-compose.yml` — container orchestration
- `backend/src/app.module.ts`, `backend/src/main.ts` — bootstrapping, TypeORM config, and seed logic
- `backend/src/personas/personas.service.ts` — upsert, filters, pagination query builder
- `backend/src/entities/persona.entity.ts` — data shape and constraints
- `db/schema.sql`, `db/seeds.sql` — canonical DB schema & seeds
- `frontend/src/app/services/api.service.ts` — single place for API paths and param handling
- `frontend/src/app/features/personas` — list & form components showing UI expectations

## Example prompts for this repo
- "Add a new GET endpoint /personas/export that returns CSV — implement backend controller/service, update `ApiService` with `exportPersonas()` and add a button in `personas-list.component.ts`." — include expected CSV columns to match Persona entity fields.
- "Add a migration to add `telefono` to personas: update `db/schema.sql`, update `persona.entity.ts` with nullable `telefono`, and update front-end form to include the field." 

## When unsure, check these first
1. `db/schema.sql` for DB column names and types
2. `backend/src/personas/personas.service.ts` for existing query patterns and params
3. `frontend/src/app/services/api.service.ts` for how the UI calls endpoints

---
If any section is unclear or you'd like more automation (PR templates, linting, tests), tell me what to add and I'll extend this file.
