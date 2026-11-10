export function useScroll(paused?: Ref<boolean>) {
  const isScrolled = ref(false);
  const progress = ref(0);
  let rafId: number | null = null;

  const onScroll = () => {
    if (rafId !== null) return;
    rafId = requestAnimationFrame(() => {
      rafId = null;
      isScrolled.value = window.scrollY > 0;
      if (!paused?.value) {
        const max = document.body.scrollHeight - window.innerHeight;
        progress.value = max > 0 ? (window.scrollY / max) * 100 : 0;
      }
    });
  };

  onMounted(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  });

  onBeforeUnmount(() => {
    window.removeEventListener("scroll", onScroll);
    if (rafId !== null) cancelAnimationFrame(rafId);
  });

  return { isScrolled, progress };
}
