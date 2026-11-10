<script lang="ts" setup>
  import { useRoute } from "vue-router";
  import { features } from "~/utils/features";
  import Header from "~/components/Header.vue";
  import Footer from "~/components/Footer.vue";
  import Breadcrumb from "~/components/Breadcrumb.vue";

  const route = useRoute();

  const direction = ref<"forward" | "backward">("forward");

  watch(
    () => route.params.id,
    (newId, oldId) => {
      const newIndex = features.findIndex((f) => f.id === newId);
      const oldIndex = features.findIndex((f) => f.id === oldId);

      direction.value = newIndex > oldIndex ? "forward" : "backward";
    },
  );
</script>

<template>
  <div class="layout">
    <Header />
    <main id="main-content" class="layout__main" tabindex="-1">
      <Breadcrumb class="layout__breadcrumb" />
      <Transition :name="`feature-${direction}`" mode="out-in" appear>
        <div :key="$route.fullPath" class="layout__page">
          <slot />
        </div>
      </Transition>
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
      margin-top: $header-height;
      margin-bottom: 2rem;
      flex: 1;
    }

    &__breadcrumb {
      @include container($default-max-width, $spacing);
    }

    &__page {
      will-change: transform, opacity;
    }
  }

  .feature-backward-enter-active,
  .feature-backward-leave-active,
  .feature-forward-enter-active,
  .feature-forward-leave-active {
    transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .feature-backward-enter-from,
  .feature-forward-leave-to {
    transform: translateX(-40px);
    opacity: 0;
  }

  .feature-backward-leave-to,
  .feature-forward-enter-from {
    transform: translateX(40px);
    opacity: 0;
  }
</style>
