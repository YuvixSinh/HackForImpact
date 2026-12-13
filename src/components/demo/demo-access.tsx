import { ResetDemoButton } from "./reset-demo-button";

/**
 * Presenter helper shown only when demo reset is allowed (never in production unless
 * DEMO_RESET_ENABLED=true). The reset leaves no seeded sign-in account.
 */
export function DemoAccess() {
  return (
    <aside className="glass space-y-3 rounded-2xl border border-dashed border-line p-5">
      <p className="eyebrow">Demo setup</p>
      <p className="text-sm text-ink-muted">
        Reset loads 10 mock road carriers from London to Manchester and clears old sign-ins and shipment activity. After resetting, create a fresh shipper account.
      </p>
      <ResetDemoButton className="rounded-full border border-line px-4 py-1.5 text-sm transition-colors hover:border-brand" />
    </aside>
  );
}
