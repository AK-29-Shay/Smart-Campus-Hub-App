import { describe, it, expect } from "vitest";
import { cn, formatDate } from "./utils";

describe("utils", () => {
  it("merges conditional Tailwind class names", () => {
    const isHidden = false;
    expect(cn("p-2", "p-4", isHidden && "hidden", "text-sm")).toBe("p-4 text-sm");
  });

  it("formats ISO dates into readable strings", () => {
    const formatted = formatDate("2026-12-24T09:00:00.000Z");
    expect(formatted).toContain("2026");
    expect(formatted).toMatch(/Dec/);
  });
});
