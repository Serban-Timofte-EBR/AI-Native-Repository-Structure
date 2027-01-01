# Folder structure

```text
shared/src/orders.ts                       schemas and types
backend/src/orders/orders.module.ts        wiring
backend/src/orders/orders.controller.ts    HTTP
backend/src/orders/orders.service.ts       logic
backend/src/orders/orders.test.ts          HTTP-level tests
frontend/src/features/orders/orders.api.ts query and mutation hooks
frontend/src/features/orders/OrdersPage.tsx
frontend/src/features/orders/OrdersPage.test.tsx
```

- One name per feature, plural, the same in all three workspaces.
- Dependencies point one way: `frontend/` and `backend/` import `shared/`, never each other. ESLint enforces this.
- Frontend features do not import each other. Move UI that two features need to a `components` folder in `frontend/src/`, created when first needed, and request code to `frontend/src/api/`.
- Split a file by responsibility when it approaches 200 lines, the lint limit.
- Add a top-level folder only for something that is neither app, contract, script nor doc.
