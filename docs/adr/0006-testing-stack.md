# 6. Testing stack: Vitest, Playwright, V8 coverage

## Status

Accepted

## Context

We need unit testing, end-to-end testing, and coverage measurement chosen up front so the factory wires them in during scaffolding and every subsequent story ships with tests. The stack should fit a Vite/TypeScript-friendly, Next.js-based project.

## Decision

- **Vitest** for unit and integration tests.
- **Playwright** for end-to-end (browser) tests.
- **V8** as the coverage provider (Vitest's `coverage.provider: 'v8'`).

## Consequences

- Unit tests run with `npm test`; e2e tests run with a separate script (e.g. `npm run test:e2e`); coverage runs via `npm run coverage`.
- Vitest is configured to collect coverage using the V8 provider.
- The coverage standard in ADR 0007 is enforced against Vitest/V8 output.
- Playwright is scoped to end-to-end user flows; business-logic correctness is covered by Vitest unit tests.
