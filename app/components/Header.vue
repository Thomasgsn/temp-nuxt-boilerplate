<script lang="ts" setup>
  import { Routes } from "~/types/enums/Routes";

  const { t } = useI18n();
  const { isOpen, toggle, close } = useModal();
  const { isScrolled, progress } = useScroll(isOpen);

  const BLOCK = "header";

  interface NavLink {
    label: string;
    to: string;
    icon?: string;
    external?: boolean;
  }

  const leftLinks = computed<NavLink[]>(() => [
    { label: t("home"), to: Routes.homepage },
    { label: t("index.get_started"), to: `${Routes.homepage}#get-started` },
    { label: t("features"), to: Routes.features },
  ]);

  const rightLinks = computed<NavLink[]>(() => [
    { label: "GitHub", to: githubUrl, icon: "mdi:github", external: true },
  ]);
</script>

<template>
  <header :class="[BLOCK, { [`${BLOCK}--scrolled`]: isScrolled || isOpen }]">
    <a :class="`${BLOCK}__skip-link`" href="#main-content">{{ t("header.skip_to_content") }}</a>
    <div :class="`${BLOCK}__inner`">
      <div :class="`${BLOCK}__left`">
        <BaseButton
          variant="ghost"
          color=""
          :label="appName"
          :class="`${BLOCK}__name`"
          :to="Routes.homepage"
          tag="NuxtLink"
        />
        <nav :class="`${BLOCK}__nav`" :aria-label="t('header.nav')">
          <ul :class="`${BLOCK}__links ${BLOCK}__links--left`" role="list">
            <li v-for="link in leftLinks" :key="link.to">
              <BaseButton
                :class="`${BLOCK}__link`"
                hover-effect="animated-underline"
                :label="link.label"
                :to="link.to"
                color="var(--base-text-color)"
                size="fit"
                tag="NuxtLink"
                variant="ghost"
              />
            </li>
          </ul>
        </nav>
      </div>
      <div :class="`${BLOCK}__right`">
        <ul :class="`${BLOCK}__links ${BLOCK}__links--right`" role="list">
          <li>
            <ThemeToggle />
          </li>
          <li>
            <LanguageChoice />
          </li>
          <li :class="`${BLOCK}__separator`" aria-hidden="true" />
          <li v-for="link in rightLinks" :key="link.to">
            <BaseButton
              hover-effect="opacity"
              :icon="link.icon"
              :aria-label="link.label"
              :to="link.to"
              :target="link.external ? '_blank' : '_self'"
              color="var(--base-text-color)"
              size="fit"
              tag="NuxtLink"
              variant="ghost"
            />
          </li>
        </ul>
        <BaseButton
          variant="ghost"
          size="fit"
          :icon-size="32"
          color=""
          icon="iconamoon:menu-burger-horizontal-fill"
          :class="`${BLOCK}__burger-button`"
          :aria-label="t('header.menu')"
          :aria-expanded="isOpen"
          @click="toggle"
        />
      </div>
    </div>
    <div
      :class="`${BLOCK}__progress`"
      :style="{ width: `${progress}%` }"
      role="progressbar"
      aria-hidden="true"
    />
  </header>
  <BurgerModal :is-open="isOpen" @close="close" />
</template>

<style lang="scss" scoped>
  .header {
    z-index: 9;
    height: $header-height;
    padding: 0 1.5rem;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    display: flex;
    justify-content: center;
    align-items: center;
    background: transparent;
    border-bottom: 1px solid transparent;
    transition:
      border-bottom 0.3s ease,
      background 0.3s ease;

    &--scrolled {
      border-bottom-color: var(--border);
      background: var(--glass-bg);
      backdrop-filter: blur(12px);
    }

    &__skip-link {
      position: absolute;
      top: 0.75rem;
      left: $spacing;
      z-index: 1;
      padding: 0.75rem 1.25rem;
      border-radius: var(--radius-control);
      background: var(--base-bg-color);
      color: var(--accent-text-color);
      box-shadow: var(--shadow-raised);
      font-weight: $font-weight-bold;
      transform: translateY(calc(-100% - 1rem));
      transition: transform var(--duration-fast) var(--ease-out);

      &:focus {
        transform: translateY(0);
      }
    }

    @include breakpoint($breakpoint-l) {
      padding: 0 1.5rem;
    }

    &__inner {
      width: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
      max-width: $huge-max-width;
    }

    &__left,
    &__right {
      display: flex;
      align-items: center;
    }

    &__right {
      justify-content: flex-end;
    }

    &__name {
      font-size: $font-size-md;
      font-weight: $font-weight-semibold;
      letter-spacing: -0.025em;
    }

    &__nav {
      display: contents;
    }

    &__links {
      list-style: none;
      display: flex;
      align-items: center;
      gap: 0.25rem;

      &--left {
        display: none;
        margin-left: 1rem;

        @include breakpoint($breakpoint-s) {
          display: flex;
        }
      }

      &--right {
        display: none;

        @include breakpoint($breakpoint-xl) {
          display: flex;
        }
      }
    }

    &__link {
      font-weight: $font-weight-medium;

      &[aria-current="page"] {
        color: var(--accent-text-color);
      }
    }

    &__separator {
      height: 2rem;
      width: 1px;
      background: color-mix(in srgb, var(--base-text-color) 20%, transparent);
    }

    &__burger-button {
      display: block;

      @include breakpoint($breakpoint-xl) {
        display: none;
      }
    }

    &__progress {
      position: absolute;
      width: 0;
      height: 0.0625rem;
      background: var(--primary-color);
      bottom: 0;
      left: 0;
    }
  }
</style>
