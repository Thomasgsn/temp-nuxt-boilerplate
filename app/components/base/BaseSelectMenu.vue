<script setup lang="ts">
  const BLOCK = "select-menu";

  const props = defineProps<{
    modelValue: string;
    options: { value: string; label: string }[];
    label: string;
  }>();
  const emit = defineEmits<{ "update:modelValue": [value: string] }>();
  const id = useId();
  const root = useTemplateRef<HTMLElement>("root");
  const trigger = useTemplateRef<HTMLButtonElement>("trigger");
  const list = useTemplateRef<HTMLElement>("list");
  const open = ref(false);
  const above = ref(false);
  const selected = computed(() =>
    props.options.find((option) => option.value === props.modelValue),
  );

  const optionButtons = () =>
    Array.from(list.value?.querySelectorAll<HTMLButtonElement>("[role=option]") ?? []);

  watch(open, async (value) => {
    if (!value) return;
    await nextTick();
    const rect = trigger.value?.getBoundingClientRect();
    above.value =
      !!rect &&
      window.innerHeight - rect.bottom < (list.value?.offsetHeight ?? 0) + 16 &&
      rect.top > window.innerHeight - rect.bottom;
    const index = props.options.findIndex((option) => option.value === props.modelValue);
    optionButtons()[Math.max(0, index)]?.focus({ preventScroll: true });
  });

  function choose(value: string) {
    emit("update:modelValue", value);
    open.value = false;
    trigger.value?.focus();
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key === "Escape") {
      event.preventDefault();
      open.value = false;
      trigger.value?.focus();
      return;
    }
    if (event.key === "Tab") {
      open.value = false;
      return;
    }
    const buttons = optionButtons();
    const index = buttons.findIndex((button) => button === document.activeElement);
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
          ? buttons.length - 1
          : event.key === "ArrowDown"
            ? index + 1
            : event.key === "ArrowUp"
              ? index - 1
              : null;
    if (next !== null && buttons.length) {
      event.preventDefault();
      buttons[(next + buttons.length) % buttons.length]?.focus();
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
      const match = props.options.findIndex((option) =>
        option.label.toLocaleLowerCase().startsWith(event.key.toLocaleLowerCase()),
      );
      if (match >= 0) {
        event.preventDefault();
        buttons[match]?.focus();
      }
    }
  }

  function outside(event: PointerEvent) {
    if (event.target instanceof Node && !root.value?.contains(event.target)) open.value = false;
  }
  onMounted(() => document.addEventListener("pointerdown", outside));
  onBeforeUnmount(() => document.removeEventListener("pointerdown", outside));
</script>

<template>
  <div ref="root" :class="BLOCK">
    <button
      :id="`${id}-trigger`"
      ref="trigger"
      :class="`${BLOCK}__trigger`"
      type="button"
      :aria-label="`${label}: ${selected?.label ?? ''}`"
      aria-haspopup="listbox"
      :aria-expanded="open"
      :aria-controls="`${id}-list`"
      @click="open = !open"
      @keydown.down.prevent="open = true"
      @keydown.up.prevent="open = true"
    >
      <span>{{ selected?.label }}</span>
      <svg
        :class="[`${BLOCK}__chevron`, { [`${BLOCK}__chevron--open`]: open }]"
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
    <Transition name="select-menu">
      <div
        v-if="open"
        :id="`${id}-list`"
        ref="list"
        :class="[`${BLOCK}__list`, { [`${BLOCK}__list--above`]: above }]"
        role="listbox"
        :aria-labelledby="`${id}-trigger`"
        @keydown="onKeydown"
      >
        <button
          v-for="option in options"
          :key="option.value"
          :class="`${BLOCK}__option`"
          type="button"
          role="option"
          :aria-selected="option.value === modelValue"
          tabindex="-1"
          @click="choose(option.value)"
        >
          {{ option.label }}
          <Icon v-if="option.value === modelValue" name="my-icon:chevron-down" />
        </button>
      </div>
    </Transition>
  </div>
</template>

<style lang="scss" scoped>
  .select-menu {
    position: relative;
    min-width: 7rem;

    &__trigger {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      width: 100%;
      min-height: 2.5rem;
      padding: 0.5rem 0.75rem;
      border-radius: 0.5rem;
      background: var(--background);
      color: var(--foreground);
      box-shadow: 0 0 0 1px var(--border-strong);
      font-size: 0.875rem;
      transition: box-shadow var(--duration-fast) var(--ease-out);

      &:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--focus-color);
      }
    }

    &__chevron {
      flex-shrink: 0;
      color: var(--muted-foreground);
      transition: transform var(--duration-fast) var(--ease-out);

      &--open {
        transform: rotate(180deg);
      }
    }

    &__list {
      position: absolute;
      z-index: 30;
      top: calc(100% + 0.375rem);
      inset-inline: 0;
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
      padding: 0.25rem;
      border-radius: 0.5rem;
      background: var(--background);
      box-shadow:
        0 0 0 1px var(--border-strong),
        0 12px 24px -12px rgb(0 0 0 / 30%);
      transform-origin: top;

      &--above {
        top: auto;
        bottom: calc(100% + 0.375rem);
        transform-origin: bottom;
      }
    }

    &__option {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 0.5rem;
      min-height: 2.25rem;
      padding: 0.5rem 0.625rem;
      border-radius: 0.375rem;
      color: var(--muted-foreground);
      font-size: 0.875rem;
      text-align: left;
      transition: background-color var(--duration-fast) ease;

      &[aria-selected="true"] {
        color: var(--foreground);
      }

      &:hover,
      &:focus {
        outline: none;
        color: var(--foreground);
        background: var(--card);
      }
    }
  }

  .select-menu-enter-active {
    transition:
      opacity 150ms var(--ease-out),
      transform 150ms var(--ease-out);
  }

  .select-menu-leave-active {
    transition:
      opacity 100ms var(--ease-out),
      transform 100ms var(--ease-out);
  }

  .select-menu-enter-from,
  .select-menu-leave-to {
    opacity: 0;
    transform: scale(0.97);
  }
</style>
