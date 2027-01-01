# Shared

The API contract: one file of Zod schemas per feature, imported as `@app/shared/<feature>`.

- Define a schema once and derive its type with `z.infer`. Never redeclare these types in `frontend/` or `backend/`.
- Contracts only: no business logic, React or Nest.
- There is no build step; both apps consume the TypeScript source, so edits apply immediately.
- Files here must stay valid for Node's type stripping: no enums, namespaces or parameter properties.
