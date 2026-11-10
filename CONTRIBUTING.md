# Contributing

Thank you for taking the time to contribute to this Nuxt template.

## Before you start

- Check the existing issues and pull requests to avoid duplicate work.
- Open an issue before making a large change so the approach can be discussed.
- Keep each contribution focused on a single feature, fix, or improvement.

## Local setup

1. Fork the repository and clone your fork.
2. Install the Node.js version declared in `.nvmrc`.
3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Project guidelines

- Use Vue 3 Composition API with `<script setup lang="ts">`.
- Preserve Nuxt auto-imports and keep browser-only APIs SSR-safe.
- Prefer precise TypeScript types and avoid `any`.
- Reuse existing components, composables, and SCSS tokens where possible.
- Add user-facing text to every locale file.
- Keep changes scoped and do not include unrelated formatting or refactors.

More detailed development conventions are available in [`AGENTS.md`](AGENTS.md).

### Accessibility

- Keep tap targets at least 44px, using an invisible hit area if the visible control is smaller.
- Support the keyboard. Menus and tabs need arrow keys, and Escape closes overlays.
- Give icon-only buttons an `aria-label`.
- Prefer native elements, such as a real `<button>` or `<input>`, over rebuilt ones.

### Writing style

Site copy, descriptions, and hints should read plainly.

- No em dashes.
- No "Label: text" phrasing in sentences.
- Avoid marketing words like seamless, effortless, or elevate.

### Branches

`main` is always releasable and only changes through pull requests. Work happens on a
short-lived branch cut from the latest `main`, one branch per change, deleted once it merges.

Name the branch after the change and the component it touches:

| Change              | Branch                                                     |
| ------------------- | ---------------------------------------------------------- |
| New component       | `feat/<slug>`, such as `feat/color-picker`                 |
| Improve a component | `feat/<slug>-<what>`, such as `feat/avatar-sizes`          |
| Bug fix             | `fix/<slug>-<what>`, such as `fix/tooltip-scroll-position` |
| Docs or site copy   | `docs/<what>`                                              |
| Tooling, CI, deps   | `chore/<what>`                                             |

```bash
git switch main && git pull
git switch -c fix/..
# work, commit
git push -u origin fix/..
```

Rebase on `main` instead of merging it in, so the history stays a straight line:
`git fetch && git rebase origin/main`.

## Validation

Before opening a pull request, run:

```bash
npm run lint
npm run typecheck
```

Also run `npm run build` when changing Nuxt configuration, routes, plugins, SSR-sensitive code, i18n, page data, or global styles.

## Commits and pull requests

- Use conventional commits, such as `feat: add component` or `fix: tooltip position on scroll`. Put the component in the subject so the history reads per component.
- Keep each pull request focused on one change, and one component where possible.
- Add a line under `## [Unreleased]` in `CHANGELOG.md`, in the Added, Changed, Fixed, or Removed group. Mark a change to a component's props or behavior that breaks existing copies with **Breaking**.
- Include a short description and a screenshot or recording for visual changes.
- Make sure `npm run lint` and `npm run typecheck` pass.
- Pull requests are squash merged, so the pull request title becomes the commit on `main`. Write it as a conventional commit.

By contributing, you agree that your contributions will be licensed under the [MIT License](LICENSE).
