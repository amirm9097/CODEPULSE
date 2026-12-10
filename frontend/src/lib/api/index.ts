import { DEMO_MODE } from "../config";
import { apiServices, ApiServices } from "./services";
import { demoServices } from "./mock/demoData";

/**
 * Demo Mode resolution:
 *  - NEXT_PUBLIC_DEMO_MODE=true forces mock services.
 *  - Otherwise the real API is used; callers may catch a network error and
 *    switch to `demoServices` as a labelled fallback (see useDemoFallback).
 */
export const api: ApiServices = DEMO_MODE ? demoServices : apiServices;
export const isDemo = DEMO_MODE;
export { apiServices, demoServices };
export type { ApiServices };

/** Wrap a live call so an unreachable backend degrades to demo data. */
export async function withDemoFallback<T>(
  live: () => Promise<T>, demo: () => Promise<T>,
): Promise<{ data: T; demo: boolean }> {
  if (DEMO_MODE) return { data: await demo(), demo: true };
  try {
    return { data: await live(), demo: false };
  } catch (e) {
    if (e instanceof TypeError) return { data: await demo(), demo: true }; // network failure only
    throw e;
  }
}
