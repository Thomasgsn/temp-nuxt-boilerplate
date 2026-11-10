<script lang="ts" setup>
  import { Portals } from "~/types/enums/Portals";
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
    <div v-for="portal in Portals" :id="portal" :key="portal" />
  </NuxtLayout>
</template>
