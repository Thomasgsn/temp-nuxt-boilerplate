import type { Toast, ToastState } from "~/types/components/Toast";

const toasts = ref<Toast[]>([]);

export function useToast() {
  function add(message: string, type: ToastState = "info", duration = 4000): string {
    const id = Math.random().toString(36).slice(2);
    toasts.value.push({ id, message, type, duration });
    if (duration > 0) setTimeout(() => remove(id), duration);
    return id;
  }

  function remove(id: string) {
    const idx = toasts.value.findIndex((t: any) => t.id === id);
    if (idx !== -1) toasts.value.splice(idx, 1);
  }

  const success = (msg: string, duration?: number) => add(msg, "success", duration);
  const error = (msg: string, duration?: number) => add(msg, "error", duration);
  const warning = (msg: string, duration?: number) => add(msg, "warning", duration);
  const info = (msg: string, duration?: number) => add(msg, "info", duration);

  return { toasts: readonly(toasts), add, remove, success, error, warning, info };
}
