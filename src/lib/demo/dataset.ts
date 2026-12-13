import type { NewCapacityListing } from "@/lib/domain/capacity";

/** The shipment to enter during the one-minute Idea Forge demo (all times are GMT/UTC). */
export const DEMO_SHIPMENT_REQUIREMENTS = {
  origin: "London",
  destination: "Manchester",
  readyAt: "2026-12-13T16:00:00.000Z",
  deadlineAt: "2026-12-25T12:00:00.000Z",
  weightKg: 50,
  dimensionsCm: { length: 100, width: 100, height: 100 },
} as const;

export type DemoListingSpec = { name: string; input: NewCapacityListing };

const carrierDetails = [
  { name: "Meridian Road Freight", departureAt: "2026-12-13T16:30:00.000Z", arrivalAt: "2026-12-13T20:00:00.000Z", base: 2_300, perKg: 20 },
  { name: "SwiftPeak Couriers", departureAt: "2026-12-14T04:00:00.000Z", arrivalAt: "2026-12-14T09:00:00.000Z", base: 2_700, perKg: 24 },
  { name: "Northway Logistics", departureAt: "2026-12-15T10:00:00.000Z", arrivalAt: "2026-12-15T14:00:00.000Z", base: 1_800, perKg: 30 },
  { name: "Cedarline Haulage", departureAt: "2026-12-16T12:00:00.000Z", arrivalAt: "2026-12-16T17:00:00.000Z", base: 3_500, perKg: 20 },
  { name: "Redbridge Transport", departureAt: "2026-12-18T07:00:00.000Z", arrivalAt: "2026-12-18T12:00:00.000Z", base: 2_600, perKg: 28 },
  { name: "Albion Freight", departureAt: "2026-12-19T13:00:00.000Z", arrivalAt: "2026-12-19T19:00:00.000Z", base: 3_000, perKg: 24 },
  { name: "Pennine Express", departureAt: "2026-12-21T09:00:00.000Z", arrivalAt: "2026-12-21T15:00:00.000Z", base: 4_200, perKg: 22 },
  { name: "Atlas Parcel and Pallet", departureAt: "2026-12-22T11:00:00.000Z", arrivalAt: "2026-12-22T18:00:00.000Z", base: 3_300, perKg: 30 },
  { name: "Northstar Carriers", departureAt: "2026-12-23T14:00:00.000Z", arrivalAt: "2026-12-23T21:00:00.000Z", base: 4_700, perKg: 24 },
  { name: "Crown Road Services", departureAt: "2026-12-24T06:00:00.000Z", arrivalAt: "2026-12-24T11:00:00.000Z", base: 5_000, perKg: 35 },
] as const;

/** Fixed carrier capacity for the recorded shipment; deterministic across reset times and zones. */
export function buildDemoListings(): DemoListingSpec[] {
  return carrierDetails.map(({ name, departureAt, arrivalAt, base, perKg }, index) => ({
    name,
    input: {
      mode: "road",
      origin: DEMO_SHIPMENT_REQUIREMENTS.origin,
      destination: DEMO_SHIPMENT_REQUIREMENTS.destination,
      departureAt,
      arrivalAt,
      recurrence: "one_off",
      recurrenceRule: null,
      totalCapacityKg: 1_000 + index * 100,
      maxItemWeightKg: 500,
      maxDimensionsCm: { length: 200, width: 200, height: 200 },
      basePricePence: base,
      pricePerKgPence: perKg,
      distanceKm: 335,
      acceptsDangerousGoods: false,
      acceptsFragile: true,
      isReturnLeg: index % 3 === 0,
      status: "active",
    },
  }));
}
