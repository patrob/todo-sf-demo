# 1. Monorepo with npm workspaces

## Status

Accepted

## Context

The project will contain a web application and one or more shared libraries. We need a repository structure that lets these share code, tooling, and dependency resolution without publishing internal packages to a registry. Options considered included a polyrepo layout, yarn workspaces, pnpm workspaces, and Turborepo/Nx.

## Decision

Use a single monorepo managed with **npm workspaces**. No additional monorepo orchestrator (Turborepo, Nx) and no alternative package manager (yarn, pnpm) — plain npm workspaces only.

## Consequences

- One `package.json` at the repo root declares the `workspaces` globs; each app and package has its own `package.json`.
- Shared libraries are consumed via workspace protocol references, resolved locally with no publish step.
- Keeps the toolchain minimal: contributors and the factory only need npm, which ships with Node.
- If cross-package task orchestration or caching becomes a bottleneck later, revisiting a dedicated orchestrator is a separate future decision, not assumed here.
