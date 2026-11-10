<script lang="ts" setup>
  import { faq } from "~/utils/faq";
  import { useI18n } from "vue-i18n";

  const BLOCK = "question";

  const { t } = useI18n();
</script>

<template>
  <section :class="BLOCK">
    <BaseAccordion
      v-for="question in faq"
      :key="question.question"
      name="faq"
      icon="heroicons:chevron-right-20-solid"
      icon-animation="rotate-90"
      summary-padding="12px 0"
      :class="`${BLOCK}__details`"
    >
      <template #summary>
        <span :class="`${BLOCK}__summary`">
          {{ t(question.question) }}
        </span>
      </template>
      <template #content>
        <p :class="`${BLOCK}__content`">
          {{ t(question.answer) }}
        </p>
      </template>
    </BaseAccordion>
  </section>
</template>

<style lang="scss" scoped>
  .question {
    &__details {
      border-bottom: 1px solid var(--border);
    }

    &__content {
      padding: 0 0 1rem;
      font-size: 0.875rem;
      color: var(--base-accent-text-color);
      line-height: 1.5;
    }
  }
</style>
