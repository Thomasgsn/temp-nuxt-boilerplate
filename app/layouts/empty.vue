<script setup lang="ts"></script>

<template>
  <div class="layout">
    <main id="main-content" class="layout__main" tabindex="-1">
      <div :key="$route.fullPath" class="layout__page">
        <slot />
      </div>
    </main>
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
