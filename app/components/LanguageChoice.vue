<script setup lang="ts">
  const { locales, locale, setLocale, t } = useI18n();
  const options = computed(() =>
    locales.value.map((entry) => ({ value: entry.code, label: entry.name ?? entry.code })),
  );
  function change(value: string) {
    const match = locales.value.find((entry) => entry.code === value);
    if (!match) return;
    localStorage.setItem("language", match.code);
    setLocale(match.code);
  }
</script>

<template>
  <BaseSelectMenu
    class="language-choice"
    :model-value="locale"
    :options="options"
    :label="t('selectLanguage')"
    @update:model-value="change"
  />
</template>
