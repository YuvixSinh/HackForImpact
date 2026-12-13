import { NextResponse } from "next/server";
import { ok } from "@/lib/server/api-responses";
import { getDemoCarrierInventory, isDemoResetAllowed, resetDemoContext } from "@/lib/server/demo-reset";
import { SESSION_COOKIE, sessionCookieOptions } from "@/lib/server/session-cookie";

export const dynamic = "force-dynamic";

const disabled = () => NextResponse.json({ error: "demo_reset_disabled" }, { status: 404, headers: { "Cache-Control": "no-store" } });

/** Clears old in-memory users and activity, then seeds mock carriers without signing users in. */
export async function POST() {
  if (!isDemoResetAllowed()) return disabled();
  const summary = await resetDemoContext();
  const response = ok(summary);
  response.cookies.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
  return response;
}

/** Read-only local carrier inventory; there are no seeded demo login credentials. */
export async function GET() {
  if (process.env.NODE_ENV === "production") return disabled();
  return ok({ carriers: getDemoCarrierInventory() });
}
