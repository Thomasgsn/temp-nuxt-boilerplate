<script lang="ts" setup>
  import BaseForm from "~/components/base/BaseForm.vue";
  import type { FormComposition, SelectProps } from "~/types/components/Form";

  const BLOCK = "test";

  const text = ref("test");
  const email = ref("test");
  const textarea = ref("test");
  const select = ref("3");
  const date = ref(new Date().toISOString().split("T")[0]);
  const time = ref(
    new Date().toISOString().split("T")[1]?.split(".")[0]?.split(":")[0] +
      ":" +
      new Date().toISOString().split("T")[1]?.split(".")[0]?.split(":")[1] +
      ":00",
  );
  const datetime = ref(
    new Date().toISOString().split("T")[0] +
      "T" +
      new Date().toISOString().split("T")[1]?.split(".")[0]?.split(":")[0] +
      ":" +
      new Date().toISOString().split("T")[1]?.split(".")[0]?.split(":")[1] +
      ":00",
  );
  const password = ref("password");
  const url = ref("url");
  const tel = ref("0606060606");
  const checkbox = ref(true);
  const radio = ref("1");
  const range = ref(0);

  const selectOptions: SelectProps = {
    options: [
      {
        label: "1",
        value: "1",
      },
      {
        label: "2",
        value: "2",
      },
      {
        label: "3",
        value: "3",
      },
    ],
  };

  const composition = computed<FormComposition>(
    () =>
      ({
        lines: [
          {
            items: [
              {
                type: "slot",
                name: "title",
              },
            ],
          },
          {
            items: [
              {
                type: "text",
                name: "text",
                label: "text",
                placeholder: "text",
                modelValue: text,
              },
              {
                type: "email",
                name: "email",
                label: "email",
                placeholder: "email",
                modelValue: email,
              },
            ],
          },
          {
            items: [
              {
                type: "textarea",
                name: "textarea",
                label: "textarea",
                placeholder: "textarea",
                modelValue: textarea,
              },
            ],
          },
          {
            items: [
              {
                type: "select",
                name: "select",
                label: "select",
                placeholder: "select",
                modelValue: select,
                selectProps: { options: selectOptions.options },
              },
              {
                type: "date",
                name: "date",
                label: "date",
                placeholder: "date",
                modelValue: date,
                max: new Date().toISOString().split("T")[0],
              },
              {
                type: "time",
                name: "time",
                label: "time",
                placeholder: "time",
                modelValue: time,
              },
              {
                type: "datetime-local",
                name: "datetime-local",
                label: "datetime-local",
                placeholder: "datetime-local",
                modelValue: datetime,
              },
            ],
          },
          {
            items: [
              {
                type: "password",
                name: "password",
                label: "password",
                placeholder: "password",
                modelValue: password,
              },
              {
                type: "url",
                name: "url",
                label: "url",
                placeholder: "url",
                modelValue: url,
              },
              {
                type: "tel",
                name: "tel",
                label: "tel",
                placeholder: "tel",
                modelValue: tel,
              },
            ],
          },
          {
            items: [
              {
                type: "checkbox",
                name: "checkbox",
                label: "checkbox",
                placeholder: "checkbox",
                modelValue: checkbox,
              },
              {
                type: "radio",
                name: "radio",
                label: "radio",
                placeholder: "radio",
                modelValue: radio,
              },
              {
                type: "range",
                name: "range",
                label: "range",
                placeholder: "range",
                modelValue: range,
              },
            ],
          },
        ],
        width: "full-width",
        position: "centered",
      }) as FormComposition,
  );

  const { success, error, warning, info, remove } = useToast();
  const infoToast = () => {
    info("info !");
  };
  const successToast = () => {
    success("success !");
  };
  const errorToast = () => {
    error("error !");
  };
  const warningToast = () => {
    warning("warning !");
  };
</script>

<template>
  <section :class="BLOCK">
    <BaseForm
      :composition="composition"
      :class="`${BLOCK}__zerz`"
      @submit="console.log(text, email, select)"
    >
      <template #title> title </template>
    </BaseForm>
    <p>
      {{ text }}
    </p>
    <p>
      {{ email }}
    </p>
    <p>
      {{ textarea }}
    </p>
    <p>
      {{ select }}
    </p>
    <p>
      {{ date }}
    </p>
    <p>
      {{ time }}
    </p>
    <p>
      {{ datetime }}
    </p>
    <p>
      {{ password }}
    </p>
    <p>
      {{ url }}
    </p>
    <p>
      {{ tel }}
    </p>
    <p>
      {{ checkbox }}
    </p>
    <p>
      {{ radio }}
    </p>
    <p>
      {{ range }}
    </p>
  </section>
  <section :class="BLOCK">
    <div :class="`${BLOCK}__zerz`">
      <BaseButton label="info" @click="infoToast" />
      <BaseButton label="success" @click="successToast" />
      <BaseButton label="error" @click="errorToast" />
      <BaseButton label="warning" @click="warningToast" />
      <br />
      <BaseButton label="remove" @click="remove" />
    </div>
  </section>
</template>

<style lang="scss" scoped>
  .test {
    &__zerz {
      @include container($default-max-width);

      margin-top: 10rem;
    }
  }
</style>
