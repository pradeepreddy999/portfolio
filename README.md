# Portfolio

Personal portfolio site for Pradeep Palavalli — Software Engineer.

Built with [TanStack Start](https://tanstack.com/start), React 19, Tailwind CSS v4, and shadcn/ui. Deployed as a static site to GitHub Pages via `.github/workflows/deploy.yml`.

## Getting Started

Uses [Bun](https://bun.com) as the package manager and runtime (version pinned in `package.json`).

```bash
bun install
bun dev
```

> Use `bun run build`, with `run`. Plain `bun build` starts Bun's own bundler instead of this project's Vite build.

## Building for Production

```bash
bun run build
bun run preview
```

The GitHub Pages deploy only uploads `dist/client` — the site must keep working as a **fully static** bundle (no server-only features like server functions that require a Node runtime). `public/.nojekyll` is required so GitHub Pages skips Jekyll processing (the build emits underscore-prefixed asset files that Jekyll ignores by default).

## Testing

```bash
bun test
```

Uses [Bun's test runner](https://bun.com/docs/test) with Testing Library and happy-dom (set up in `bunfig.toml`).

## Linting & Formatting

```bash
bun run lint
bun run format
bun run check
```

Eslint is configured via [tanstack/eslint-config](https://tanstack.com/config/latest/docs/eslint); formatting via Prettier.

## Routing

Uses [TanStack Router](https://tanstack.com/router) file-based routing — routes live in `src/routes`. `src/routeTree.gen.ts` is regenerated automatically by `bun dev` and `bun run build`.

## Content

Project and blog content live in `src/lib/data.ts` and `src/lib/blog.ts` as plain TypeScript arrays — edit these directly to add/update entries.
