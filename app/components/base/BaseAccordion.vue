<script lang="ts" setup>
  import type { BaseAccordionProps } from "~/types/components/Accordion";

  const props = withDefaults(defineProps<BaseAccordionProps>(), {
    icon: "heroicons:chevron-down-20-solid",
    name: "",
    open: false,
    iconSize: 20,
    iconAnimation: "rotate-180",
    disabledIconRotation: false,
    summaryPadding: "",
    hideIcon: false,
    gapBetweenItems: "0.5rem",
  });

  const BLOCK = "base-accordion";
</script>

<template>
  <details
    :class="[
      BLOCK,
      {
        [`${BLOCK}--icon-animation-${props.iconAnimation}`]:
          props.iconAnimation !== 'none' && !props.disabledIconRotation,
      },
    ]"
    :open="open"
    :name="name"
    :style="{ '--gap': gapBetweenItems }"
  >
    <summary :class="`${BLOCK}__summary`" :style="{ padding: summaryPadding }">
      <Icon
        v-if="!hideIcon"
        :class="`${BLOCK}__icon`"
        :name="icon"
        :size="iconSize"
        aria-hidden="true"
      />
      <span :class="`${BLOCK}__title`">
        <slot name="summary" />
      </span>
    </summary>
    <div :class="`${BLOCK}__content`">
      <slot name="content" />
    </div>
  </details>
</template>
