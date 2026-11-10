interface UseApiOptions<T> {
  // Run the request immediately on mount (default: true)
  immediate?: boolean;
  // Transform the raw response before storing in `data`
  transform?: (raw: unknown) => T;
  // Called when the request fails
  onError?: (err: Error) => void;
}

/**
 * Thin wrapper around $fetch with reactive data/error/pending state.
 *
 * Usage:
 *   const { data, pending, error, execute } = useApi<User[]>('/users')
 *   const { data, execute } = useApi<User>('/users/1', { immediate: false })
 *   await execute()
 */
export function useApi<T = unknown>(
  url: MaybeRef<string>,
  options: UseApiOptions<T> & RequestInit = {},
) {
  const config = useRuntimeConfig();

  const data = ref<T | null>(null) as Ref<T | null>;
  const error = ref<Error | null>(null);
  const pending = ref(false);

  const { immediate = true, transform, onError, ...fetchOptions } = options;

  async function execute(overrideUrl?: string): Promise<T | null> {
    pending.value = true;
    error.value = null;
    try {
      const resolved = overrideUrl ?? unref(url);
      const base = (config.public.API_URL as string) ?? "";
      const fullUrl = resolved.startsWith("http") ? resolved : `${base}${resolved}`;
      const raw = await $fetch(fullUrl, fetchOptions as Parameters<typeof $fetch>[1]);
      data.value = transform ? transform(raw) : (raw as T);
      return data.value;
    } catch (e) {
      error.value = e instanceof Error ? e : new Error(String(e));
      onError?.(error.value);
      return null;
    } finally {
      pending.value = false;
    }
  }

  if (immediate && import.meta.client) execute();

  return {
    data,
    error: readonly(error),
    pending: readonly(pending),
    execute,
    refresh: execute,
  };
}
