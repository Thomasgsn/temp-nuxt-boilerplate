<script lang="ts" setup>
  import { Routes } from "~/types/enums/Routes";

  const { t } = useI18n();

  defineProps<{ isOpen: boolean }>();
  defineEmits<{ close: [] }>();

  const BLOCK = "burger-modal";
  const links = computed(() => [
    { label: t("home"), to: Routes.homepage },
    { label: t("index.get_started"), to: `${Routes.homepage}#get-started` },
    { label: t("features"), to: Routes.features },
    { label: t("contact"), to: Routes.contact },
  ]);
</script>

<template>
  <BaseModal
    :is-open="isOpen"
    :aria-label="t('header.menu')"
    overlay="dark"
    position="right"
    @close="$emit('close')"
  >
    <div :class="BLOCK">
      <button :class="`${BLOCK}__close-button`" :aria-label="t('close')" @click="$emit('close')">
        <Icon name="my-icon:x" aria-hidden="true" />
      </button>
      <nav :class="`${BLOCK}__nav`" :aria-label="t('header.nav')">
        <NuxtLink
          v-for="link in links"
          :key="link.to"
          :class="`${BLOCK}__link`"
          :to="link.to"
          @click="$emit('close')"
        >
          {{ link.label }}
          <span :class="`${BLOCK}__arrow`" aria-hidden="true">↗</span>
        </NuxtLink>
      </nav>
      <div :class="`${BLOCK}__preferences`">
        <ThemeToggle />
        <LanguageChoice />
      </div>
    </div>
  </BaseModal>
</template>

<style lang="scss" scoped>
  .burger-modal {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    width: min(25rem, 100dvw);
    height: 100dvh;
    overflow-y: auto;
    padding: 6rem 1.5rem 2rem;
    background: var(--base-bg-color);

    &__close-button {
      position: absolute;
      top: 1rem;
      right: 1rem;
      display: grid;
      place-items: center;
      width: 2.75rem;
      height: 2.75rem;
      color: var(--base-text-color);
      border: 1px solid var(--border-color);
      border-radius: 50%;
      transition: background-color var(--duration-fast) ease;

      &:hover {
        background: var(--surface-hover-color);
      }
    }

    &__nav {
      display: flex;
      flex-direction: column;
    }

    &__link {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1.25rem 0.5rem;
      border-bottom: 1px solid var(--border-color);
      font-size: 0.875rem;
      font-weight: 500;
      transition:
        color var(--duration-fast) ease,
        background-color var(--duration-fast) ease;

      &:hover,
      &:focus-visible {
        color: var(--accent-text-color);
        background: var(--surface-hover-color);
      }
    }

    &__arrow {
      color: var(--accent-text-color);
    }

    &__preferences {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      margin-top: auto;
    }
  }
</style>
