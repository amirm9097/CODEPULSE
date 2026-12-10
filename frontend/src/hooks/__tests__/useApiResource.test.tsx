import { renderHook, waitFor } from "@testing-library/react";
import { useApiResource } from "@/hooks/useApiResource";

jest.mock("@/lib/config", () => ({ DEMO_MODE: false, API_URL: "http://test/api" }));

describe("useApiResource", () => {
  it("returns live data on success", async () => {
    const { result } = renderHook(() =>
      useApiResource("k1", async () => "live", async () => "demo"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toBe("live");
    expect(result.current.demo).toBe(false);
  });

  it("falls back to demo data on a network TypeError", async () => {
    const { result } = renderHook(() =>
      useApiResource("k2",
        async () => { throw new TypeError("fetch failed"); },
        async () => "demo"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.data).toBe("demo");
    expect(result.current.demo).toBe(true);
  });

  it("surfaces an error message on an API failure", async () => {
    const { result } = renderHook(() =>
      useApiResource("k3",
        async () => { throw new Error("boom"); },
        async () => "demo"));
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.error).toBeTruthy();
    expect(result.current.data).toBeNull();
  });
});
