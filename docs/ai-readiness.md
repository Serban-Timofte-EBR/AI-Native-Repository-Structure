# AI readiness benchmark

Use this to judge whether agents can work in a repository without supervision. `npm run readiness` checks the automated items here; `npm run readiness -- <path>` checks another npm-workspaces repository. The script assumes this template's stack and file names, so score other layouts by hand.

## Automated

| ID | Requirement |
| --- | --- |
| A1 | Root `AGENTS.md` exists and is at most 80 lines |
| A2 | Every workspace has its own `AGENTS.md` |
| A3 | Every `AGENTS.md` has a `CLAUDE.md` beside it that only imports it |
| A4 | Every relative link in the docs resolves |
| A5 | Every repository path in the docs exists |
| A6 | Every `npm` script named in the docs exists |
| B1 | Skills cover build, tests and pull requests |
| B2 | Each skill has a matching name, a description and a "Done when" section, in at most 60 lines |
| B3 | Root `AGENTS.md` lists every skill |
| C1 | One root `verify` command exists |
| C2 | CI runs that same command |
| C3 | Every workspace with a test script has tests |
| D1 | TypeScript strict mode is on |
| D2 | ESLint and Prettier are configured |
| E1 | A lockfile is committed and the Node version is declared |
| E2 | A pull request template exists |

## Manual

Answer yes or no, with evidence.

| ID | Requirement | How to check |
| --- | --- | --- |
| M1 | A clean clone works | Run `npm ci`, then `npm run verify`, in a new clone |
| M2 | Success is quiet, failure is specific | A passing verify prints one line per check; break a test and confirm the output names it |
| M3 | Architecture is enforced | Import backend code from the frontend and confirm lint fails |
| M4 | The API contract has one source | Rename a schema field and confirm both apps fail the typecheck |
| M5 | A reference slice exists | One small feature shows every layer and its tests |
| M6 | Facts are not duplicated | Pick three rules and confirm each is stated in one file |
| M7 | An agent can finish alone | Give a fresh agent a small feature request; it ends with verify passing and no human help |

## Verdict

- **Ready:** every item passes.
- **Nearly ready:** M1 and C1 pass, and at most three others fail.
- **Not ready:** anything else. Fix M1 and C1 first, because agents cannot check their own work without them.
