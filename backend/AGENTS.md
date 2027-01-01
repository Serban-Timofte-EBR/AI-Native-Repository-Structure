# Backend

NestJS 12, ES modules. Each feature is one folder in `backend/src/`; copy `backend/src/tasks/`.

- Controllers map HTTP to one service call. Logic lives in services.
- Validate input with a shared schema: `@Body({ schema: createTaskSchema })`. The global pipe in `backend/src/app.module.ts` does the rest.
- Controllers return shared types, so contract changes fail the typecheck.
- Signal errors with Nest exceptions such as `NotFoundException`.
- Controller paths start with `api/`; the frontend proxies only that prefix.
- Relative imports end in `.js`.
- Register new modules in `backend/src/app.module.ts`.
- Storage is in memory and resets on restart. Adding a database means replacing the `Map` in the service.
- `PORT` sets the port (default 3000).
