import { percent, signed, formatDate } from "@/lib/format";

describe("format helpers", () => {
  it("caps percent at 100 and floors at 0", () => {
    expect(percent(5, 10)).toBe(50);
    expect(percent(20, 10)).toBe(100);
    expect(percent(3, 0)).toBe(0);
  });

  it("prefixes positive numbers with +", () => {
    expect(signed(34)).toBe("+34");
    expect(signed(-15)).toBe("-15");
  });

  it("renders a dash for null dates", () => {
    expect(formatDate(null)).toBe("—");
  });
});
