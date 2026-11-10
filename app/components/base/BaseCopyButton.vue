<script setup lang="ts">
  defineProps<{ text: string; label: string }>();
  const { copy, copied } = useClipboard();
  const { t } = useI18n();
</script>

<template>
  <BaseButton
    class="copy-button"
    variant="secondary"
    size="squared"
    :aria-label="copied ? t('copied') : label"
    :title="copied ? t('copied') : label"
    @click="copy(text)"
  >
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      aria-hidden="true"
    >
      <path v-if="copied" d="m5 12 4 4L19 6" />
      <g v-else>
        <rect x="8" y="8" width="12" height="12" rx="2" />
        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" />
      </g>
    </svg>
    <span class="sr-only" role="status">{{ copied ? t("copied") : "" }}</span>
  </BaseButton>
</template>
