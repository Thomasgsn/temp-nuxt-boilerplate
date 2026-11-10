<script lang="ts" setup>
  import { useToast } from "~/composables/useToast";
  import type { BaseToastProps, ToastState } from "~/types/components/Toast";
  import { Portals } from "~/types/enums/Portals";

  withDefaults(defineProps<BaseToastProps>(), {
    position: "bottom-right",
  });

  const BLOCK = "base-toast";

  const { toasts, remove } = useToast();

  const icons: Record<ToastState, string> = {
    success: "heroicons:check-circle-20-solid",
    error: "heroicons:x-circle-20-solid",
    warning: "heroicons:exclamation-triangle-20-solid",
    info: "heroicons:information-circle-20-solid",
  };
</script>

<template>
  <Teleport :to="`#${Portals.toast}`">
    <div
      :class="[`${BLOCK}-stack`, `${BLOCK}-stack--${position}`]"
      role="region"
      aria-label="Notifications"
      aria-live="polite"
    >
      <TransitionGroup name="toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          :class="[`${BLOCK}`, `${BLOCK}--${toast.type}`]"
          role="alert"
        >
          <Icon :class="`${BLOCK}__icon`" :name="icons[toast.type] as string" size="20" />
          <p :class="`${BLOCK}__message`">{{ toast.message }}</p>
          <button :class="`${BLOCK}__close`" aria-label="Dismiss" @click="remove(toast.id)">
            <Icon name="heroicons:x-mark-20-solid" size="16" />
          </button>
          <div
            v-if="toast.duration > 0"
            :class="`${BLOCK}__progress`"
            :style="{ '--duration': `${toast.duration}ms` }"
          />
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
  .base-toast-stack {
    position: fixed;
    z-index: $toast-z-index;
    display: flex;
    flex-direction: column;
    gap: 0.625rem;
    pointer-events: none;
    max-width: 22rem;
    width: calc(100vw - 3rem);

    &--bottom-right {
      bottom: 1.5rem;
      right: 1.5rem;
    }

    &--bottom-left {
      bottom: 1.5rem;
      left: 1.5rem;
    }

    &--top-right {
      top: 1.5rem;
      right: 1.5rem;
    }

    &--top-left {
      top: 1.5rem;
      left: 1.5rem;
    }
  }
</style>
