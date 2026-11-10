<script lang="ts" setup>
  interface Props {
    always?: boolean;
    text?: string;
    padding?: string;
    borderRadius?: string;
    color?: string;
    backgroundColor?: string;
    fontSize?: string;
    position?: "top" | "bottom" | "left" | "right";
    appearDelay?: string;
  }

  withDefaults(defineProps<Props>(), {
    always: false,
    text: "",
    padding: "14px 16px",
    borderRadius: "10px",
    color: "var(--base-text-color)",
    backgroundColor: "color-mix(in srgb, var(--base-text-color) 10%, transparent)",
    fontSize: "16px",
    position: "top",
    appearDelay: "100ms",
  });

  const BLOCK = "tooltip";
</script>

<template>
  <span :class="`${BLOCK}__wrapper`">
    <slot />
    <span
      :class="[BLOCK, `${BLOCK}--position-${position}`, { [`${BLOCK}--always`]: always }]"
      :style="{
        color,
        backgroundColor,
        fontSize,
        padding,
        borderRadius,
        transitionDelay: appearDelay,
      }"
    >
      {{ text }}
      <i :class="`${BLOCK}__arrow`" :style="{ '--tooltip-bg': backgroundColor }" />
    </span>
  </span>
</template>

<style lang="scss" scoped>
  .tooltip__wrapper {
    position: relative;
    display: inline-flex;

    &:hover .tooltip,
    &:focus-within .tooltip {
      opacity: 1;

      &.tooltip--position-top,
      &.tooltip--position-top.tooltip--always {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      &.tooltip--position-bottom,
      &.tooltip--position-bottom.tooltip--always {
        opacity: 1;
        transform: translateX(-50%) translateY(0);
      }

      &.tooltip--position-left,
      &.tooltip--position-left.tooltip--always {
        opacity: 1;
        transform: translateX(0) translateY(-50%);
      }

      &.tooltip--position-right,
      &.tooltip--position-right.tooltip--always {
        opacity: 1;
        transform: translateX(0) translateY(-50%);
      }
    }
  }

  .tooltip {
    $block: &;

    position: absolute;
    pointer-events: none;
    opacity: 0;
    margin: 0;
    border: 0;
    vertical-align: baseline;
    white-space: nowrap;
    line-height: 1.2;
    transition:
      opacity 0.3s ease,
      transform 0.3s ease;

    &--position-top {
      bottom: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%) translateY(8px);
    }

    &--position-bottom {
      top: calc(100% + 8px);
      left: 50%;
      transform: translateX(-50%) translateY(-8px);
    }

    &--position-left {
      right: calc(100% + 8px);
      top: 50%;
      transform: translateX(8px) translateY(-50%);
    }

    &--position-right {
      left: calc(100% + 8px);
      top: 50%;
      transform: translateX(-8px) translateY(-50%);
    }

    &__arrow {
      position: absolute;
      width: 0;
      height: 0;
      border: 6px solid transparent;

      #{$block}--position-top & {
        top: 100%;
        left: 50%;
        transform: translateX(-50%);
        border-top-color: var(--tooltip-bg);
      }

      #{$block}--position-bottom & {
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        border-bottom-color: var(--tooltip-bg);
      }

      #{$block}--position-left & {
        left: 100%;
        top: 50%;
        transform: translateY(-50%);
        border-left-color: var(--tooltip-bg);
      }

      #{$block}--position-right & {
        right: 100%;
        top: 50%;
        transform: translateY(-50%);
        border-right-color: var(--tooltip-bg);
      }
    }
  }
</style>
