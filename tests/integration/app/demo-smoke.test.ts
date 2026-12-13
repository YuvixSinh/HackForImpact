import { describe, expect, it } from "vitest";
import { GET as infoRoute, POST as resetRoute } from "@/app/api/demo/reset/route";
import { createDemoUserStore } from "@/lib/auth/demo-users";
import { createAuthService } from "@/lib/auth/service";
import { createBookingService } from "@/lib/bookings/service";
import { createInMemoryRepositories } from "@/lib/db/memory";
import { seedDemo } from "@/lib/demo/seed";
import { createTestingPaymentAdapter } from "@/lib/payments/testing-adapter";
import { submitShipment } from "@/lib/shipments/intake";

const now = new Date("2026-12-13T10:00:00.000Z");
const oldDemoAccounts = [
  "shipper@demo.autoship.test",
  "road@demo.autoship.test",
  "freight@demo.autoship.test",
];

async function freshSeed() {
  const repos = createInMemoryRepositories({ clock: () => now });
  const users = createDemoUserStore();
  const auth = createAuthService({ repos, users, secret: "demo-smoke-test-secret-0123456789abcdef", clock: () => now });
  const summary = await seedDemo({ repos, now });
  return { repos, auth, summary };
}

const shipmentForm = {
  description: "Boxed ceramics",
  modePreference: "road",
  length: "100",
  width: "100",
  height: "100",
  weightKg: "50",
  declaredValue: "1000",
  fragile: "on",
  dangerousGoods: "",
  pickupLocation: "London",
  destinationLocation: "Manchester",
  readyAt: "2026-12-13T16:00",
  deadlineAt: "2026-12-25T12:00",
  budget: "200",
  urgency: "standard",
  optimisation: "balanced",
};

describe("demo carrier dataset smoke test", () => {
  it("seeds ten compatible carriers without demo login users, shipments, or bookings", async () => {
    const { repos, auth, summary } = await freshSeed();
    expect(summary.carriers).toHaveLength(10);
    expect(new Set(summary.carriers.map((carrier) => carrier.accountId)).size).toBe(10);

    for (const email of oldDemoAccounts) {
      expect(await auth.signIn({ email, password: "autoship-demo-2030" })).toMatchObject({ ok: false, error: "invalid_credentials" });
    }

    const signup = await auth.signUp({ role: "business-shipper", accountName: "Fresh Demo Shipper", email: "fresh@demo.test", password: "safe-demo-password-123" });
    expect(signup.ok).toBe(true);
    if (!signup.ok) return;
    const ctx = { accountId: signup.viewer.account.id };
    expect(await repos.shipments.listForAccount(ctx)).toEqual([]);
    expect(await repos.bookings.listForAccount(ctx)).toEqual([]);
    expect(await repos.capacity.listAvailable(ctx)).toHaveLength(10);
  });

  it("shows all ten eligible options for the requested shipment without booking or paying", async () => {
    const { repos, auth, summary } = await freshSeed();
    const signup = await auth.signUp({ role: "business-shipper", accountName: "Fresh Demo Shipper", email: "fresh@demo.test", password: "safe-demo-password-123" });
    expect(signup.ok).toBe(true);
    if (!signup.ok) return;

    const booking = createBookingService({ repos, payments: createTestingPaymentAdapter() });
    const result = await submitShipment({ repos, booking, now }, { accountId: signup.viewer.account.id }, shipmentForm, "compare");
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.autopilot?.status).toBe("compared");
    const options = await repos.matches.listForShipment({ accountId: signup.viewer.account.id }, result.shipmentId);
    expect(options).toHaveLength(10);
    expect(options.map((option) => option.rank)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    expect(options.every((option) => option.isExactMatch)).toBe(true);
    expect(await repos.bookings.listForAccount({ accountId: signup.viewer.account.id })).toEqual([]);
    expect(summary.carriers.map((carrier) => carrier.name)).toContain("Meridian Road Freight");
  });

  it("resets prior users and returns only ten carrier summaries", async () => {
    const response = await resetRoute();
    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body.carriers).toHaveLength(10);
    expect(body).not.toHaveProperty("password");
    expect(body).not.toHaveProperty("accounts");
    expect(body).not.toHaveProperty("scenarios");
    expect(response.headers.get("set-cookie")).toMatch(/autoship_session=.*Max-Age=0/i);

    const oldSignIn = await getSignInResult("shipper@demo.autoship.test");
    expect(oldSignIn).toMatchObject({ ok: false, error: "invalid_credentials" });

    const info = await infoRoute();
    expect((await info.json()).carriers).toHaveLength(10);
  });
});

async function getSignInResult(email: string) {
  const { getAppContext } = await import("@/lib/server/app-context");
  return getAppContext().auth.signIn({ email, password: "autoship-demo-2030" });
}
