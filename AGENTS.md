# Agent guide

Web app template: NestJS API, React + MUI frontend, TypeScript everywhere, npm workspaces.

## Map

| Path | Contents | Rules |
| --- | --- | --- |
| `frontend/` | React + MUI app (Vite) | `frontend/AGENTS.md` |
| `backend/` | NestJS API | `backend/AGENTS.md` |
| `shared/` | Zod schemas and types that form the API contract | `shared/AGENTS.md` |
| `scripts/` | Repository checks, plain Node | |
| `docs/` | Procedures, read on demand | |

## Commands

- `npm ci`: install
- `npm run dev`: backend on :3000, frontend on :5173
- `npm run fix`: apply lint fixes and formatting
- `npm run verify`: every check CI runs; `npm run verify -- backend` limits it to one workspace
- `npm test -w backend -- tasks`: tests whose path matches `tasks`

## Skills

Read the matching file before starting; it has the exact steps.

| Task | Skill |
| --- | --- |
| Add or change a feature | `.agents/skills/add-feature/SKILL.md` |
| Build, run or fix failing checks | `.agents/skills/build-and-verify/SKILL.md` |
| Write or run tests | `.agents/skills/write-tests/SKILL.md` |
| Open a pull request | `.agents/skills/create-pull-request/SKILL.md` |
| Assess a repository's AI readiness | `.agents/skills/assess-ai-readiness/SKILL.md` |

## Working rules

- Copy the `tasks` slice. It is the reference for structure, naming and tests.
- Write the least code that meets the request: no speculative options, wrappers, or unused exports.
- Search for existing code before adding a helper or dependency.
- Fix the cause of a failing check. Never disable a rule, skip a test or loosen a type to pass.
- Decide small ambiguities yourself and state the assumption. Ask only when a wrong guess would lose data, weaken security or change the API contract for existing clients.
- Finish only when `npm run verify` passes.

Conventions the tools cannot enforce are in `docs/code-style.md`, `docs/testing.md` and `docs/folder-structure.md`.
