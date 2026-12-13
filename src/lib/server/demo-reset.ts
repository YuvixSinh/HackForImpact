import "server-only";
import { randomBytes } from "node:crypto";
import { createDemoUserStore } from "@/lib/auth/demo-users";
import { createAuthService } from "@/lib/auth/service";
import { createInMemoryRepositories } from "@/lib/db/memory";
import { seedDemo, type DemoSeedSummary } from "@/lib/demo/seed";
import type { AppContext } from "./app-context";

const holder = globalThis as typeof globalThis & {
  __autoshipContext?: AppContext;
  __autoshipDemoCarriers?: DemoSeedSummary["carriers"];
};

// Mirrors app-context.ts: AUTH_SECRET when set, otherwise a per-process development secret.
const devSecret = randomBytes(32).toString("hex");
function sessionSecret(): string {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 32) return secret;
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET (at least 32 characters) is required in production.");
  }
  return devSecret;
}

/** Reset is allowed outside production, or when DEMO_RESET_ENABLED=true is set explicitly. */
export function isDemoResetAllowed(env: Record<string, string | undefined> = process.env): boolean {
  return env.NODE_ENV !== "production" || env.DEMO_RESET_ENABLED === "true";
}

/** The current process-local carrier inventory; empty until this process has been reset. */
export function getDemoCarrierInventory() {
  return (holder.__autoshipDemoCarriers ?? []).map(({ name, departureAt, arrivalAt, totalPricePence }) => ({
    name,
    mode: "road" as const,
    origin: "London",
    destination: "Manchester",
    departureAt,
    arrivalAt,
    totalPricePence,
  }));
}

/**
 * Replaces the process-wide in-memory context with a fresh one and seeds the scripted demo
 * provider capacity only. Existing sessions stop resolving because their users are gone. No
 * booking or payment services are created during reset.
 */
export async function resetDemoContext(now: Date = new Date()): Promise<DemoSeedSummary> {
  const repos = createInMemoryRepositories();
  const users = createDemoUserStore();
  const auth = createAuthService({ repos, users, secret: sessionSecret() });
  const summary = await seedDemo({ repos, now });
  holder.__autoshipContext = { repos, users, auth };
  holder.__autoshipDemoCarriers = summary.carriers;
  return summary;
}
