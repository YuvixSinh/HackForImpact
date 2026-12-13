import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import SignInPage from "@/app/signin/page";
import ShipperPage from "@/app/shipper/page";
import { ResetDemoButton } from "@/components/demo/reset-demo-button";

const fixtures = vi.hoisted(() => {
  const account = { id: "shipper-1", kind: "shipper", shipperType: "business", name: "Demo Shipper", createdAt: "2026-12-13T00:00:00.000Z" };
  const repos = {
    shipments: { listForAccount: async () => [] },
    bookings: { listForAccount: async () => [] },
    audit: { listForAccount: async () => [] },
    policies: { get: async () => ({ maxAutoPricePence: 10_000, declaredValueThresholdPence: 50_000, minDeadlineMarginHours: 12 }) },
    tracking: { listForBooking: async () => [] },
  };
  return { account, repos };
});

vi.mock("@/lib/server/session", () => ({
  getViewer: async () => null,
  requireDashboardViewer: async () => ({ account: fixtures.account }),
}));
vi.mock("@/lib/server/services", () => ({ getServices: () => ({ repos: fixtures.repos }) }));
vi.mock("@/lib/server/demo-reset", () => ({ isDemoResetAllowed: () => true }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: () => undefined }), redirect: () => undefined }));

afterEach(cleanup);

describe("demo entry controls", () => {
  it("keeps demo setup copy and reset off the public sign-in entry", async () => {
    render(await SignInPage());

    expect(screen.queryByText("Demo setup")).toBeNull();
    expect(screen.queryByText(/Reset loads 10 mock road carriers/)).toBeNull();
    expect(screen.queryByRole("button", { name: "Reset demo data" })).toBeNull();
  });

  it("keeps the reset action on the signed-in shipper dashboard", async () => {
    const page = await ShipperPage();
    const demo = (page as React.ReactElement<{ demo: React.ReactElement }>).props.demo;

    expect(demo.type).toBe(ResetDemoButton);
  });
});
