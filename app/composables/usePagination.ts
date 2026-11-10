interface PaginationOptions {
  perPage?: number;
}

/**
 * Client-side pagination over a reactive list.
 *
 * Usage:
 *   const { paginated, page, pages, next, prev, goTo } = usePagination(items, { perPage: 10 })
 */
export function usePagination<T>(items: MaybeRef<T[]>, options: PaginationOptions = {}) {
  const page = ref(1);
  const perPage = ref(options.perPage ?? 10);

  const list = computed(() => unref(items));
  const total = computed(() => list.value.length);
  const pages = computed(() => Math.max(1, Math.ceil(total.value / perPage.value)));

  const paginated = computed<T[]>(() => {
    const start = (page.value - 1) * perPage.value;
    return list.value.slice(start, start + perPage.value);
  });

  function goTo(n: number) {
    page.value = Math.min(Math.max(1, n), pages.value);
  }

  function next() {
    goTo(page.value + 1);
  }

  function prev() {
    goTo(page.value - 1);
  }

  const hasNext = computed(() => page.value < pages.value);
  const hasPrev = computed(() => page.value > 1);

  // Reset to page 1 when the source list changes
  watch(list, () => {
    page.value = 1;
  });

  return {
    page,
    perPage,
    total: readonly(total),
    pages: readonly(pages),
    paginated,
    goTo,
    next,
    prev,
    hasNext,
    hasPrev,
  };
}
