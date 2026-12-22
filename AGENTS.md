# react-todo-basic

To-do app: React client and Express server in npm workspaces. See README.md for
the layer table and the API.

## Commands

- `npm run dev`: start both (API on 3001, client on 5173)
- `npm test`, `npm run lint`, `npm run typecheck`: run all three before finishing a change
- `npm test -w server` or `-w client`: test one package

## Architecture rules

- Dependencies point inward: `domain` <- `application` <- `infrastructure` | `presentation` <- `main`.
- `infrastructure` and `presentation` never import each other. Only `main` creates concrete classes.
- ESLint enforces this in `eslint.config.js`. Fix the import, don't disable the rule.
- `client` and `server` share no code. The `Todo` type and title limit are duplicated on purpose: when the API contract changes, update both.
- Business rules belong in `domain`. The server is the authority; client checks are only for convenience.

## Conventions

- Relative imports include the `.ts` or `.tsx` extension. Node runs the server's TypeScript directly, so only use erasable syntax (no enums or parameter properties).
- TypeScript stays on 6.0 until `typescript-eslint` supports 7.
- Storage is in memory by design. Don't add a database.
