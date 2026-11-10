<script setup lang="ts">
  import type { FormItem, SelectProps } from "~/types/components/Form";

  const BLOCK = "select-input";
  type SelectValue = string | number | undefined;

  const props = defineProps<SelectProps & FormItem>();
  const emit = defineEmits<{
    "update:modelValue": [value: SelectValue];
  }>();

  const model = computed<SelectValue>({
    get: () => props.modelValue,
    set: (val) => emit("update:modelValue", val),
  });
</script>

<template>
  <div :class="BLOCK">
    <select
      :id="name"
      v-model="model"
      :name="name"
      :disabled="disabled"
      :aria-disabled="disabled"
      :required="required"
      :class="`${BLOCK}__select`"
    >
      <option v-for="option in options" :key="option.value" :value="option.value">
        {{ option.label }}
      </option>
    </select>
    <Icon
      :class="`${BLOCK}__icon`"
      name="heroicons:chevron-down-20-solid"
      size="20"
      aria-hidden="true"
    />
  </div>
</template>

<style scoped lang="scss">
  .select-input {
    $block: &;

    position: relative;
    width: 100%;

    &__select {
      width: 100%;
      padding-right: 2.5rem;
    }

    &__icon {
      position: absolute;
      top: 50%;
      right: 0.5rem;
      transform: translateY(-50%);
      pointer-events: none;

      #{$block}:has(:disabled) & {
        opacity: 0.5;
      }
    }
  }
</style>
