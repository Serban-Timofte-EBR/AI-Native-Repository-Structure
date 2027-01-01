---
name: assess-ai-readiness
description: Score a repository against the AI readiness benchmark and list what to fix. Use when asked how ready a repository is for AI agents.
---

# Assess AI readiness

1. Run `npm run readiness`, or `npm run readiness -- <path>` for another repository.
2. If that repository uses a different layout, check the automated items by hand against `docs/ai-readiness.md`.
3. Work through the manual items there. Make trial edits in a disposable clone, never in the user's working tree.
4. Record pass or fail for every item, with the command output or file that proves it. Mark anything you could not check as unverified, not as a pass.

## Done when

- You have reported the verdict, a table of failed or unverified items with evidence, and the fixes in order of impact.
- The assessed repository is unchanged.
