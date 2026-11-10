// stores/theme.ts
import { defineStore } from "pinia";

type ThemeMode = "light" | "dark" | "system";

export const useThemeStore = defineStore("theme", () => {
  const mode = ref<ThemeMode>("system"); // user choice
  const isDark = ref(false); // applied theme

  function getSystemPrefersDark(): boolean {
    if (import.meta.server) return false;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? false;
  }

  function computeIsDark(m: ThemeMode): boolean {
    if (m === "dark") return true;
    if (m === "light") return false;
    return getSystemPrefersDark();
  }

  function applyToDom(dark: boolean) {
    if (import.meta.server) return;
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
  }

  function setMode(m: ThemeMode) {
    mode.value = m;
    isDark.value = computeIsDark(m);
    applyToDom(isDark.value);

    if (import.meta.client) {
      localStorage.setItem("theme:mode", m);
    }
  }

  function init() {
    if (import.meta.server) return;

    const saved = localStorage.getItem("theme:mode") as ThemeMode | null;
    if (saved === "light" || saved === "dark" || saved === "system") {
      mode.value = saved;
    } else {
      mode.value = "system";
    }

    isDark.value = computeIsDark(mode.value);
    applyToDom(isDark.value);

    const mql = window.matchMedia?.("(prefers-color-scheme: dark)");
    if (!mql) return;

    const handler = () => {
      if (mode.value !== "system") return;
      isDark.value = computeIsDark("system");
      applyToDom(isDark.value);
    };

    if ("addEventListener" in mql) mql.addEventListener("change", handler);
    else (mql as any).addListener(handler);
  }

  return { mode, isDark, setMode, init };
});
