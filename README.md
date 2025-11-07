Elecciones — Angular + NestJS + PostgreSQL

Descripción
- App para recolectar información de simpatizantes: nombres, apellidos, cédula, género, fecha de nacimiento, departamento, municipio, celular, autorización de datos, intención de voto, y corriente política.
- Incluye CRUD completo y dashboard con resúmenes por departamento, municipio, corriente política y género.

Estructura
- backend/: API NestJS + TypeORM (PostgreSQL)
- frontend/: Angular + Angular Material
- db/: scripts SQL de esquema y semillas
- docker-compose.yml: orquesta DB, API y Web

Quickstart (Docker)
1) Copia `.env.example` a `.env` y ajusta valores si deseas.
2) `docker compose up --build`
   - API: http://localhost:3000
   - Frontend dev: http://localhost:4200 (si usas `npm start` en `frontend/`)

Quickstart (local)
- Requisitos: Node 18+, PNPM o NPM, Docker (opcional), PostgreSQL 16+
- DB: crear BD `elecciones` y ejecutar `db/schema.sql` y `db/seeds.sql`.
- Backend:
  - `cd backend`
  - `npm install`
  - Crear `.env` desde `.env.example` en la raíz (usado por backend y docker)
  - `npm run start:dev`
- Frontend:
  - `cd frontend`
  - `npm install`
  - `npm start`

Endpoints principales (API)
- POST /personas → Crea o actualiza por cédula (upsert)
- GET /personas → Lista paginada + filtros
- GET /personas/:id → Detalle
- PUT /personas/:id → Actualiza
- DELETE /personas/:id → Elimina
- GET /resumen/departamentos | /municipios | /corrientes | /generos
- GET /departamentos | /municipios?departamento_id= | /corrientes

Notas
- La unicidad se garantiza por `cedula` (constraint + lógica upsert).
- Los catálogos incluyen ejemplos mínimos de departamentos/municipios; reemplázalos con tu catálogo real si lo deseas.

