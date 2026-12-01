"use server";

import { revalidatePath } from "next/cache";
import { bookOptionManually } from "@/app/shipper/shipments/manual-booking";
import { decideApproval } from "@/lib/bookings/service";
import type { AccessContext } from "@/lib/db/types";
import { getServices } from "@/lib/server/services";
import { requireDashboardViewer } from "@/lib/server/session";
import type { SubmissionState } from "@/components/shipments/types";

// The client posts ids only. The viewer, policy checks, prices, and booking all resolve here.

async function shipperContext(): Promise<AccessContext> {
  const viewer = await requireDashboardViewer("shipper");
  return { accountId: viewer.account.id };
}

const deps = () => getServices();

const field = (formData: FormData, name: string) => {
  const value = formData.get(name);
  return typeof value === "string" && value.length > 0 ? value : null;
};

function refresh(shipmentId: string | null) {
  if (shipmentId) revalidatePath(`/shipper/shipments/${shipmentId}`);
  revalidatePath("/shipper");
}

function messageFor(reason: string): string {
  if (reason === "listing_unavailable") return "This option is no longer available. Refresh and choose another option.";
  if (reason === "option_changed") return "This option's quote has changed. Refresh to see the current price and timing.";
  if (reason.startsWith("listing_ineligible:")) return "This option no longer meets the shipment requirements. Refresh and choose another option.";
  if (reason.startsWith("payment_failed:")) return "Payment could not be authorised. No capacity was booked; check the payment details and try again.";
  if (reason === "insufficient_capacity") return "This option no longer has enough capacity. Refresh and choose another option.";
  return "We could not complete that action. Refresh the page and try again.";
}

/** Approve the recommended option or a chosen alternative (`selectedOptionId`). */
export async function approveAction(_previous: SubmissionState, formData: FormData): Promise<SubmissionState> {
  const ctx = await shipperContext();
  const approvalId = field(formData, "approvalId");
  if (!approvalId) return { ok: false, error: "Choose an approval to continue." };
  const result = await decideApproval(deps(), ctx, {
    approvalId,
    decision: "approved",
    selectedOptionId: field(formData, "selectedOptionId") ?? undefined,
  });
  if (!result.ok) return { ok: false, error: messageFor(result.reason) };
  refresh(field(formData, "shipmentId"));
  return { ok: true, message: "Booking confirmed." };
}

/** Decline: nothing is booked and no capacity is reserved. */
export async function declineAction(_previous: SubmissionState, formData: FormData): Promise<SubmissionState> {
  const ctx = await shipperContext();
  const approvalId = field(formData, "approvalId");
  if (!approvalId) return { ok: false, error: "Choose an approval to continue." };
  const result = await decideApproval(deps(), ctx, { approvalId, decision: "declined" });
  if (!result.ok) return { ok: false, error: messageFor(result.reason) };
  refresh(field(formData, "shipmentId"));
  return { ok: true, message: "Approval declined." };
}

/** Manual "Book this option": policy-checked, so a flagged choice becomes an approval request. */
export async function bookOptionAction(_previous: SubmissionState, formData: FormData): Promise<SubmissionState> {
  const ctx = await shipperContext();
  const shipmentId = field(formData, "shipmentId");
  const optionId = field(formData, "optionId");
  if (!shipmentId || !optionId) return { ok: false, error: "Choose an option to continue." };
  const result = await bookOptionManually(deps(), ctx, { shipmentId, optionId });
  if (!result.ok) return { ok: false, error: messageFor(result.reason) };
  refresh(shipmentId);
  return { ok: true, message: result.status === "booked" ? "Booking confirmed." : "This option has been sent for approval." };
}
