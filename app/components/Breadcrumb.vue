<script lang="ts" setup>
  import { computed } from "vue";
  import { useI18n } from "vue-i18n";
  import { useRoute } from "vue-router";

  const BLOCK = "breadcrumb";

  interface Props {
    separator?: string;
  }

  withDefaults(defineProps<Props>(), {
    separator: ">",
  });

  const { t } = useI18n();
  const route = useRoute();

  const formatLabel = (segment: string) => {
    return segment.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
  };

  const breadcrumbs = computed(() => {
    const pathArray = route.path.split("/").filter(Boolean);

    return [
      {
        label: t("home"),
        path: "/",
      },
      ...pathArray.map((segment, index) => ({
        label: formatLabel(segment),
        path: "/" + pathArray.slice(0, index + 1).join("/"),
      })),
    ];
  });
</script>

<template>
  <nav :aria-label="t('breadcrumb')" :class="BLOCK">
    <ol :class="`${BLOCK}__list`">
      <li v-for="(item, index) in breadcrumbs" :key="item.path" :class="`${BLOCK}__item`">
        <span v-if="index !== 0" :class="`${BLOCK}__separator`">
          {{ separator }}
        </span>

        <BaseButton
          v-if="index !== breadcrumbs.length - 1"
          :class="`${BLOCK}__link`"
          :label="item.label"
          :to="item.path"
          color="var(--base-text-color)"
          hover-effect="underline"
          size="fit"
          tag="NuxtLink"
          variant="ghost"
        />

        <span v-else :class="`${BLOCK}__current`" aria-current="page">
          {{ item.label }}
        </span>
      </li>
    </ol>
  </nav>
</template>

<style lang="scss" scoped>
  .breadcrumb {
    margin-bottom: 1rem;
    font-size: 14px;

    &__list {
      display: flex;
      flex-wrap: wrap;
      list-style: none;
      padding: 0;
      margin: 0;
    }

    &__item {
      display: flex;
      align-items: center;
      text-transform: capitalize;
    }

    &__current {
      color: var(--base-accent-text-color);
    }

    &__separator {
      margin: 0 0.5rem;
      color: color-mix(in srgb, var(--base-accent-text-color) 50%, transparent);
    }
  }
</style>
