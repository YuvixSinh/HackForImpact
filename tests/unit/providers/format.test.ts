import { describe, expect, it } from "vitest";
import { formatDateTime, toDateTimeLocal } from "@/components/provider/format";

describe("provider time formatting", () => {
  it("formats schedule times in GMT", () => {
    expect(formatDateTime("2026-12-13T16:00:00.000Z")).toContain("GMT");
    expect(toDateTimeLocal("2026-12-13T16:00:00.000Z")).toBe("2026-12-13T16:00");
  });
});
