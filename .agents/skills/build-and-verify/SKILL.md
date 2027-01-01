---
name: build-and-verify
description: Build, run and check the app, and fix failing checks. Use after code changes, when CI fails, or to start the app locally.
---

# Build and verify

1. If `node_modules` is missing or `package-lock.json` changed, run `npm ci`.
2. While editing, check one workspace: `npm run verify -- backend` (or `frontend`, `shared`).
3. Before finishing, run `npm run verify`. It prints one line per check and details only for failures.
4. On failure, start with the first failing check; later ones are often consequences. Its `Re-run:` line repeats just that check.

| Failing check | Usual fix |
| --- | --- |
| format, lint | `npm run fix`, then fix what remains by hand |
| typecheck | Correct the types at their source, often `shared/src/` |
| unused | Delete the unused export, file or dependency |
| readiness | Update the doc that names a missing path or command |
| smoke | Run `npm run build -w backend` and `npm start -w backend` to see the startup error |

To use the app, run `npm run dev` in the background, open http://localhost:5173, and stop it afterwards.

## Done when

- `npm run verify` exits 0 with no rule, test or type weakened.
