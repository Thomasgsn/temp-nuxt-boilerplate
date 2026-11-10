// Mirrors the SCSS breakpoints in app/assets/styles/lib/variables/_breakpoints.scss
const BREAKPOINTS = {
  "4xs": 320,
  "3xs": 360,
  "2xs": 416,
  xs: 512,
  s: 640,
  m: 768,
  l: 864,
  xl: 1024,
  "2xl": 1200,
  "3xl": 1330,
  "4xl": 1440,
} as const;

type Breakpoint = keyof typeof BREAKPOINTS;

export function useBreakpoint() {
  const width = ref(0);

  const update = () => {
    width.value = window.innerWidth;
  };

  onMounted(() => {
    update();
    window.addEventListener("resize", update, { passive: true });
  });

  onUnmounted(() => {
    window.removeEventListener("resize", update);
  });

  // Current breakpoint: largest that matches
  const current = computed((): Breakpoint => {
    const entries = (Object.entries(BREAKPOINTS) as [Breakpoint, number][]).toReversed();
    return entries.find(([, min]) => width.value >= min)?.[0] ?? "4xs";
  });

  // Returns a computed that is true when the viewport is at least `bp`
  const is = (bp: Breakpoint) => computed(() => width.value >= BREAKPOINTS[bp]);

  return {
    width: readonly(width),
    current,
    is,
    is4xs: computed(() => width.value >= BREAKPOINTS["4xs"]),
    is3xs: computed(() => width.value >= BREAKPOINTS["3xs"]),
    is2xs: computed(() => width.value >= BREAKPOINTS["2xs"]),
    isXs: computed(() => width.value >= BREAKPOINTS.xs),
    isS: computed(() => width.value >= BREAKPOINTS.s),
    isM: computed(() => width.value >= BREAKPOINTS.m),
    isL: computed(() => width.value >= BREAKPOINTS.l),
    isXl: computed(() => width.value >= BREAKPOINTS.xl),
    is2xl: computed(() => width.value >= BREAKPOINTS["2xl"]),
    is3xl: computed(() => width.value >= BREAKPOINTS["3xl"]),
    is4xl: computed(() => width.value >= BREAKPOINTS["4xl"]),
  };
}
