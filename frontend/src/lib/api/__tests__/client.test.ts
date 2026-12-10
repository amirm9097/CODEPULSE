import { tokenStore } from "../http";

describe("tokenStore", () => {
  beforeEach(() => localStorage.clear());

  it("stores and clears tokens", () => {
    tokenStore.set("a", "r");
    expect(tokenStore.access).toBe("a");
    expect(tokenStore.refresh).toBe("r");
    tokenStore.clear();
    expect(tokenStore.access).toBeNull();
  });
});

describe("demo fallback", () => {
  it("resolves demo data when live throws a network TypeError", async () => {
    const { withDemoFallback } = await import("../index");
    const { data, demo } = await withDemoFallback(
      async () => { throw new TypeError("fetch failed"); },
      async () => "demo",
    );
    expect(data).toBe("demo");
    expect(demo).toBe(true);
  });
});
