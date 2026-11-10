<script lang="ts" setup>
  import { Routes } from "~/types/enums/Routes";
  import { features } from "~/utils/features";
  import { useThemeStore } from "~/stores/theme";
  import type { SliderItem } from "~/types/components/Slider";

  const themeStore = useThemeStore();
  const { isDark } = storeToRefs(themeStore);

  const items = computed<SliderItem[]>(() =>
    features.map((feature) => ({
      id: feature.id,
      image: isDark.value ? feature.imageDark : feature.image,
      alt: feature.name,
      title: feature.name,
      description: feature.description,
      ctaText: "See",
      link: `${Routes.features}/${feature.id}`,
    })),
  );
</script>

<template>
  <BaseSlider
    class="features-slider"
    :items="items"
    arrow-background-color="var(--base-border-color)"
    arrow-class="features-slider__arrow"
    arrow-text-color="var(--base-bg-color)"
    left-padding
    right-padding
    shuffle
    whole-card-link
  >
    <template #preview="{ item }">
      <pre
        class="features-slider__preview"
        aria-hidden="true"
      ><code>{{ features.find(feature => feature.id === item.id)?.codeExemple }}</code></pre>
    </template>
  </BaseSlider>
</template>

<style lang="scss" scoped>
  .features-slider__preview {
    display: flex;
    align-items: center;
    height: 13rem;
    padding: 1.5rem;
    overflow: hidden;
    border-bottom: 1px solid var(--border);
    background: var(--background);
    color: var(--muted-foreground);
    font:
      0.75rem/1.75 "Geist Mono",
      monospace;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  :deep(.features-slider__arrow) {
    border-radius: var(--radius-control);
  }
</style>
