---
name: add-feature
description: Add or change a feature end to end across the shared contract, NestJS API and React UI. Use for any request that changes app behaviour.
---

# Add a feature

Skip steps for layers the request does not touch.

1. Read the `tasks` slice for the layers you will change, plus the `AGENTS.md` in each workspace. File names follow `docs/folder-structure.md`.
2. Contract: add or edit schemas in `shared/src/`.
3. API: add the module, controller and service, then register the module in `backend/src/app.module.ts`.
4. Test the API over HTTP, then run `npm run verify -- backend`.
5. UI: add the query hooks, then the page, then render it in `frontend/src/App.tsx`.
6. Test the UI through what the user sees, then run `npm run verify -- frontend`.
7. Run `npm run fix`, then `npm run verify`.
8. Read your full diff and delete anything the request did not need.

## Done when

- `npm run verify` passes.
- Each new behaviour and handled failure has one test.
- The diff contains nothing unrelated to the request.
