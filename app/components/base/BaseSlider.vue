<script lang="ts" setup>
  import { useI18n } from "vue-i18n";
  import { NuxtLink } from "#components";
  import BaseButton from "~/components/base/BaseButton.vue";
  import type { BaseSliderProps, SliderItem } from "~/types/components/Slider";

  const props = withDefaults(defineProps<BaseSliderProps>(), {
    items: () => [],
    wholeCardLink: false,
    gap: false,
    leftArrow: "line-md:arrow-left",
    rightArrow: "line-md:arrow-right",
    leftPadding: false,
    rightPadding: false,
    arrowColor: "var(--primary-color)",
    arrowPadding: "small",
    arrowBackgroundColor: "",
    arrowTextColor: "",
    arrowHoverEffect: "shrink",
    allArrowLeftPosition: false,
    allArrowRightPosition: false,
    progressBarPosition: "top",
    imageSameHeight: false,
    hideProgressBar: false,
    hideProgressPercentage: false,
    hideImage: false,
    hideTitle: false,
    hideText: false,
    hideArrow: false,
    hideCta: false,
    cardClass: "",
    arrowClass: "",
    imageClass: "",
    titleClass: "",
    textClass: "",
    ctaClass: "",
    disableKeyboardNavigation: false,
    shuffle: false,
    autoPlay: false,
    autoPlayDelay: 2000,
  });

  const BLOCK = "base-slider";

  const { t } = useI18n();

  const inner = ref<HTMLElement | null>(null);
  const progression = ref(0);
  const leftArrowDisabled = ref(true);
  const rightArrowDisabled = ref(false);

  let rafId: number | null = null;

  let autoPlayInterval: number | null = null;
  let prefersReducedMotionQuery: MediaQueryList | null = null;

  const getArrowProps = (direction: "left" | "right" = "left") => {
    return {
      props: {
        style: arrowStyle.value,
        icon: direction === "left" ? props.leftArrow : props.rightArrow,
        disabled: direction === "left" ? leftArrowDisabled.value : rightArrowDisabled.value,
        ariaLabel: direction === "left" ? t("previous") : t("next"),
        ...(props.arrowBackgroundColor === "" &&
          props.arrowTextColor === "" && { color: props.arrowColor }),
        hoverEffect: props.arrowHoverEffect,
        size: "squared" as "default" | "fit" | "full-width" | "squared" | undefined,
        class: [
          `${BLOCK}__arrow ${BLOCK}__arrow-${direction}`,
          { [`${BLOCK}__arrow-${direction}--both-left`]: props.allArrowLeftPosition },
          { [`${BLOCK}__arrow-${direction}--both-right`]: props.allArrowRightPosition },
          props.arrowClass,
        ],
      },
    };
  };

  const getLinkProps = (item: SliderItem) => {
    if (!item.link || !props.wholeCardLink) {
      return { is: "div", props: {} };
    }

    return {
      is: NuxtLink,
      props: {
        to: item.link,
        target: item.target,
      },
    };
  };

  const getCtaProps = (item: SliderItem) => {
    if (!item.link || props.wholeCardLink) {
      return { is: "div", props: {} };
    }

    return {
      is: BaseButton,
      props: {
        tag: "NuxtLink",
        to: item.link,
        target: item.target,
        class: `${BLOCK}__cta ${props.ctaClass}`,
        icon: item.ctaIcon,
        label: item.ctaText,
        size: item.ctaText ? "default" : "squared",
      },
    };
  };

  const items = computed<SliderItem[]>(() => {
    const result = [...props.items];

    if (!props.shuffle) {
      return result;
    }

    for (let i = result.length - 1; i > 0; i -= 1) {
      const j = getStableIndex(result, i);
      [result[i], result[j]] = [result[j]!, result[i]!];
    }

    return result;
  });

  const arrowStyle = computed(() => ({
    ...(props.arrowBackgroundColor && { background: props.arrowBackgroundColor }),
    ...(props.arrowTextColor && { color: props.arrowTextColor }),
  }));

  const hashString = (value: string) => {
    let hash = 0;

    for (let i = 0; i < value.length; i += 1) {
      hash = Math.imul(31, hash) + value.charCodeAt(i);
    }

    return Math.abs(hash);
  };

  const getStableIndex = (list: SliderItem[], index: number) => {
    const signature = list.map((item) => item.id ?? item.title ?? item.link ?? "").join("|");

    return hashString(`${signature}:${index}`) % (index + 1);
  };

  const getVisibleChildren = (): HTMLElement[] => {
    if (!inner.value) return [];

    return Array.from(inner.value.children).filter(
      (child) => !(child instanceof HTMLElement && child.getAttribute("aria-hidden") === "true"),
    ) as HTMLElement[];
  };

  const getScrollStep = () => {
    if (!inner.value) return 0;

    const children = getVisibleChildren();
    const firstItem = children[0];

    if (!firstItem) return 0;

    const style = window.getComputedStyle(inner.value);
    const gap = parseFloat(style.columnGap || style.gap || "0");

    return firstItem.offsetWidth + gap;
  };

  const updateArrowState = (scrollLeft: number, maxScroll: number) => {
    leftArrowDisabled.value = scrollLeft <= 1;
    rightArrowDisabled.value = scrollLeft >= maxScroll - 1;
  };

  const updateState = () => {
    if (rafId !== null) return;

    rafId = window.requestAnimationFrame(() => {
      rafId = null;

      if (!inner.value) return;

      const scrollLeft = inner.value.scrollLeft;
      const maxScroll = Math.max(inner.value.scrollWidth - inner.value.clientWidth, 0);

      updateProgression(scrollLeft, maxScroll);
      updateArrowState(scrollLeft, maxScroll);
    });
  };

  const updateProgression = (scrollLeft: number, maxScroll: number) => {
    progression.value = maxScroll > 0 ? (scrollLeft / maxScroll) * 100 : 0;
  };

  const scrollByStep = (direction: 1 | -1) => {
    const step = getScrollStep();
    if (!step || !inner.value) return;

    inner.value.scrollBy({
      left: step * direction,
      behavior: "smooth",
    });
  };

  const handleKeydown = (event: KeyboardEvent) => {
    if (props.disableKeyboardNavigation) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByStep(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByStep(-1);
    }
  };

  const startAutoPlay = () => {
    if (prefersReducedMotionQuery?.matches) return;

    stopAutoPlay();

    autoPlayInterval = window.setInterval(() => {
      scrollByStep(1);
    }, props.autoPlayDelay);
  };

  const stopAutoPlay = () => {
    if (autoPlayInterval !== null) {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }
  };

  onMounted(async () => {
    prefersReducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (props.autoPlay) {
      startAutoPlay();
      inner.value?.addEventListener("mouseenter", stopAutoPlay);
      inner.value?.addEventListener("mouseleave", startAutoPlay);
    }
    inner.value?.addEventListener("scroll", updateState, { passive: true });
    window.addEventListener("resize", updateState);

    await nextTick();
    if (inner.value) {
      inner.value.scrollLeft = 0;
      updateState();
    }
  });

  onBeforeUnmount(() => {
    stopAutoPlay();
    inner.value?.removeEventListener("scroll", updateState);
    inner.value?.removeEventListener("mouseenter", stopAutoPlay);
    inner.value?.removeEventListener("mouseleave", startAutoPlay);
    window.removeEventListener("resize", updateState);
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  });
</script>

<template>
  <section :class="BLOCK">
    <div
      v-if="!hideProgressBar && progressBarPosition === 'top'"
      :class="`${BLOCK}__progress-bar-container`"
    >
      <p v-if="!hideProgressPercentage" :class="`${BLOCK}__progress-percentage`">
        {{ `${progression.toFixed()}%` }}
      </p>
      <div :class="`${BLOCK}__progress-bar`">
        <div :class="`${BLOCK}__progression`" :style="{ width: `${progression}%` }" />
      </div>
    </div>

    <div
      v-if="!hideArrow"
      :class="[
        `${BLOCK}__arrows-container`,
        {
          [`${BLOCK}__arrows-container--padding-${arrowPadding}`]: arrowPadding,
        },
      ]"
    >
      <BaseButton v-bind="getArrowProps('left').props" @click="scrollByStep(-1)" />
      <BaseButton v-bind="getArrowProps('right').props" @click="scrollByStep(1)" />
    </div>

    <div
      ref="inner"
      :class="[
        `${BLOCK}__inner`,
        { [`${BLOCK}__inner--whole-card-link`]: wholeCardLink },
        { [`${BLOCK}__inner--left-padding`]: leftPadding },
        { [`${BLOCK}__inner--right-padding`]: rightPadding },
      ]"
      :style="{ gap: gap ? `${gap}rem` : '0' }"
      aria-label="Slider"
      role="region"
      tabindex="0"
      @keydown="handleKeydown"
    >
      <div v-if="leftPadding" aria-hidden="true" />
      <component
        :is="getLinkProps(item).is"
        v-for="(item, index) in items"
        :key="item.id ?? `${index}-${item.title ?? 'item'}`"
        :class="`${BLOCK}__item ${cardClass}`"
        v-bind="getLinkProps(item).props"
      >
        <div :class="`${BLOCK}__image-container`">
          <slot name="preview" :item="item">
            <NuxtImg
              v-if="!hideImage && item.image"
              :alt="item.alt || item.title || ''"
              :class="`${BLOCK}__image ${imageClass}`"
              :src="item.image"
              :style="{ height: imageSameHeight ? `${imageSameHeight}rem` : 'auto' }"
              loading="lazy"
            />
          </slot>
        </div>

        <h6 v-if="!hideTitle" :class="`${BLOCK}__title ${titleClass}`">
          {{ item.title }}
        </h6>

        <p v-if="!hideText" :class="`${BLOCK}__paragraph ${textClass}`">
          {{ item.description }}
        </p>

        <component
          :is="getCtaProps(item).is"
          v-if="!hideCta && (item.ctaText || item.ctaIcon)"
          v-bind="getCtaProps(item).props"
        />
      </component>

      <div v-if="rightPadding" aria-hidden="true" />
    </div>

    <div
      v-if="!hideProgressBar && progressBarPosition === 'bottom'"
      :class="`${BLOCK}__progress-bar-container`"
    >
      <p v-if="!hideProgressPercentage" :class="`${BLOCK}__progress-percentage`">
        {{ `${progression.toFixed()}%` }}
      </p>
      <div :class="`${BLOCK}__progress-bar`">
        <div :class="`${BLOCK}__progression`" :style="{ width: `${progression}%` }" />
      </div>
    </div>
  </section>
</template>
