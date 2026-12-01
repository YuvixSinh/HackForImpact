"use client";

import { useActionState } from "react";
import type { FormAction } from "./types";

/** A manual booking control that keeps the server's policy result visible to the shipper. */
export function ManualBookOption({
  shipmentId,
  optionId,
  action,
}: {
  shipmentId: string;
  optionId: string;
  action: FormAction;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  return (
    <form action={formAction}>
      <input type="hidden" name="shipmentId" value={shipmentId} />
      <input type="hidden" name="optionId" value={optionId} />
      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-lg border border-line px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted disabled:opacity-60 sm:w-auto"
      >
        {pending ? "Checking…" : "Book this option"}
      </button>
      {state?.ok === false ? <p role="alert" className="mt-2 text-sm text-accent-bronze">{state.error}</p> : null}
    </form>
  );
}
