<script lang="ts" setup>
  import { useRoute } from "vue-router";
  import { features } from "~/utils/features";
  import { Routes } from "~/types/enums/Routes";
  import BaseButton from "~/components/base/BaseButton.vue";

  const BLOCK = "feature";

  const route = useRoute();
  const { t } = useI18n();

  const feature = computed(() => {
    const matchedFeature = features.find(({ id }) => id === route.params.id);

    if (!matchedFeature) {
      throw new Error("Feature not found");
    }

    return matchedFeature;
  });
  const featureIndex = computed(() => features.findIndex(({ id }) => id === route.params.id));
  const nextFeature = computed(() => features[featureIndex.value + 1]);
  const prevFeature = computed(() => features[featureIndex.value - 1]);

  definePageMeta({
    layout: "features",
  });

  const splitText = (text: string) => text.split("\n");
</script>

<template>
  <section :class="BLOCK">
    <h2 :class="`${BLOCK}__title`">{{ feature.name }}</h2>
    <p v-for="text in splitText(feature.description)" :key="text" :class="`${BLOCK}__description`">
      {{ text }}
    </p>
    <div :class="`${BLOCK}__code-example-wrapper`">
      <div :class="`${BLOCK}__code-example-header`">
        <p>{{ t("code_example") }}</p>
        <BaseCopyButton
          :text="feature.codeExemple"
          :label="t('index.copy_command', { step: feature.name })"
        />
      </div>
      <div :class="`${BLOCK}__code-wrapper`">
        <code :class="`${BLOCK}__code`">
          <span v-for="text in splitText(feature.codeExemple)" :key="text">{{ text }}<br /></span>
        </code>
      </div>
    </div>
    <div :class="`${BLOCK}__buttons-wrapper`">
      <BaseButton
        v-if="prevFeature"
        :class="`${BLOCK}__prev-button`"
        :label="prevFeature.name"
        :to="`${Routes.features}/${prevFeature.id}`"
        border-width="1px"
        color="var(--base-text-color)"
        icon="heroicons:arrow-left-20-solid"
        tag="NuxtLink"
        variant="outline"
      />
      <div v-else aria-label="hidden"></div>
      <BaseButton
        v-if="nextFeature"
        :class="`${BLOCK}__next-button`"
        :label="nextFeature.name"
        :to="`${Routes.features}/${nextFeature.id}`"
        border-width="1px"
        color="var(--base-text-color)"
        icon="heroicons:arrow-right-20-solid"
        icon-position="right"
        tag="NuxtLink"
        variant="outline"
      />
      <div v-else aria-label="hidden"></div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
  .feature {
    @include container($default-max-width, 1.5rem);

    &__title {
      margin-bottom: 1rem;
      font-size: clamp(2.25rem, 5vw, 3rem);
      font-weight: 600;
      letter-spacing: -0.025em;
    }

    &__description {
      margin-bottom: 0.75rem;
      font-size: 0.875rem;
      line-height: 1.75;
      color: var(--muted-foreground);
    }

    &__code-example-wrapper {
      overflow: hidden;
      margin-top: 2rem;
      border-radius: 0.75rem;
      background: var(--card);
      box-shadow: 0 0 0 1px var(--border);
    }

    &__code-example-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      padding: 0.5rem 0.75rem;
      border-bottom: 1px solid var(--border);
      font-size: 0.75rem;
      font-weight: 500;
      color: var(--muted-foreground);
    }

    &__code-wrapper {
      overflow-x: auto;
      padding: 1.5rem;
      font:
        0.8125rem/1.75 "Geist Mono",
        monospace;
      white-space: pre;
    }

    &__code {
      font-family: inherit;
    }

    &__buttons-wrapper {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 1rem;
      margin-top: 3rem;
    }
  }
</style>
