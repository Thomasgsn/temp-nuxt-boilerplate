<script lang="ts" setup>
  import { useRoute } from "vue-router";
  import Header from "~/components/Header.vue";
  import Footer from "~/components/Footer.vue";
  import { appName } from "~/utils/options";

  const route = useRoute();

  useHead({
    titleTemplate: (title) => (title ? `${title} — ${appName}` : appName),
    htmlAttrs: { lang: "en" },
  });

  useSeoMeta({
    description: "",
    ogType: "website",
  });

  watch(
    () => route.params.id,
    () => {
      if (import.meta.client) window.scrollTo({ top: 0 });
    },
  );
</script>

<template>
  <div class="layout">
    <Header />
    <main id="main-content" class="layout__main" tabindex="-1">
      <div :key="$route.fullPath" class="layout__page">
        <slot />
      </div>
    </main>
    <Footer />
  </div>
</template>

<style lang="scss" scoped>
  .layout {
    display: flex;
    flex-direction: column;
    min-height: 100dvh;

    &__main {
      position: relative;
      margin-bottom: 2rem;
      flex: 1;
    }

    &__page {
      will-change: transform, opacity;
    }
  }
</style>
