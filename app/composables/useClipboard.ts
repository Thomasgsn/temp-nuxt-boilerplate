export function useClipboard() {
  const copied = ref(false);
  let timeout: ReturnType<typeof setTimeout>;

  async function copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      copied.value = true;
      clearTimeout(timeout);
      timeout = setTimeout(() => (copied.value = false), 2000);
    } catch {
      copied.value = false;
    }
  }

  onUnmounted(() => clearTimeout(timeout));

  return { copy, copied: readonly(copied) };
}
