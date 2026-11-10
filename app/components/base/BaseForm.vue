<script lang="ts" setup>
  import { computed, isRef, unref } from "vue";
  import BaseButton from "~/components/base/BaseButton.vue";
  import BaseInput from "~/components/fields/BaseInput.vue";
  import BaseFile from "~/components/fields/BaseFile.vue";
  import BaseCheckbox from "~/components/fields/BaseCheckbox.vue";
  import BaseSelect from "~/components/fields/BaseSelect.vue";
  import BaseTextarea from "~/components/fields/BaseTextarea.vue";
  import type { BaseFormProps, FormItem } from "~/types/components/Form";

  const BLOCK = "base-form";

  const notNeedsModelValue = (fieldType: FormItem["type"]): boolean => {
    const typesWithoutModelValue = ["spacer", "paragraph", "button", "submit", "reset", "hidden"];
    return typesWithoutModelValue.includes(fieldType);
  };

  const props = withDefaults(defineProps<BaseFormProps>(), {
    formClass: "",
    composition: () => ({
      lines: [],
      width: "full-width",
      position: "centered",
    }),
    error: "",
    disabled: false,
    gap: "1rem",
    labelClass: "",
  });

  const localComposition = computed(() => props.composition);

  const emit = defineEmits(["submit"]);

  const handleSubmit = () => {
    let hasError = false;

    for (const line of localComposition.value.lines || []) {
      for (const item of line.items) {
        if (item.validator) {
          const result = item.validator(unref(item.modelValue));
          if (result !== true) {
            item.error = typeof result === "string" ? result : "Invalid value";
            hasError = true;
          } else {
            item.error = "";
          }
        }
      }
    }

    if (hasError) return;

    emit("submit", localComposition.value);
  };

  const getFieldProps = (field: FormItem) => {
    const baseProps = {
      type: field.type,
      name: field.name,
      label: field.label,
      placeholder: field.placeholder,
      required: field.required,
      disabled: field.disabled,
      error: field.error,
      min: field.min,
      max: field.max,
      extraClasses: field.extraClasses,
    };

    switch (field.type) {
      case "text":
        return {
          ...baseProps,
          is: BaseInput,
          maxLength: field.max,
          validator: field.validator,
          infoString: field.infoString,
          formatter: field.formatter,
        };
      case "textarea":
        return {
          ...baseProps,
          is: BaseTextarea,
          maxLength: field.max,
          validator: field.validator,
          infoString: field.infoString,
          formatter: field.formatter,
        };
      case "tel":
        return {
          ...baseProps,
          is: BaseInput,
        };
      case "checkbox":
        return {
          ...baseProps,
          ...field.checkboxProps,
          is: BaseCheckbox,
        };
      case "email":
        return {
          ...baseProps,
          is: BaseInput,
        };
      case "date":
        return {
          ...baseProps,
          is: BaseInput,
        };
      case "time":
        return {
          ...baseProps,
          is: BaseInput,
        };
      case "datetime-local":
        return {
          ...baseProps,
          is: BaseInput,
        };
      case "password":
        return {
          ...baseProps,
          is: BaseInput,
          validator: field.validator,
        };
      case "file":
        return {
          ...baseProps,
          ...field.fileProps,
          is: BaseFile,
        };
      case "select":
        return {
          ...baseProps,
          ...field.selectProps,
          is: BaseSelect,
        };
      case "button":
        return {
          ...baseProps,
          ...field.buttonProps,
          is: BaseButton,
        };
      case "submit":
        return {
          ...baseProps,
          ...field.buttonProps,
          is: BaseButton,
        };
      default:
        return { ...baseProps, is: BaseInput };
    }
  };

  const getModelBindings = (field: FormItem) => {
    if (notNeedsModelValue(field.type)) return;

    return {
      modelValue: isRef(field.modelValue) ? field.modelValue.value : field.modelValue,

      "onUpdate:modelValue": (value: any) => {
        if (isRef(field.modelValue)) {
          field.modelValue.value = value;
        } else {
          field.modelValue = value;
        }
      },
    };
  };

  const resolveFieldComponent = (field: FormItem) => {
    return getFieldProps(field).is || "input";
  };

  const resolveFieldBindings = (field: FormItem) => {
    const rest = Object.fromEntries(
      Object.entries(getFieldProps(field)).filter(([key]) => key !== "is"),
    );

    return {
      ...rest,
      ...getModelBindings(field),
    };
  };

  const blockClasses = computed(() => {
    return {
      [`${BLOCK}`]: true,
      [`${BLOCK}--has-error`]: props.error,
      [`${BLOCK}--is-disabled`]: props.disabled,
      [`${BLOCK}--${localComposition.value.width}`]: localComposition.value.width,
      [`${BLOCK}--${localComposition.value.position}`]: localComposition.value.position,
    };
  });
</script>

<template>
  <form
    v-if="localComposition?.lines?.length"
    :style="{ '--gap': gap }"
    :class="blockClasses"
    @submit.prevent="handleSubmit"
  >
    <div
      v-for="(line, idx) in localComposition.lines"
      :key="idx"
      :style="{ '--line-gap': line.gap }"
      :class="[
        `${BLOCK}__line`,
        { [`${BLOCK}__line--breakpoint-${line.breakpoint}`]: line.breakpoint },
      ]"
    >
      <label v-for="item in line.items" :key="item.name + '-' + idx" :class="`${BLOCK}__item`">
        <span
          v-if="item.type !== 'submit' && item.type !== 'button'"
          :class="[`${BLOCK}__label`, { labelClass: labelClass }]"
        >
          {{ item.label }}
        </span>
        <slot v-if="item.type === 'slot'" :name="item.name" :item="item" />
        <component :is="resolveFieldComponent(item)" v-else v-bind="resolveFieldBindings(item)" />
        <span v-if="item.error" :class="`${BLOCK}__error`">
          {{ item.error }}
        </span>
      </label>
    </div>
  </form>
</template>
