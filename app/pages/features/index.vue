<script lang="ts" setup>
  import { useI18n } from "vue-i18n";
  import { features } from "~/utils/features";
  import { Routes } from "~/types/enums/Routes";
  import Breadcrumb from "~/components/Breadcrumb.vue";

  const BLOCK = "features";
  const { t } = useI18n();
</script>

<template>
  <section :class="BLOCK">
    <Breadcrumb />
    <h1 :class="`${BLOCK}__title`">{{ t("features-page.all_the_included_features") }}</h1>
    <div :class="`${BLOCK}__grid`">
      <NuxtLink
        v-for="feature in features"
        :key="feature.id"
        :class="`${BLOCK}__feature`"
        :to="`${Routes.features}/${feature.id}`"
      >
        <pre
          :class="`${BLOCK}__feature-preview`"
          aria-hidden="true"
        ><code>{{ feature.codeExemple }}</code></pre>
        <span :class="`${BLOCK}__feature-name`">{{ feature.name }}</span>
        <span :class="`${BLOCK}__feature-description`">{{ feature.description }}</span>
      </NuxtLink>
    </div>
  </section>
</template>

<style lang="scss" scoped>
  .features {
    @include container($default-max-width, 1.5rem);

    margin-block: calc(#{$header-height} + 3rem) 5rem;

    &__title {
      margin-block: 1rem 2rem;
      font-size: clamp(2.25rem, 5vw, 3rem);
      font-weight: 600;
      letter-spacing: -0.025em;
    }

    &__grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 1rem;

      @include breakpoint($breakpoint-s) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      @include breakpoint($breakpoint-l) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
      }
    }

    &__feature {
      min-width: 0;
      overflow: hidden;
      border-radius: 1rem;
      background: var(--card);
      box-shadow: 0 0 0 1px var(--border);
      transition: box-shadow var(--duration-fast) ease;

      &:hover {
        box-shadow: 0 0 0 1px var(--border-strong);
      }
    }

    &__feature-preview {
      display: flex;
      align-items: center;
      height: 13rem;
      overflow: hidden;
      padding: 1.5rem;
      border-bottom: 1px solid var(--border);
      background: var(--background);
      color: var(--muted-foreground);
      font:
        0.75rem/1.75 "Geist Mono",
        monospace;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    &__feature-name {
      display: block;
      padding: 1rem 1rem 0.375rem;
      font-size: 0.875rem;
      font-weight: 500;
    }

    &__feature-description {
      display: block;
      padding: 0 1rem 1rem;
      color: var(--muted-foreground);
      font-size: 0.75rem;
      line-height: 1.5;
    }
  }
</style>
