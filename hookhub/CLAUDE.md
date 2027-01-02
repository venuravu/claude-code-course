# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

Uses npm (`package-lock.json`). Run from this directory; the git root is its parent.

```bash
npm run dev        # dev server at http://localhost:3000
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint, whole project
npx eslint src/app/page.tsx   # lint a single file
npx tsc --noEmit   # type check
```

No test framework is configured.

## Architecture

HookHub is a one-page site listing open source Claude Code hooks (spec: `docs/spec.md`). Stack: Next.js 16 App Router, React 19, TypeScript (strict), Tailwind CSS v4. There is one static route (`src/app/page.tsx`) and one root layout (`src/app/layout.tsx`); `@/*` resolves to `src/`.

Hooks are entries in the typed file `src/data/hooks.ts`, rendered in file order by `src/components/hook-grid.tsx` and `hook-card.tsx`. To add a hook, edit only the data file.

### Rendering and caching

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, which change the App Router defaults:

- Data fetching is dynamic unless cached explicitly with `"use cache"` (plus `cacheLife` / `cacheTag`) at page, component, or function level. Dynamic content streams into a prerendered static shell.
- Do not export the `runtime` route segment config; it is unsupported with Cache Components.
- Routes are hidden with React `<Activity>` on client navigation rather than unmounted, so component state (open dialogs, form inputs) persists when navigating back.
- Links prefetch only a per-route App Shell by default. Use `<Link prefetch={true}>` to also prefetch content that depends on `params` or `searchParams`.

Relevant guides, under `node_modules/next/dist/docs/app/`: `getting-started/caching.md`, `guides/migrating-to-cache-components.md`, `guides/preserving-ui-state.md`, `guides/optimizing-prefetching.md`. Prerender errors are explained in `node_modules/next/dist/docs/messages/blocking-prerender-*.md`.

### Styling

- Tailwind runs through the `@tailwindcss/turbopack` loader, set in `turbopack.rules` in `next.config.ts`. There is no PostCSS config.
- There is no `tailwind.config`; theme tokens are defined in `src/app/globals.css` under `@theme inline`, backed by CSS variables. Dark mode follows `prefers-color-scheme`.
- Geist fonts are loaded in `src/app/layout.tsx` and exposed as `font-sans` / `font-mono`. `body` in `globals.css` uses Geist Sans, falling back to Arial.
