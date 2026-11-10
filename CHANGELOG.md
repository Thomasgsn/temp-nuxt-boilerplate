# Changelog

All notable changes to this boilerplate are listed here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

### Fixed

### Changed

## [1.0.3] - 2026-11-05

## [1.0.2] - 2026-03-23 - Fully customizable components

### Added

#### Components

- Add a slider component. It's used to select a value from a range.
- Add a tooltip component. It's used to display a message when the user hovers over an element.
- Add a accordion component. It's used to display a list of items that can be collapsed or expanded.

### Fixed

#### Commit checks

- Stop the pre-commit hook when lint-staged fails instead of continuing to the type check.
- Fix the BaseModal portal import so TypeScript resolves the existing enum.

### Changed

#### Changelog source

- Move release content from app/utils/changelog.ts to CHANGELOG.md as the single source of truth.
- Read the Markdown changelog directly on the changelog page through a parser, without adding a Markdown dependency.
- Sort releases by date and render changes even when a release has no added features.
- Remove duplicate release anchor IDs from the changelog page.

#### Language saved in localStorage

- The language is now correctly saved in localStorage.

## [1.0.1] - 2026-03-20 - State management

Written by Thomas.

### Added

#### Pinia was added

- Add Pinia store. Pinia is a state management library for Vue.js. It's used to manage the application's state.

#### Date formatted to selected language

- Adapt formatDate and formatRelativeDate to selected Language.

### Changed

#### Mixins and variables are available directly

- You don't need to import mixins and variables anymore. They are available directly in the components.

### Fixed

#### Flash during loading the page

- The theme was not applied correctly.

## [1.0.0] - 2026-03-02 - Initial Release

### Added

#### Components

- Add BaseButton with configurable variants, sizes, colors, icons and hover effects, supporting buttons, links and NuxtLink.
- Add BaseModal with configurable positioning and overlays, Escape key handling and background scroll locking.
- Add BaseToast with success, error, warning and info notifications, configurable duration, dismiss buttons and four screen positions.
- Add BaseForm to build forms from a typed configuration, with field validators, error messages, responsive rows and named slots.
- Add input, textarea, select and file fields with model bindings. File selection includes a maximum file size check.
- Add Breadcrumb with links derived from the current route and a configurable separator.
- Add default Header and Footer components.
- Add formatDate.ts and formatRelativeDate.ts to format dates and relative dates.

#### Composables

- Add useApi with reactive data, loading and error states, response transformation, manual execution and a configurable API base URL.
- Add useBreakpoint with reactive viewport width and named breakpoints matching the SCSS definitions.
- Add useClipboard with copy feedback and automatic feedback reset.
- Add useModal with open, close and toggle helpers.
- Add usePagination with reactive page navigation, page bounds and a reset when the source list changes.
- Add useScroll with scroll position detection and scroll progress updated through requestAnimationFrame.
- Add useSeo for page titles, descriptions, Open Graph metadata and Twitter cards.
- Add useToast to create and dismiss notifications.

#### Themes and translations

- Add light, dark and system theme modes with a theme selector, saved preferences and synchronization with system theme changes.
- Add a client plugin to initialize the theme store.
- Add English, French, German, Spanish and Italian locale files and a language selector.

#### Pages and layouts

- Add a feature catalog and individual feature pages with code examples, theme-specific images and previous/next navigation.
- Add default, empty and feature layouts, a contact page and a custom error page with home and contact actions.
- Add a changelog page with release dates, grouped entries and shareable release links.

#### SCSS utilities

- Add container, breakpoint, multiline text overflow and screen reader mixins.
- Add strip-unit and text-contrast functions.
- Add shared theme, breakpoint and z-index variables, element resets, print styles and component styles.

#### Developer tooling

- Add ESLint, Stylelint and Prettier configurations with check and autofix scripts.
- Add Husky and lint-staged to lint and format staged files before commits, followed by a project type check.
- Add the typecheck script and vue-tsc development dependency.
- Add GitHub Actions workflows for linting and type checking on pushes and pull requests to main and develop.
- Add a Node.js version file, an environment example, contribution guidelines and agent instructions.
- Add Nuxt Image dependencies.

- Add TypeScript support to the project.
- Add SCSS support to the project.
- Add Iconify support to the project.
