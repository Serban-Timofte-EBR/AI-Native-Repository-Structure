# Testing

Vitest in both apps; tests sit beside the code they cover.

| Level | Tooling | Covers |
| --- | --- | --- |
| Backend | Supertest against the real `AppModule` | Status codes, validation, behaviour |
| Frontend | Testing Library with `fetch` stubbed | What the user sees and does |
| Smoke | `npm run smoke` on the built apps | Frontend reaches the backend |

- Test each new behaviour once, at the level where a user or client would notice it break.
- Cover the main path plus each distinct failure the code handles. Do not aim for a coverage number.
- For a bug, write the failing test first.
- Mock only the network in the frontend and external services in the backend, never our own classes.
- Do not test MUI, Nest, Zod or constants.
- Tests share no state: the backend test creates a new app each time, the frontend a new query client.
- Snapshots are not used.
