# 3. Package manager: npm

## Status

Accepted

## Context

A monorepo using npm workspaces (ADR 0001) still leaves the package manager as an explicit choice. Mixing package managers in one repo produces conflicting lockfiles and inconsistent installs, so the decision should be stated plainly.

## Decision

Use **npm** as the sole package manager. The repo commits a single `package-lock.json` at the root.

## Consequences

- No `yarn.lock` or `pnpm-lock.yaml` in the repo; CI and the factory install with `npm ci`.
- npm ships with Node.js 24 (ADR 0002), so there is no extra tool to install.
- All install/run/scripts documentation uses `npm` commands.
