<script lang="ts" setup>
  import { useI18n } from "vue-i18n";
  import { Routes } from "~/types/enums/Routes";
  import { appName, githubUrl } from "~/utils/options";

  const BLOCK = "footer";

  const socials = [
    { label: "GitHub", icon: "mdi:github", to: githubUrl, blank: true },
    // { label: "LinkedIn", icon: "mdi:linkedin", to: "#", blank: true },
    // { label: "YouTube", icon: "mdi:youtube", to: "#", blank: true },
  ];

  const { t } = useI18n();

  const links = computed(() => [
    { label: t("home"), to: Routes.homepage, blank: false },
    { label: t("features"), to: Routes.features, blank: false },
    { label: t("contact"), to: Routes.contact, blank: false },
  ]);
</script>

<template>
  <Transition appear name="footer">
    <footer v-show="true" :class="BLOCK">
      <div :class="`${BLOCK}__inner`">
        <div :class="`${BLOCK}__row`">
          <div :class="`${BLOCK}__left`">
            <NuxtLink :class="`${BLOCK}__name`" :to="Routes.homepage">{{ appName }}</NuxtLink>
            <ul :class="`${BLOCK}__socials`">
              <li v-for="(link, idx) in socials" :key="idx">
                <NuxtLink
                  :class="`${BLOCK}__link ${BLOCK}__link--icon`"
                  :aria-label="link.label"
                  :target="link.blank ? '_blank' : '_self'"
                  :to="link.to"
                >
                  <Icon :name="link.icon" size="24" />
                </NuxtLink>
              </li>
            </ul>
          </div>
          <div :class="`${BLOCK}__right`">
            <ul :class="`${BLOCK}__links`">
              <li v-for="(link, idx) in links" :key="idx">
                <NuxtLink
                  :class="`${BLOCK}__link`"
                  :target="link.blank ? '_blank' : '_self'"
                  :to="link.to"
                >
                  <span>
                    {{ link.label }}
                  </span>
                </NuxtLink>
              </li>
            </ul>
          </div>
        </div>
        <hr :class="`${BLOCK}__hr`" />
        <p :class="`${BLOCK}__copyright`">
          © {{ new Date().getFullYear() }} {{ appName }}. All rights reserved.
        </p>
      </div>
    </footer>
  </Transition>
</template>

<style lang="scss" scoped>
  .footer {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 $spacing;
    background: var(--background);
    border-top: 1px solid var(--border-color);
    min-height: $footer-height;
    transition: transform 0.1s ease-out;
    align-items: center;

    @include breakpoint($breakpoint-l) {
      padding: 0 1.5rem;
    }

    &__inner {
      margin-block: 2.5rem;
      max-width: $huge-max-width;
      width: 100%;
    }

    &__row {
      display: flex;
      justify-content: space-between;
      width: 100%;
      flex-direction: column;
      gap: 2rem;

      @include breakpoint($breakpoint-xs) {
        flex-direction: row;
      }
    }

    &__left,
    &__right {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      align-items: center;

      @include breakpoint($breakpoint-xs) {
        align-items: start;
      }
    }

    &__name {
      font-weight: $font-weight-semibold;
    }

    &__socials,
    &__links {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      list-style: none;
    }

    &__links {
      flex-direction: column;

      @include breakpoint($breakpoint-xs) {
        flex-direction: row;
      }
    }

    &__link {
      font-size: 0.875rem;
      font-weight: 400;
      color: var(--base-text-color);
      text-underline-offset: 0.4em;
      text-decoration-thickness: 2px;
      transition: color var(--duration-fast) ease;

      &:hover,
      &:focus-visible {
        color: var(--accent-text-color);
        text-decoration: underline;
      }

      &--icon {
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 2.75rem;
        height: 2.75rem;
        border-radius: 50%;
        transition:
          background-color var(--duration-fast) ease,
          transform var(--duration-fast) var(--ease-out);

        &:hover,
        &:focus-visible {
          color: var(--accent-text-color);
          background: var(--surface-hover-color);
          transform: none;
        }
      }
    }

    &__hr {
      margin-block: 2rem;
      border: 0 solid color-mix(in srgb, var(--base-text-color) 10%, transparent);
      border-top-width: 1px;
      width: 100%;
    }

    &__copyright {
      text-align: center;
      color: var(--base-accent-text-color);
      font-size: $font-size-sm;

      @include breakpoint($breakpoint-xs) {
        text-align: right;
      }
    }
  }

  .footer-enter-active,
  .footer-leave-active {
    opacity: 1;
    transform: translateY(0);
    transition:
      opacity 1s ease,
      transform 1s ease-out;
  }

  .footer-enter-from,
  .footer-leave-to {
    opacity: 0;
    transform: translateY(-100%);
  }
</style>
