export const features = [
  {
    id: "container-mixin",
    name: "Container Mixin",
    description: `Create consistent responsive layouts with a reusable SCSS mixin.
Automatically handles max-width, padding and centering.

Perfect for keeping a clean design system across your app.`,
    codeExemple: `@include container(1200px, 1rem);`,
    image: "/features/container-mixin.webp",
    imageDark: "/features/container-mixin-dark.webp",
    isEnabled: true,
  },
  {
    id: "breakpoint-mixin",
    name: "Breakpoint Mixin",
    description: `Write cleaner responsive styles with semantic breakpoints.
        
        Avoid magic numbers and keep your media queries centralized`,
    codeExemple: `@include breakpoint($breakpoint-m) {
        display: flex;
        }`,
    image: "/features/breakpoint-mixin.webp",
    imageDark: "/features/breakpoint-mixin-dark.webp",
    isEnabled: true,
  },
  {
    id: "text-multiline-mixin",
    name: "Text Multiline Mixin",
    description: `Clamp text to multiple lines with ellipsis.

Great for cards, previews, and UI consistency.`,
    codeExemple: `@include text-multiline(3);`,
    image: "/features/text-multiline-mixin.webp",
    imageDark: "/features/text-multiline-mixin-dark.webp",
    isEnabled: true,
  },
  {
    id: "screen-reader-mixin",
    name: "Screen Reader Mixin",
    description: `
Improve accessibility by hiding content visually but keeping it readable for screen readers.

Essential for inclusive UI.
    `,
    codeExemple: `@include sr-only;`,
    image: "/features/screen-reader-mixin.webp",
    imageDark: "/features/screen-reader-mixin-dark.webp",
    isEnabled: true,
  },
  {
    id: "dark-mode-toggler",
    name: "Dark Mode Toggler",
    description: `
Easily switch between light and dark themes using a centralized store.

Persist user preference and sync with system settings.
    `,
    codeExemple: `const themeStore = useThemeStore()
themeStore.toggleTheme()`,
    image: "/features/dark-mode-toggler.webp",
    imageDark: "/features/dark-mode-toggler-dark.webp",
    isEnabled: true,
  },
  {
    id: "date-formatter",
    name: "Date Formatter",
    description: `
Format dates consistently across your app with utility functions.

Supports locale-aware formatting and relative time.
    `,
    codeExemple: `formatDate(new Date(), { year: 'numeric', month: 'long' })

formatRelativeDate(new Date())`,
    image: "/features/date-formatter.webp",
    imageDark: "/features/date-formatter-dark.webp",
    isEnabled: true,
  },
  {
    id: "pinia-store",
    name: "Pinia Store",
    description: `
Modern state management using Pinia.

Simple, type-safe and modular.
    `,
    codeExemple: `export const useThemeStore = defineStore('theme', {
  state: () => ({ isDark: false }),
  actions: {
    toggleTheme() {
      this.isDark = !this.isDark
    }
  }
})`,
    image: "/features/pinia-store.webp",
    imageDark: "/features/pinia-store-dark.webp",
    icon: "my-icon:feature-7",
    isEnabled: true,
  },
  {
    id: "i18n-translation",
    name: "i18n Translation",
    description: `
Internationalize your app with vue-i18n.

Easily manage multiple languages and dynamic translations.
    `,
    codeExemple: `<script>
const { t } = useI18n()
</script>

<template>
    {{ t('home.title') }}
</template>`,
    image: "/features/i18n-translation.webp",
    imageDark: "/features/i18n-translation-dark.webp",
    isEnabled: true,
  },
  {
    id: "iconify-icon",
    name: "Iconify Icon",
    description: `
Use thousands of icons with zero hassle.

Supports custom icon sets and inline usage.
    `,
    codeExemple: `<Icon name="mdi:home" />`,
    image: "/features/iconify-icon.webp",
    imageDark: "/features/iconify-icon-dark.webp",
    isEnabled: true,
  },
  {
    id: "preconfigure-components",
    name: "Preconfigured Components",
    description: `
Ready-to-use UI components like Button, Modal, Slider.

Fully customizable and consistent with your design system.
    `,
    codeExemple: `<BaseButton label="Click me" />
<BaseSlider :items="items" />`,
    image: "/features/preconfigure-components.webp",
    imageDark: "/features/preconfigure-components-dark.webp",
    isEnabled: true,
  },
  {
    id: "text-contrast-function",
    name: "Text Contrast Function",
    description: `
Automatically choose readable text color based on background.

Improves accessibility and design consistency.
    `,
    codeExemple: `getContrastColor('#000') // returns '#fff'`,
    image: "/features/text-contrast-function.webp",
    imageDark: "/features/text-contrast-function-dark.webp",
    isEnabled: true,
  },
  {
    id: "form-component",
    name: "Form Component",
    description: `
Reusable and flexible form system.

Handles validation, inputs, and submission easily.
    `,
    codeExemple: ``,
    image: "/features/text-contrast-function.webp",
    imageDark: "/features/text-contrast-function-dark.webp",
    isEnabled: true,
  },
];
