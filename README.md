# react-todo-basic

A simple to-do list used to try out agentic development. React client, Express
server, TypeScript throughout. Todos live in server memory, so restarting the
server resets them to the seeded list.

## Run

Requires Node.js 24 or newer.

```powershell
.\start.ps1
```

This installs dependencies if they are missing and starts both apps. Open
<http://127.0.0.1:5173>. If PowerShell blocks the script, run
`powershell -ExecutionPolicy Bypass -File start.ps1`.

On other systems, run `npm install` and then `npm run dev`.

The API runs on port 3001 and the client on 5173. Both ports must be free.

## Check

```powershell
npm test
npm run lint
npm run typecheck
```

## Architecture

`server` and `client` are separate npm packages. They share no code, only the
HTTP API below. Each uses the same onion layers inside `src`:

| Layer | Contains | May import |
|---|---|---|
| `domain` | Types and business rules | nothing outside `domain` |
| `application` | Use cases and the interfaces they need | `domain` (and `react` in the client) |
| `infrastructure` | Implementations of those interfaces | `application`, `domain`, packages |
| `presentation` | Express routes / React components | `application`, `domain`, packages |
| `main` | Wires the layers together | everything |

ESLint enforces the import rules.

## API

| Method | Route | Body | Result |
|---|---|---|---|
| GET | `/api/todos` | | 200, list |
| POST | `/api/todos` | `title` | 201, or 400 |
| PATCH | `/api/todos/:id` | `title` and/or `completed` | 200, 400 or 404 |
| DELETE | `/api/todos/:id` | | 204 or 404 |

Titles are trimmed and must be 1 to 200 characters. Errors look like
`{ "error": "message" }`.
