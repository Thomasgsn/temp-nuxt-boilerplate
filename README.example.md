# Customization Checklist

Before publishing this README, replace every placeholder:

- `{PROJECT_NAME}`
- `{PROJECT_DESCRIPTION}`
- `{PROJECT_VALUE_PROPOSITION}`
- `{PROJECT_SLUG}`
- `{GIT_REPOSITORY_URL}`
- `{GIT_REPOSITORY_SSH}`
- `{FEATURE_1}`, `{FEATURE_2}`, `{FEATURE_3}`

# {PROJECT_NAME}

> {PROJECT_DESCRIPTION}

{PROJECT_NAME} is a Nuxt 4 application built with Vue 3, TypeScript, Pinia, i18n, SCSS and Nuxt Icon.

## Table Of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Requirements](#requirements)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [Available Scripts](#available-scripts)
- [Project Structure](#project-structure)
- [Quality Checks](#quality-checks)
- [Deployment](#deployment)

## Overview

{PROJECT_NAME} provides {PROJECT_VALUE_PROPOSITION}.

Main features:

- {FEATURE_1}
- {FEATURE_2}
- {FEATURE_3}

Repository: [{GIT_REPOSITORY_URL}]({GIT_REPOSITORY_URL})

## Tech Stack

- [Nuxt 4](https://nuxt.com/) with the `app/` directory structure
- [Vue 3](https://vuejs.org/) with Composition API and `<script setup lang="ts">`
- [TypeScript](https://www.typescriptlang.org/)
- [Pinia](https://pinia.vuejs.org/) via `@pinia/nuxt`
- [Nuxt i18n](https://i18n.nuxtjs.org/) via `@nuxtjs/i18n`
- [Nuxt Icon](https://nuxt.com/modules/icon) with local Iconify collections
- [Nuxt Image](https://image.nuxt.com/)
- SCSS with shared variables, mixins, resets and utilities

## Requirements

- Node.js `24` or compatible with the version defined in `.nvmrc`
- npm

Use the expected Node.js version before installing dependencies:

```bash
nvm use
```

## Getting Started

Clone the repository, install dependencies and start the development server:

```bash
git clone {GIT_REPOSITORY_SSH}
cd {PROJECT_SLUG}
cp .env.example .env
npm install
npm run dev
```

The local application is available at:

```text
http://localhost:3000
```

## Environment Variables

Copy `.env.example` to `.env` and update the values for your environment.

| Variable  | Scope  | Description                     |
| --------- | ------ | ------------------------------- |
| `API_URL` | Public | Base URL used for API requests. |

Public variables are exposed to the browser through `runtimeConfig.public`.

## Available Scripts

| Command                 | Description                                              |
| ----------------------- | -------------------------------------------------------- |
| `npm run reinstall`     | Clear nuxt auto-created file and reinstall dependencies. |
| `npm run dev`           | Start the local Nuxt development server.                 |
| `npm run dev:debug`     | Start the development server with Nuxt debug logs.       |
| `npm run build`         | Build the application for production.                    |
| `npm run generate`      | Generate the static version of the application.          |
| `npm run preview`       | Preview the production build locally.                    |
| `npm run lint`          | Run ESLint, Stylelint and Prettier checks.               |
| `npm run lint:fix`      | Auto-fix ESLint, Stylelint and Prettier issues.          |
| `npm run eslint`        | Run ESLint checks.                                       |
| `npm run eslint:fix`    | Run ESLint and apply automatic fixes.                    |
| `npm run stylelint`     | Run Stylelint checks on CSS, SCSS and Vue files.         |
| `npm run stylelint:fix` | Run Stylelint and apply automatic fixes.                 |
| `npm run prettier`      | Check formatting with Prettier.                          |
| `npm run prettier:fix`  | Format files with Prettier.                              |

## Project Structure

```text
├── app/
│   ├── assets/              Fonts, icons and global SCSS.
│   ├── components /         Reusable Vue components.
│   ├── composables/         Auto-imported Nuxt composables.
│   ├── layouts/             Page layouts.
│   ├── middlewares/         Route middleware.
│   ├── pages/               File-based routes.
│   ├── plugins/             Nuxt plugins.
│   ├── stores/              Pinia stores.
│   ├── types/               Shared TypeScript types.
│   ├── utils/               Framework-agnostic helpers and static data.
├── locales/                 i18n messages.
├── public/                  Static public assets.
```

## Quality Checks

Run the checks before opening a pull request:

```bash
npm run lint
npm run build
```

When changing Nuxt configuration, routing, plugins, SSR-sensitive code, i18n, page data or global styles, always run a production build.

## Deployment

The project is configured for static output through Nitro.

```bash
npm run generate
```

## Setting up .husky

[husky config git](#)
