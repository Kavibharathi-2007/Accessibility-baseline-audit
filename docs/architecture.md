# Repository Architecture

## Goal
Keep the browser client, API server, documentation, and tests in clearly separated areas so each can evolve and be checked independently.

## Components
- `client/`: Vite-powered browser application and static assets.
- `server/`: Express API entry point and server tests.
- `docs/`: audit evidence, methodology, and architecture notes.
- `tests/`: cross-component test planning and future end-to-end checks.

## Request flow
```text
Browser
  |
  v
Vite client (client/)
  |
  | HTTP request
  v
Express API (server/)
  |
  v
JSON response
```

## Design principles
- Keep UI rendering out of API route handlers.
- Validate incoming data at the server boundary.
- Keep audit evidence in `docs/` and avoid mixing it with application code.
- Add automated tests for repeatable behaviour; retain manual accessibility checks.
- Keep environment-specific values out of source control.

## Future improvements
- Add shared linting and formatting configuration.
- Add component and API integration tests.
- Add CI workflow for tests and build.
- Add accessibility automation (for example, axe) and manual test evidence.
