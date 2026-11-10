<script setup lang="ts">
  import type { ThemeMode } from "~/types/Theme";
  import { useThemeStore } from "~/stores/theme";

  const { t } = useI18n();
  const theme = useThemeStore();
  const options = computed(() => [
    { value: "light", label: t("light") },
    { value: "dark", label: t("dark") },
    { value: "system", label: t("system") },
  ]);
  function setMode(value: string) {
    if (["light", "dark", "system"].includes(value)) theme.setMode(value as ThemeMode);
  }
</script>

<template>
  <BaseSelectMenu
    class="theme-toggle"
    :model-value="theme.mode"
    :options="options"
    :label="t('selectTheme')"
    @update:model-value="setMode"
  />
</template>
