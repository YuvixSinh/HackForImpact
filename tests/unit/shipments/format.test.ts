import { describe, expect, it } from "vitest";
import { formatDateTime } from "@/components/shipments/format";

describe("shipment time formatting", () => {
  it("formats option times in GMT", () => {
    expect(formatDateTime("2026-12-13T16:00:00.000Z")).toContain("GMT");
  });
});
