<script lang="ts" setup>
  import { ref, isRef } from "vue";
  import BaseForm from "~/components/base/BaseForm.vue";
  import type { FormComposition } from "~/types/components/Form";

  const BLOCK = "contact";

  const { t } = useI18n();

  const contactName = ref("");
  const contactEmail = ref("");
  const contactSubject = ref("");
  const contactMessage = ref("");
  const isContactSubmitted = ref(false);

  const getStringValue = (value: unknown) => {
    const resolvedValue = isRef(value) ? value.value : value;

    return typeof resolvedValue === "string" ? resolvedValue.trim() : "";
  };

  const validateRequired = (value: unknown) =>
    getStringValue(value).length > 0 || t("index.contact-section.errors.required");

  const validateEmail = (value: unknown) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(getStringValue(value)) ||
    t("index.contact-section.errors.email");

  const contactFormComposition = computed<FormComposition>(() => ({
    width: "full-width",
    position: "left",
    lines: [
      {
        breakpoint: "s",
        items: [
          {
            type: "text",
            name: "contact-name",
            label: t("index.contact-section.fields.name.label"),
            placeholder: t("index.contact-section.fields.name.placeholder"),
            required: true,
            modelValue: contactName,
            validator: validateRequired,
          },
          {
            type: "email",
            name: "contact-email",
            label: t("index.contact-section.fields.email.label"),
            placeholder: t("index.contact-section.fields.email.placeholder"),
            required: true,
            modelValue: contactEmail,
            validator: validateEmail,
          },
        ],
      },
      {
        items: [
          {
            type: "text",
            name: "contact-subject",
            label: t("index.contact-section.fields.subject.label"),
            placeholder: t("index.contact-section.fields.subject.placeholder"),
            required: true,
            modelValue: contactSubject,
            validator: validateRequired,
          },
        ],
      },
      {
        items: [
          {
            type: "textarea",
            name: "contact-message",
            label: t("index.contact-section.fields.message.label"),
            placeholder: t("index.contact-section.fields.message.placeholder"),
            required: true,
            min: 3,
            modelValue: contactMessage,
            validator: validateRequired,
          },
        ],
      },
      {
        items: [
          {
            type: "submit",
            name: "contact-submit",
            label: t("index.contact-section.submit"),
            buttonProps: {
              type: "submit",
              size: "default",
              variant: "primary",
              hoverEffect: "opacity",
            },
          },
        ],
      },
    ],
  }));

  const handleContactSubmit = () => {
    isContactSubmitted.value = true;
  };
</script>

<template>
  <section :class="BLOCK">
    <Breadcrumb />
    <h1 :class="`${BLOCK}__title`">{{ t("index.contact-section.title") }}</h1>
    <div id="contact" :class="`${BLOCK}__container`">
      <div>
        <div :class="`${BLOCK}__core-text`">
          <p>{{ t("index.contact-section.description") }}</p>
        </div>
      </div>
      <BaseForm :composition="contactFormComposition" @submit="handleContactSubmit" />
      <p v-if="isContactSubmitted" :class="`${BLOCK}__contact-success`">
        {{ t("index.contact-section.success") }}
      </p>
      <div :class="`${BLOCK}__image-container`">
        <Icon :class="`${BLOCK}__image`" name="my-icon:nuxt" size="500" />
      </div>
    </div>
  </section>
</template>

<style lang="scss" scoped>
  .contact {
    @include container($default-max-width, $spacing);

    margin-top: $header-height + $spacing;

    &__title {
      font-size: 2.5rem;
      font-weight: $font-weight-bold;
      margin-block: 1rem;
    }

    &__container {
      position: relative;
    }

    &__image-container {
      right: 0;
      bottom: -10rem;
      position: absolute;
      pointer-events: none;
    }

    &__image {
      opacity: 0.025;
      color: $color-primary;
    }
  }
</style>
