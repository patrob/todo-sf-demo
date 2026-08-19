# todo-sf-demo

**From To-Do to Done.**

The newest, coolest todo app — it does all the todo things and gets you from _to-do_ to _done_ without the fuss.

## About this repo

This repository starts life as **documentation only**. There is no application code here yet — on purpose.

It's a demo target for an autonomous "software factory": an agent system that reads the GitHub issues in this repo and writes the actual application from scratch, one shippable slice at a time. The README, the [Architecture Decision Records](docs/adr/), and the issues are the full specification the factory builds against.

If you're reading this before the factory has run, the `apps/` and `packages/` directories described below don't exist yet. They're the target state.

## What it will be

A web-based todo application: create todos, see your list, mark things done, delete what you don't need. Simple, fast, well-tested.

## Architecture at a glance

- **Monorepo** managed with **npm workspaces**
- **Node.js 24**
- **`apps/web`** — the Next.js + TypeScript web app
- **`packages/`** — shared libraries used across apps
- **Vitest** for unit tests, **Playwright** for end-to-end, **V8** for coverage
- **100% test coverage on all business logic**, from day one

See [docs/adr/](docs/adr/) for the full reasoning behind each of these.

## How to run it (target state)

Once the factory has scaffolded the project:

```bash
npm install          # install workspace dependencies
npm run dev          # start the web app in development
npm test             # run unit tests (Vitest)
npm run test:e2e     # run end-to-end tests (Playwright)
npm run coverage     # coverage report (V8)
```

## Status

Docs-only. The build is issue-driven — check the [open issues](https://github.com/patrob/todo-sf-demo/issues) to see what the factory is building next.
