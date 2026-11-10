<script lang="ts" setup>
  import { NuxtLink } from "#components";
  import type { BaseButtonProps } from "~/types/components/Button";

  const props = withDefaults(defineProps<BaseButtonProps>(), {
    variant: "default",
    color: undefined,
    borderRadius: false,
    borderWidth: false,
    size: "default",
    hoverEffect: undefined,
    label: undefined,
    tag: "button",
    type: "button",
    to: undefined,
    target: "_self",
    disabled: false,
    gap: "0.5rem",
    ariaLabel: undefined,

    icon: undefined,
    iconColor: "currentColor",
    iconSize: 24,
    iconPosition: "left",
  });

  const BLOCK = "base-button";

  const classes = computed(() => [
    BLOCK,
    `${BLOCK}--variant-${props.variant}`,
    `${BLOCK}--size-${props.size}`,
    props.icon && `${BLOCK}--icon-${props.iconPosition}`,
    props.hoverEffect && `${BLOCK}--hover-${props.hoverEffect}`,
  ]);

  const style = computed(() => ({
    ...(props.borderRadius && { borderRadius: props.borderRadius }),
    ...(props.gap && { gap: props.gap }),
    ...(props.borderWidth && { "--border-width": props.borderWidth }),
    ...(props.color && { "--button-color": props.color }),
    ...(props.iconColor && { "--button-icon-color": props.iconColor }),
  }));

  const BaseButtonProps = computed(() => {
    const accessibilityProps = {
      "aria-label": props.ariaLabel,
      "aria-disabled": props.disabled || undefined,
    };

    if (props.tag === "NuxtLink") {
      return { ...accessibilityProps, to: props.to, target: props.target };
    }

    if (props.tag === "a") {
      return { ...accessibilityProps, href: props.to, target: props.target };
    }

    if (props.tag === "button") {
      return {
        ...accessibilityProps,
        type: props.type,
        disabled: props.disabled,
      };
    }

    return {};
  });

  const resolvedTag = computed(() => {
    if (props.tag === "NuxtLink") {
      return NuxtLink;
    }
    return props.tag;
  });
</script>

<template>
  <component :is="resolvedTag" :class="classes" :style="style" v-bind="BaseButtonProps">
    <Icon
      v-if="icon && (iconPosition === 'left' || iconPosition === 'top')"
      :class="`${BLOCK}__icon`"
      :name="icon"
      :size="iconSize"
      aria-hidden="true"
    />
    <span v-if="label" :class="`${BLOCK}__label`">
      {{ label }}
    </span>
    <Icon
      v-if="icon && (iconPosition === 'right' || iconPosition === 'bottom')"
      :class="`${BLOCK}__icon`"
      :name="icon"
      :size="iconSize"
      aria-hidden="true"
    />
    <slot v-if="!label && !icon" />
  </component>
</template>
