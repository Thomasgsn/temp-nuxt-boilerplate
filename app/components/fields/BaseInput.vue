<script setup lang="ts">
  import { computed } from "vue";
  import type { FormItem } from "~/types/components/Form";

  const props = defineProps<FormItem>();
  const emit = defineEmits(["update:modelValue", "input", "change", "validation-error"]);

  const BLOCK_SELECTOR = "base-input";

  const value = computed<string>({
    get() {
      return props.modelValue;
    },
    set(value) {
      emit("update:modelValue", value);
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
  <input
    :id="name"
    v-model="value"
    :name="name"
    :class="`${BLOCK_SELECTOR}__input`"
    :type="type"
    :disabled="disabled"
    :required="required"
    :placeholder="placeholder"
    :maxlength="max"
    :readonly="!!readonly"
    :min="min"
    :max="max"
    :accept="accept"
    :multiple="multiple"
    @input="handleInput"
    @change="handleChange"
  />
</template>
