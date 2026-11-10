# AGENTS.md

Guidelines for AI agents and automation working on this Nuxt project.

## Project Overview

This repository is a production-oriented Nuxt 4 using Vue 3, TypeScript, Pinia, i18n, SCSS and Nuxt Icon.

## Stack

- Nuxt 4 with `app/` as the application source directory.
- Vue 3 with Composition API and `<script setup lang="ts">`.
- TypeScript.
- Pinia via `@pinia/nuxt`.
- i18n via `@nuxtjs/i18n`.
- Icons via `@nuxt/icon` with local Iconify collections.
- SCSS with global shared variables, mixins and utilities injected through Vite.

## Useful Commands

Run these from the repository root.

```bash
npm install
npm run dev
npm run lint
npm run typecheck
npm run build
npm run preview
```

Lint subcommands:

```bash
npm run eslint
npm run stylelint
npm run prettier
npm run lint:fix
```

## Directory Conventions

- `app/pages/`: route files. Keep page logic thin and delegate reusable behavior to composables/components.
- `app/layouts/`: Nuxt layouts.
- `app/components/base/`: generic reusable primitives.
- `app/components/fields/`: form field components.
- `app/components/modals/`, `app/components/sliders/`, `app/components/accordions/`: specialized reusable UI groups.
- `app/composables/`: Nuxt auto-imported composables. Keep them SSR-safe by default.
  - `useToast` — global toast notifications (`success`, `error`, `warning`, `info`). `<BaseToast />` is mounted in `app.vue`.
  - `useBreakpoint` — reactive viewport width with named flags (`isXl`, `isM`, …) mirroring SCSS breakpoints.
  - `useApi` — `$fetch` wrapper with reactive `data / error / pending` and optional `transform`.
  - `usePagination` — client-side pagination over a reactive list (`paginated`, `page`, `pages`, `next`, `prev`, `goTo`).
  - `useClipboard` — clipboard write with `copied` feedback.
  - `useSeo` — page-level SEO via `useSeoMeta`.
- `app/stores/`: Pinia stores.
- `app/plugins/`: Nuxt plugins. Use `.client.ts` or `.server.ts` when code is environment-specific.
- `app/types/`: shared TypeScript types.
- `app/utils/`: framework-agnostic helpers and static data.
- `app/assets/style/`: SCSS entrypoint, variables, mixins, resets, customs and utilities.
- `locales/`: i18n message files.

## Nuxt Rules

- Preserve Nuxt auto-imports. Do not add unnecessary imports for auto-imported Nuxt APIs.
- Do not access browser-only APIs during SSR. Guard `window`, `document`, `navigator`, `localStorage` and similar APIs with `import.meta.client`, `process.client`, `onMounted`, or a client-only plugin.
- Use `.client.ts` for plugins that rely on the browser.
- Use `.server.ts` only for server-only behavior.
- Keep `runtimeConfig` secrets private. Only expose values under `runtimeConfig.public` when they are safe for the browser.
- Prefer `useFetch`/`useAsyncData` with stable keys and deterministic server/client behavior.
- Avoid hydration mismatches: do not render client-only values before mount unless a stable fallback is used.
- Keep `nuxt.config.ts` focused on configuration. Avoid complex runtime logic there.

## TypeScript Rules

- Prefer explicit shared types in `app/types/` for data used across multiple files.
- Avoid `any`. Use `unknown`, generics or precise interfaces when possible.
- Keep component props typed with `withDefaults(defineProps<...>(), ...)` when defaults are needed.
- Do not weaken types just to silence errors. Fix the source of the mismatch.

## Vue Component Rules

- Use `<script setup lang="ts">`.
- Keep components focused and reusable.
- Use computed values for derived state.
- Emit typed events when a component exposes events.
- Keep accessibility in mind: labels, `aria-*`, keyboard behavior and semantic HTML matter.
- Use existing base components before creating new one-off UI.

## SCSS Rules

- Use the shared SCSS layer in `app/assets/style/lib`.
- Prefer CSS custom properties and shared SCSS variables over hard-coded repeated values.
- Keep new colors, spacing, radii, shadows and timings aligned with existing tokens.
- Do not create one-off utility classes when a generic utility or component prop already covers the need.
- Scoped component styles are preferred for component-specific styling.
- Global styles belong in the SCSS library only when they are truly reusable.

## Data And Content

- Changelog content lives only in `CHANGELOG.md`; `/changelog` reads it through `app/utils/parseChangelog.ts`.
- Use `## [version] - YYYY-MM-DD - Release title`, `### Added/Changed/Fixed`, optional `#### Item title`, and bullet lists. Preserve existing `<!-- change-ID -->` anchors for shared links; credit authors with `Written by Name.`.
- Feature data lives in `app/utils/features.ts` and must stay compatible with `app/types/Feature.ts`.
- i18n-visible text should be added to all locale files when it is part of the UI.

## Validation Before Finishing

For code changes, run at least:

```bash
npm run lint
npm run typecheck
```

Run `npm run build` when changing Nuxt config, routing, plugins, SSR-sensitive code, i18n, data used by pages, or global styles.

If a command cannot be run, mention it clearly in the final response.

## Change Discipline

- Keep changes scoped to the user request.
- Do not remove user work or unrelated files.
- Do not rewrite architecture unless it materially improves maintainability.
- Do not add dependencies without a clear reason.
- Do not hide warnings by disabling rules unless the rule is wrong for this project.
- Prefer fixing root causes over masking symptoms.
- Add comments only when they explain a non-obvious technical decision.
