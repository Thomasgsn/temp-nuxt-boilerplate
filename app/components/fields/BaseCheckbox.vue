<script setup lang="ts">
  import { onMounted, watch } from "vue";
  import type { FormItem, CheckboxProps } from "~/types/components/Form";

  const props = defineProps<CheckboxProps & FormItem>();

  const BLOCK = "checkbox-input";

  const refValue = ref<any[]>([]);

  // Initialize refValue with modelValue
  const initializeRefValue = () => {
    if (props.modelValue && Array.isArray(props.modelValue)) {
      refValue.value = [...props.modelValue];
    } else {
      refValue.value = [];
    }
  };

  // Initialize on mount
  onMounted(() => {
    initializeRefValue();
  });

  // Watch for changes in modelValue to sync refValue
  watch(
    () => props.modelValue,
    (newValue) => {
      if (newValue && Array.isArray(newValue)) {
        refValue.value = [...newValue];
      } else {
        refValue.value = [];
      }
    },
    { immediate: true, deep: true },
  );
</script>

<template>
  <div :class="BLOCK"></div>
</template>
