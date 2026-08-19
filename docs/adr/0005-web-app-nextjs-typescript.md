# 5. Web app: Next.js + TypeScript

## Status

Accepted

## Context

The product is a web application (ADR 0004 places it at `apps/web`). We need a framework and language for it. The team wants a well-supported React framework with first-class TypeScript support and a batteries-included developer experience.

## Decision

Build `apps/web` with **Next.js** and **TypeScript**.

## Consequences

- `apps/web` is a Next.js application authored in TypeScript (`.ts`/`.tsx`), with `strict` type-checking enabled.
- Shared, framework-agnostic business logic should live in `packages/` (ADR 0004) rather than inside the Next.js app, so it can be unit-tested independently and held to the coverage standard (ADR 0007).
- Next.js conventions (routing, build, dev server) define the app's `dev`, `build`, and `start` scripts.
