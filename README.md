# AI-Native-Repository-Structure

A template for web apps that AI agents build and maintain on their own, and a benchmark for judging how ready another repository is for them.

**Stack:** NestJS, React, MUI, TypeScript, npm workspaces.

## Start

Requires Node 26.

```sh
npm ci
npm run dev
```

Open http://localhost:5173. The example task list talks to the API on port 3000.

## How it works

- **Short instructions:** [AGENTS.md](AGENTS.md) is the entry point for people and agents. Each workspace adds only its own rules.
- **Skills on demand:** step-by-step procedures in [.agents/skills](.agents/skills) load only when a task needs them.
- **Rules in tooling:** types, lint, import boundaries and unused-code checks replace prose where possible.
- **One check:** `npm run verify` runs everything CI runs and stays quiet unless something fails.
- **One example:** the `tasks` feature shows every layer and its tests, so agents copy instead of inventing.

## Use it

- **New project:** copy the repository, rename it in `package.json`, and replace the `tasks` feature once you have your own example.
- **Assess a repository:** follow the [AI readiness benchmark](docs/ai-readiness.md).
