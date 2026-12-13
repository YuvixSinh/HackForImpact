import type { Repositories } from "@/lib/db/repositories";
import type { Id } from "@/lib/domain/common";
import { buildDemoListings, DEMO_SHIPMENT_REQUIREMENTS } from "./dataset";

export type SeedDeps = { repos: Repositories; now?: Date };

export type DemoCarrierSummary = {
  name: string;
  accountId: Id;
  listingId: Id;
  departureAt: string;
  arrivalAt: string;
  totalPricePence: number;
};

export type DemoSeedSummary = { seededAt: string; carriers: DemoCarrierSummary[] };

/** Creates only mock provider accounts and their listings; it creates no sign-in users or activity. */
export async function seedDemo({ repos, now = new Date() }: SeedDeps): Promise<DemoSeedSummary> {
  const carriers: DemoCarrierSummary[] = [];
  for (const [index, spec] of buildDemoListings().entries()) {
    const account = await repos.accounts.create({
      kind: "provider",
      shipperType: null,
      name: spec.name,
      // These opaque owners are repository membership references, not auth users or credentials.
      ownerUserId: `demo-carrier-owner-${index + 1}`,
    });
    const listing = await repos.capacity.create({ accountId: account.id }, spec.input);
    carriers.push({
      name: spec.name,
      accountId: account.id,
      listingId: listing.id,
      departureAt: listing.departureAt,
      arrivalAt: listing.arrivalAt,
      totalPricePence:
        listing.basePricePence + listing.pricePerKgPence * DEMO_SHIPMENT_REQUIREMENTS.weightKg,
    });
  }

  return { seededAt: now.toISOString(), carriers };
}
