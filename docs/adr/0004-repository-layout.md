# 4. Repository layout: apps/ and packages/

## Status

Accepted

## Context

With a monorepo (ADR 0001), we need a predictable directory convention so that applications and shared libraries have obvious homes and the npm workspaces globs stay simple.

## Decision

Use two top-level workspace directories:

- **`apps/`** — deployable applications. The web application lives at **`apps/web`**.
- **`packages/`** — shared libraries consumed by one or more apps (e.g. domain/business logic, shared types, UI primitives).

The root `package.json` declares workspaces as `apps/*` and `packages/*`.

## Consequences

- New applications go under `apps/<name>`; new shared libraries go under `packages/<name>`.
- Business logic that must be independently unit-tested (see ADR 0006 and the coverage standard in ADR 0007) is well-suited to living in `packages/` where it can be tested in isolation from the Next.js app.
- The layout is conventional and readable to both humans and the factory, keeping workspace configuration minimal.
