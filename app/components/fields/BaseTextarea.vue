<script setup lang="ts">
  import { computed, ref } from "vue";
  import type { FormItem } from "~/types/components/Form";

  const props = defineProps<FormItem>();
  const emit = defineEmits(["update:modelValue", "input", "change", "validation-error"]);

  const BLOCK = "base-textarea";
  const localError = ref<string | undefined>(undefined);
  const rawValue = ref<string>("");

  const value = computed<string>({
    get() {
      return props.modelValue;
    },
    set(value) {
      rawValue.value = value;
      emit("update:modelValue", value);
      if (localError.value) {
        localError.value = undefined;
      }
    },
  });

  const handleInput = (event: Event) => {
    const target = event.target as HTMLInputElement;
    value.value = target.value;
    emit("input", event);
  };

  const handleChange = (event: Event) => {
    emit("change", event);
  };
</script>

<template>
  <textarea
    :id="name"
    v-model="value"
    :name="name"
    :class="BLOCK"
    :disabled="disabled"
    :required="required"
    :placeholder="placeholder"
    :maxlength="max"
    :readonly="!!readonly"
    @input="handleInput"
    @change="handleChange"
  />
</template>

<style scoped lang="scss">
  .base-textarea {
    min-height: 2.5rem;
  }
</style>
