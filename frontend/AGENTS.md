# Frontend

React 19, MUI, TanStack Query, Vite. Each feature is one folder in `frontend/src/features/`; copy `frontend/src/features/tasks/`.

- Server state lives in query hooks in `<feature>.api.ts`; components never call `fetch`.
- Hooks call `request` from `frontend/src/api/client.ts` with a shared schema, which validates the response.
- Use MUI components and theme values. Import each from its own path (`@mui/material/Button`). No CSS files or hard-coded colours; change `frontend/src/theme.ts` instead.
- Every view handles loading, error and empty states.
- Every control has an accessible name; tests find elements by role and name.
- `API_URL` sets the proxy target for `/api` (default `http://localhost:3000`).
