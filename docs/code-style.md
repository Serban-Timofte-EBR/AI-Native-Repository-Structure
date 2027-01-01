# Code style

Prettier, ESLint, strict TypeScript and Knip define the style; `npm run fix` applies what can be automated. This page covers only what they cannot check.

- Name things after the domain (`createTask`), not the mechanism (`handleData`).
- Components are `PascalCase.tsx` with a named export. Other files are `kebab-case`, with a role suffix where one exists (`tasks.service.ts`).
- Let TypeScript infer local types. Annotate exported backend methods.
- Validate at the boundary with a schema, then trust the type. Do not re-check it further in.
- Let errors propagate. Catch only to recover or to add information.
- Comment why, never what. Delete dead code.
- Extract a helper at the third use, not the first.
- Add a dependency only when it replaces substantial code, and mention it in the pull request.
