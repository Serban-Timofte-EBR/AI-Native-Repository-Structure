---
name: write-tests
description: Write, run or debug automated tests for the backend or frontend. Use when adding behaviour, fixing a bug or investigating a failing test.
---

# Write tests

1. Read `docs/testing.md` for what to test and at which level.
2. Copy the closest example: `backend/src/tasks/tasks.test.ts` or `frontend/src/features/tasks/TasksPage.test.tsx`.
3. For a bug, write the test first and watch it fail for the right reason.
4. Run only the relevant tests while working:
   - `npm test -w backend -- tasks` matches file paths
   - `npm test -w frontend -- -t "adds a task"` matches test names
5. If a test passes at once, break the code briefly to prove the test can fail, then restore it.

## Done when

- The new tests fail without the change and pass with it.
- `npm run verify` passes.
