<script lang="ts" setup>
  import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
  import type { BaseModalProps } from "~/types/components/Modal";
  import { Portals } from "~/types/enums/Portals";

  const props = withDefaults(defineProps<BaseModalProps>(), {
    isOpen: false,
    position: "center",
    overlay: "dark",
    ariaLabel: undefined,
  });

  const emit = defineEmits(["close", "onOpen"]);

  const BLOCK = "modal";
  const dialog = useTemplateRef<HTMLDialogElement>("dialog");

  const scrollPosition = ref(0);
  const scrollElement = ref(
    import.meta.client ? document.scrollingElement || document.documentElement : null,
  );

  const handleKey = (event: KeyboardEvent) => {
    if (event.key === "Escape" && props.isOpen) emit("close");
  };

  onMounted(() => {
    document.addEventListener("keydown", handleKey);
  });

  onBeforeUnmount(() => {
    document.body.style.overflow = "";
    document.removeEventListener("keydown", handleKey);
    (document.querySelector(`.modal__close`) as HTMLElement)?.blur();
  });

  watch(
    () => props.isOpen,
    (value) => {
      if (!import.meta.client || !scrollElement.value) return;

      if (value) {
        emit("onOpen");
        scrollPosition.value = scrollElement.value.scrollTop;

        // block scroll
        (scrollElement.value as HTMLElement).style.scrollBehavior = "auto";
        document.body.style.position = "fixed";
        document.body.style.top = `-${scrollPosition.value}px`;
        document.body.style.left = "0";
        document.body.style.right = "0";
        document.body.style.width = "100%";

        document.body.style.overflow = "hidden";

        nextTick(() => {
          dialog.value?.showModal();
        });
      } else {
        dialog.value?.close();
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.left = "";
        document.body.style.right = "";
        document.body.style.width = "";

        (scrollElement.value as HTMLElement).scrollTop = scrollPosition.value;
        (scrollElement.value as HTMLElement).style.scrollBehavior = "";

        document.body.style.overflow = "";
      }
    },
  );
</script>

<template>
  <client-only>
    <div :class="BLOCK">
      <Teleport :to="`#${Portals.modal}`">
        <transition name="modal-anim">
          <dialog
            v-if="isOpen"
            ref="dialog"
            :class="`${BLOCK}__wrapper`"
            :aria-label="ariaLabel"
            @cancel.prevent="$emit('close')"
          >
            <div
              :class="[`${BLOCK}__overlay`, `${BLOCK}__overlay--${overlay}`]"
              @click="$emit('close')"
              @keydown="handleKey"
            />
            <div :class="[`${BLOCK}__content`, `${BLOCK}__content--${position}`]">
              <slot />
            </div>
          </dialog>
        </transition>
      </Teleport>
    </div>
  </client-only>
</template>
