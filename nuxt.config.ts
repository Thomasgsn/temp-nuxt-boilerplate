// https://nuxt.com/docs/api/configuration/nuxt-config
import { process } from "std-env";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  experimental: {
    appManifest: false,
  },
  devtools: {
    enabled: true,
  },
  css: ["~/assets/styles/main.scss"],
  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: '@use "~/assets/styles/resources" as *;',
        },
      },
    },
    optimizeDeps: {
      include: ["@vue/devtools-core", "@vue/devtools-kit"],
    },
  },
  ssr: true,
  app: {
    baseURL: "/",
    pageTransition: { name: "page", mode: "out-in" },
    buildAssetsDir: "/_nuxt/",
    head: {
      script: [
        {
          key: "theme-init",
          type: "text/javascript",
          textContent: `(function () {
  try {
    var mode = localStorage.getItem('theme:mode') || 'system';
    var systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var dark = (mode === 'dark') || (mode === 'system' && systemDark);
    var root = document.documentElement;
    if (dark) root.classList.add('dark');
    else root.classList.remove('dark');
    root.style.colorScheme = dark ? 'dark' : 'light';
  } catch (e) {}
})();`.trim(),
        },
      ],
    },
  },
  nitro: {
    preset: "static",
  },
  modules: ["@nuxtjs/i18n", "@pinia/nuxt", "@nuxt/icon", "@nuxt/image"],
  i18n: {
    strategy: "no_prefix",
    defaultLocale: "en",
    langDir: "../locales/",
    locales: [
      { code: "en", iso: "en-US", file: "en.json", name: "English" },
      { code: "fr", iso: "fr-FR", file: "fr.json", name: "Français" },
      { code: "es", iso: "es-ES", file: "es.json", name: "Espagñol" },
      { code: "it", iso: "it-IT", file: "it.json", name: "Italiano" },
      { code: "de", iso: "de-DE", file: "de.json", name: "Deutsch" },
    ],
    detectBrowserLanguage: {
      useCookie: false,
      redirectOn: "root",
    },
  },
  runtimeConfig: {
    public: {
      API_URL: process.env?.API_URL ?? "",
    },
  },
  icon: {
    size: "24px",
    mode: "css",
    customCollections: [
      {
        prefix: "my-icon",
        dir: "./app/assets/icons",
        recursive: true,
      },
    ],
  },
});
