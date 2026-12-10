"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { DEMO_MODE } from "@/lib/config";
import { ApiError } from "@/lib/api/types";

const inflight = new Map<string, Promise<unknown>>();

interface ResourceState<T> {
  data: T | null; loading: boolean; error: string | null; demo: boolean;
}

/**
 * Fetches a resource with loading/error state, de-duplicates concurrent calls
 * for the same key, and falls back to demo data when the backend is
 * unreachable (network error only, never on a 4xx/5xx response).
 */
export function useApiResource<T>(
  key: string,
  live: () => Promise<T>,
  demo: () => Promise<T>,
): ResourceState<T> & { reload: () => void } {
  const [state, setState] = useState<ResourceState<T>>({
    data: null, loading: true, error: null, demo: DEMO_MODE,
  });
  const mounted = useRef(true);
  const [nonce, setNonce] = useState(0);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  const run = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    if (DEMO_MODE) {
      const data = await demo();
      if (mounted.current) setState({ data, loading: false, error: null, demo: true });
      return;
    }

    const cacheKey = `${key}:${nonce}`;
    let promise = inflight.get(cacheKey) as Promise<T> | undefined;
    if (!promise) {
      promise = live();
      inflight.set(cacheKey, promise);
      promise.finally(() => inflight.delete(cacheKey));
    }

    try {
      const data = await promise;
      if (mounted.current) setState({ data, loading: false, error: null, demo: false });
    } catch (error) {
      if (error instanceof TypeError) {
        const data = await demo();
        if (mounted.current) setState({ data, loading: false, error: null, demo: true });
        return;
      }
      const message =
        error instanceof ApiError ? error.message : "Unable to load this data.";
      if (mounted.current) {
        setState((prev) => ({ ...prev, loading: false, error: message }));
      }
    }
  }, [key, nonce, live, demo]);

  useEffect(() => { void run(); }, [run]);

  return { ...state, reload: () => setNonce((n) => n + 1) };
}
