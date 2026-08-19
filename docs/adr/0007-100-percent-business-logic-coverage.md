# 7. 100% test coverage on business logic, from day one

## Status

Accepted

## Context

Test coverage that is "added later" rarely arrives. To keep the codebase trustworthy as the factory builds it slice by slice, the coverage bar must exist from the first scaffolding commit and be enforced mechanically, not treated as an aspiration.

## Decision

Maintain **100% test coverage on all business logic**, starting from the initial scaffold. This is a hard gate, not a goal.

"Business logic" means the code that decides what the app does: domain rules, state transitions, validation, data transformation, and similar — typically the code in `packages/` and non-trivial logic in the app. It explicitly does **not** mandate 100% coverage of incidental presentation code (JSX markup, styling, framework glue, generated files), where full coverage adds little signal.

## Consequences

- Vitest is configured with V8 coverage thresholds set to 100% for the code paths designated as business logic; a shortfall fails the test run (and therefore CI and the factory's check gate).
- To keep the boundary honest, business logic is factored into testable units (favoring `packages/` per ADR 0004) rather than buried inside React components.
- Presentation/UI code is covered by e2e tests (Playwright) and by unit tests where practical, but is not held to the 100% line-coverage bar.
- This standard is intended to be mirrored into the software factory's **constitution** so the factory enforces it on every issue it builds.
