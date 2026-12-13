import { describe, expect, it } from "vitest";
import { DEMO_SHIPMENT_REQUIREMENTS, buildDemoListings } from "@/lib/demo/dataset";

describe("demo carrier dataset", () => {
  it("defines the requested GMT shipment window and package", () => {
    expect(DEMO_SHIPMENT_REQUIREMENTS).toEqual({
      origin: "London",
      destination: "Manchester",
      readyAt: "2026-12-13T16:00:00.000Z",
      deadlineAt: "2026-12-25T12:00:00.000Z",
      weightKg: 50,
      dimensionsCm: { length: 100, width: 100, height: 100 },
    });
  });

  it("provides ten unique active road carriers that fit the request window", () => {
    const carriers = buildDemoListings();
    const { readyAt, deadlineAt, weightKg, dimensionsCm } = DEMO_SHIPMENT_REQUIREMENTS;

    expect(carriers).toHaveLength(10);
    expect(new Set(carriers.map((carrier) => carrier.name)).size).toBe(10);
    expect(new Set(carriers.map((carrier) => carrier.input.arrivalAt)).size).toBe(10);
    const quotedTotalsPence = carriers.map(
      ({ input }) => input.basePricePence + input.pricePerKgPence * weightKg,
    );
    expect(quotedTotalsPence).toEqual([2_000, 4_000, 6_000, 8_000, 10_000, 12_000, 14_000, 16_000, 18_000, 20_000]);
    expect(new Set(quotedTotalsPence).size).toBe(10);
    for (const { input } of carriers) {
      expect(input).toMatchObject({ mode: "road", origin: "London", destination: "Manchester", status: "active" });
      expect(input.totalCapacityKg).toBeGreaterThanOrEqual(weightKg);
      expect(input.maxItemWeightKg).toBeGreaterThanOrEqual(weightKg);
      expect(input.maxDimensionsCm.length).toBeGreaterThanOrEqual(dimensionsCm.length);
      expect(input.maxDimensionsCm.width).toBeGreaterThanOrEqual(dimensionsCm.width);
      expect(input.maxDimensionsCm.height).toBeGreaterThanOrEqual(dimensionsCm.height);
      expect(Date.parse(input.departureAt)).toBeGreaterThanOrEqual(Date.parse(readyAt));
      expect(Date.parse(input.arrivalAt)).toBeLessThanOrEqual(Date.parse(deadlineAt));
    }
    expect(carriers[0].input.arrivalAt).toBe("2026-12-13T20:00:00.000Z");
    expect(carriers.at(-1)?.input.arrivalAt).toBe("2026-12-24T11:00:00.000Z");
  });
});
