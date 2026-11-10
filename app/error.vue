<script lang="ts" setup>
  import { useI18n } from "vue-i18n";
  import type { NuxtError } from "#app";
  import { Routes } from "~/types/enums/Routes";
  import BaseButton from "~/components/base/BaseButton.vue";

  defineProps<{ error: NuxtError }>();

  const BLOCK = "error";

  const { t } = useI18n();

  const handleBack = (to = "/") => {
    clearError({ redirect: to });
  };
</script>

<template>
  <section>
    <!--    <Header/>-->
    <Transition appear name="default-appear-animation">
      <section v-show="true" :class="BLOCK">
        <h1 :class="`${BLOCK}__error-code`">{{ error.status }}</h1>
        <p :class="`${BLOCK}__error-description`">
          {{ t("lorem") }}
        </p>
        <div :class="`${BLOCK}__buttons-wrapper`">
          <BaseButton
            :class="`${BLOCK}__button`"
            :label="t('error.back_to_home')"
            hover-effect="opacity"
            @click="handleBack(Routes.homepage)"
          />
          <BaseButton
            :class="`${BLOCK}__button`"
            :label="t('error.contact_us')"
            border-width="1px"
            color="color-mix(in srgb, var(--base-text-color) 100%, transparent)"
            hover-effect="opacity"
            variant="outline"
            @click="handleBack(Routes.contact)"
          />
        </div>
      </section>
    </Transition>
    <!--    <Footer/>-->
  </section>
</template>

<style lang="scss" scoped>
  .error {
    @include container($small-max-width, $spacing);

    display: flex;
    justify-content: center;
    flex-direction: column;
    position: relative;
    margin-top: $header-height;
    margin-bottom: 2rem;
    min-height: calc(100dvh - $header-height - $footer-height - 2rem);

    &__error-code {
      font-size: $font-size-8xl;
    }

    &__error-description {
      margin-bottom: 1rem;
    }

    &__buttons-wrapper {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    &__button {
      font-size: $font-size-base;
    }
  }

  .default-appear-animation-enter-active,
  .default-appear-animation-leave-active {
    opacity: 1;
    transform: scale(1);
    transition:
      opacity 1s ease,
      transform 0.4s ease-out;
  }

  .default-appear-animation-enter-from,
  .default-appear-animation-leave-to {
    opacity: 0;
    transform: scale(0.99);
  }
</style>
