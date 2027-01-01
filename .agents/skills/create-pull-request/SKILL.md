---
name: create-pull-request
description: Commit work and open a GitHub pull request. Use when asked to create, open or submit a PR.
---

# Create a pull request

1. Run `npm run verify`. Do not open a pull request while it fails.
2. Review `git status` and `git diff`. Remove unrelated changes, debug code and secrets.
3. If you are on `main`, create a branch: `git switch -c <type>/<short-name>`.
4. Stage files by name and commit as `<type>: <what changed>`, with type `feat`, `fix`, `refactor`, `test`, `docs` or `chore`. Keep one topic per pull request.
5. Push: `git push -u origin HEAD`.
6. Write the description to a temporary file outside the repository, following `.github/pull_request_template.md`.
7. Open it: `gh pr create --title "<type>: <what changed>" --body-file <file>`.
8. Watch CI with `gh pr checks --watch`. If it fails, fix the cause and push again.

Never force-push a shared branch or merge without being asked.

## Done when

- The pull request exists, its description matches the diff, and CI passes.
- You have given the user its URL.
