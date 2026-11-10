<script setup lang="ts">
  import { ref } from "vue";
  import { useI18n } from "vue-i18n";
  import type { FormItem, FileProps, FileEntry } from "~/types/components/Form";

  const props = defineProps<FileProps & FormItem>();

  const emit = defineEmits<{
    "update:modelValue": [value: FileEntry | undefined];
  }>();

  const { t } = useI18n();

  const isValid = ref<string | undefined>(undefined);

  const handleFileChange = (event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      if (!props.required) isValid.value = undefined;
      emit("update:modelValue", undefined);
      return;
    }

    if (props.max && !isNaN(props.max as number) && file.size > (props.max as number)) {
      isValid.value = t("errors.fileTooLarge");
      return;
    }

    isValid.value = undefined;
    emit("update:modelValue", { name: file.name, blob: file });
  };

  const BLOCK = "file-input";
</script>

<template>
  <div :class="BLOCK">
    <label :for="name" :class="`${BLOCK}__label`">
      <input
        :id="name"
        :class="`${BLOCK}__input`"
        :name="name"
        type="file"
        :accept="accept"
        :multiple="multiple"
        :required="required"
        :disabled="disabled"
        @change="handleFileChange"
      />
      <span :class="`${BLOCK}__wrapper`">
        <span :class="`${BLOCK}__frame`">
          <span v-if="!modelValue?.name">{{ t("chooseAFile") }}</span>
          <span v-else>{{ modelValue.name }}</span>
        </span>
        <span :class="`${BLOCK}__frame`">
          <span>{{ t("browse") }}</span>
        </span>
      </span>
    </label>
  </div>
</template>

<style scoped lang="scss">
  .file-input {
    &__input {
      @include sr-only;
    }

    &__label {
      cursor: pointer;
    }

    &__wrapper {
      margin-top: 0.3125rem;
      display: flex;
      justify-content: space-between;
      gap: 0.625rem;

      > * {
        width: 100%;

        &:last-child {
          width: fit-content;
        }
      }
    }

    &__frame {
      height: 3rem;
      padding: 0.75rem;
      display: flex;
      align-items: center;
    }

    :deep(.base-input__input-wrapper) {
      display: none;
    }
  }
</style>
