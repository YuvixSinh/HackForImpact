# AutoShip: market research and development plan

**Prepared:** 26 November 2026  
**Purpose:** Turn the current AutoShip logistics prototype into a focused product that small businesses can rely on, without losing its useful policy-led and sustainability-aware booking workflow.

## 1. Executive recommendation

AutoShip should become a **logistics decision and execution layer for growing UK and European small businesses that ship business freight occasionally or regularly but do not have an in-house transport team**.

The product should not try to become a general carrier marketplace, a full enterprise TMS, or an enterprise visibility network at first. The sharper proposition is:

> Connect orders, explain the best feasible transport choice, ask for approval when a company rule is crossed, then keep the team and its customer informed when the shipment changes.

The best first wedge is domestic UK road freight and selected UK-to-Europe pallet/LTL lanes. It has enough repeat activity to prove value, lower operational and compliance complexity than a fully global multimodal product, and is close to the current product model. Build reliable workflow and data foundations first; add carrier, e-commerce and visibility integrations lane by lane.

## 2. What exists today: codebase assessment

### Working prototype strengths

| Area | Current capability | Product value |
| --- | --- | --- |
| Shipment intake | Validated origin, destination, availability/deadline, dimensions, weight, value, budget, urgency, cargo restrictions and mode preference | Captures the minimum information needed to assess a freight request. |
| Matching | Pure eligibility, estimated price/CO2/arrival, ranked top-three options and closest compromises | Gives explainable decisions rather than an opaque recommendation. |
| Control | Account-level approval thresholds for price, value, time margin, dangerous goods and critical shipments | A strong differentiator for small teams that need automation without losing control. |
| Booking | Atomic in-memory capacity reservation, payment authorisation, receipt reference, release on failure and audit events | The happy path and key failure paths are modelled correctly for a prototype. |
| Exceptions | Provider status updates, tracking timeline/map, delay/cancellation and policy-gated re-matching | Moves beyond quote comparison into operational workflow. |
| Sustainability | Mode factors, saved-CO2 comparison and monthly/yearly summaries | Makes sustainability visible at the point of decision. |
| Engineering | Next.js/TypeScript, domain types, repository interfaces, focused unit tests, app integration tests, Supabase migration/RLS/RPC checks | A credible base for iterative development. |

### Constraints that block a real customer pilot

1. **The live app uses in-memory repositories and demo authentication.** Data disappears on restart and is not safe across server instances. The Supabase schema and reservation RPCs exist, but full repositories and Supabase Auth are not wired into the app.
2. **Quotes are internal estimates, not carrier-confirmed commercial quotes.** There is no quote expiry, surcharge model, lane rate card import, tender/RFQ workflow, or audit of supplier acceptance.
3. **Tracking is simulated.** The map is useful for the demo but does not ingest carrier webhooks, telematics, parcel scans, port/flight events or predictive ETA data.
4. **The operational model needs completion.** Cancellation does not initiate a refund workflow, approval expiry is not enforced, manual booking can create duplicate approvals, and a disruption can select a departed listing because matching has no live clock.
5. **The data intake is manual.** There is no Shopify/WooCommerce, CSV, API, ERP/WMS or spreadsheet import. For a small business, re-entering every order removes much of the automation value.
6. **Emissions are illustrative.** Fixed factors are appropriate for a prototype but are not yet a reportable methodology or carrier-specific estimate.

These are expected prototype limits, not reasons to discard the current design. The repository, domain and adapter boundaries make the next steps straightforward if they are done in the order below.

## 3. Market evidence and implications

### Market shape

- UK domestic HGVs lifted **1.53 billion tonnes** of goods in 2025. Five percent of journeys included another mode, while nine percent of goods lifted were intermodal. This supports a road-first launch with an architecture that can represent multi-leg freight later. [UK Department for Transport, 2025 domestic road freight statistics](https://www.gov.uk/government/statistics/road-freight-statistics-2025/domestic-road-freight-statistics-united-kingdom-2025)
- EU road freight totalled **1,886 billion tonne-kilometres** in 2025, while international movements were 24.4% of that total. A domestic-first product can expand across borders after proving quote, document and carrier operations. [Eurostat road freight statistics](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Road_freight_transport_statistics)
- Sea and road together represented 92.7% of EU freight transport performance in 2024. A credible product needs a common shipment model across modes, but should avoid building deep air and ocean operations before a clear customer need exists. [Eurostat freight modal split](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Freight_transport_statistics_-_modal_split)

### What the market already expects

| Customer expectation | Evidence | Product implication for AutoShip |
| --- | --- | --- |
| Rules-driven carrier choice, labels and tracking updates | Sendcloud describes carrier selection by conditions such as destination, weight and value, alongside label creation, tracking and returns. [Sendcloud](https://www.sendcloud.com/blog/shopify-shipping-automation/) | Make business-owned policy rules and order import the first automation surface. |
| Confirmed rates, bookings and documents rather than estimates alone | Freightos supports rate search, carrier communication, quotes, bookings and freight documents. [Freightos eBooking terms](https://www.freightos.com/ebooking-terms-of-service/) | Introduce quote states, expiry, versioning and provider acceptance before marketing live booking. |
| Visibility, exceptions and usable ETAs | project44 connects carrier, telematics, mobile and API tracking inputs; it uses them to produce predictive ETAs and operational alerts. [project44](https://www.project44.com/carriers/faqs/) | Build an event ingestion layer and an exception inbox before attempting advanced AI ETA prediction. |
| Rate benchmarking, procurement and invoice control | Freightos Enterprise combines benchmarking, tendering, booking and invoice audit. [Freightos Enterprise](https://www.freightos.com/enterprise/freight-cost-optimization/) | Start with a small-business version: saved provider rate cards, quote comparison, approval history and invoice-to-booking reconciliation. |
| Defensible transport-emissions reporting | GLEC provides a multi-modal approach and underpins ISO 14083. [Smart Freight Centre](https://smartfreightcentre.org/page/glec) | Replace fixed illustrative factors with versioned factors, data-quality labels and a GLEC/ISO 14083 alignment plan. |
| Resilient, lower-carbon freight decisions | UK policy supports modal shift and digital innovations that improve freight efficiency. [UK Future of Freight](https://assets.publishing.service.gov.uk/media/62b9a2ec8fa8f53572e3db68/future-of-freight-plan.pdf) | Treat sustainability as a constraint and trade-off the customer can choose, not a cosmetic dashboard metric. |

### Competitive conclusion

Enterprise platforms such as project44 compete through carrier networks, huge data volumes and global integration coverage. Freightos competes through digital rate, tender and booking workflows. Sendcloud and similar shipping platforms compete through fast e-commerce fulfilment automation.

AutoShip should not compete head-on on network size. Its viable differentiation is **transparent, policy-governed freight automation for teams too small to configure a complex TMS**:

- explain why an option was selected;
- let the business set price, carbon, timing and risk guardrails;
- make exceptions actionable rather than simply visible;
- fit into an existing order source rather than requiring a new operational system.

## 4. Product direction

### Primary user and job to be done

**Primary customer:** a 5-100-person UK or European product business shipping pallets, bulky goods or recurring B2B orders, with an operations manager juggling email quotes, spreadsheets and carrier portals.

**Core job:** “When an order needs moving, help me select and book a credible transport option within my budget, delivery and carbon rules, then tell me early enough to act if delivery is at risk.”

**Secondary users:** provider dispatcher, finance reviewer, customer-support colleague, and the consignee receiving tracking updates.

### Product principles

1. **Recommend, explain, confirm.** Do not silently commit a customer to a changed price, route, restriction or risk.
2. **Automate within declared authority.** A policy should be specific, auditable and easy to override with an explicit reason.
3. **Use source quality honestly.** Distinguish estimates, provider-confirmed quotes and live tracking data in the interface.
4. **Treat exceptions as workflows.** A delay should create an owner, a deadline, choices and a record of the response.
5. **Earn trust before expanding scope.** Reliable domestic road freight beats a broad but fragile multimodal promise.

## 5. Development roadmap

### Phase A — Make the product pilot-safe (4-6 weeks)

**Goal:** one organisation can use AutoShip safely across browser sessions and deployments.

1. Replace demo authentication with Supabase Auth and move every app repository to Supabase/Postgres behind the existing repository interfaces.
2. Implement organisation membership, role-based access (`owner`, `operator`, `finance`, `provider_dispatcher`, `viewer`) and invitation flows.
3. Complete booking lifecycle correctness:
   - quote/option expiry and explicit refresh;
   - current-time eligibility check for departure and deadline;
   - approval expiry, decline closure and duplicate-approval prevention;
   - cancellation reason, payment refund/reversal state and reconciliation queue;
   - idempotency keys for every externally visible mutation.
4. Secure operations: authenticated demo-reset removal from production, CSRF review for mutations, rate limits for auth/API, structured audit log and error monitoring.
5. Add an operations-ready shipment state machine: `draft → quoted → approval_required → booked → collected → in_transit → delivered | cancelled | exception`.

**Acceptance criteria:** data persists after restart; users can only access their organisation; no booking can use expired or invalid capacity; every payment/cancellation has a reconciliable state; a full end-to-end test runs against a hosted test project.

### Phase B — Connect the business’s real work (4-8 weeks)

**Goal:** remove manual duplication and make AutoShip valuable before deep carrier integrations.

1. Add CSV/XLSX import with field mapping, validation preview, duplicate detection and error export. Start with shipment/order rows and provider rate cards.
2. Add a simple REST API with API keys scoped to an organisation, idempotency, webhooks and OpenAPI documentation.
3. Add Shopify and WooCommerce connectors only after validating which platform the first five design partners use. Import paid/unfulfilled orders into a draft shipment queue.
4. Add addresses, contacts, packaging presets, SKU/item catalogue, saved lanes and reusable shipment templates.
5. Add team notifications: in-app first, then email; emit events for quote ready, approval needed, booking confirmed, ETA risk and delivery complete.

**Acceptance criteria:** a customer can import 100 orders, resolve validation errors, convert selected orders to shipment drafts and receive an approval/exception notification without rekeying data.

### Phase C — Make quote and provider operations real (6-10 weeks)

**Goal:** support a limited number of real providers well.

1. Introduce a quote domain model separate from a match option: provider, service, rate components, currency, validity, assumptions, availability, confirmation reference and terms version.
2. Build a provider portal/API for rate cards, capacity, quote acceptance/rejection, status events and document uploads.
3. Begin with one integration mode per provider: CSV rate import or provider API, then booking API/webhook where available. Do not scrape carrier portals.
4. Add commercial controls: fuel/accessorial surcharge lines, currency conversion source/time, quote expiry warnings, booking confirmation SLA and invoice matching.
5. Create an exception inbox: ownership, severity, customer impact, suggested actions, conversation log and resolution reason.

**Acceptance criteria:** two real providers can return time-bounded quotes for three pilot lanes; a confirmed quote cannot be booked after expiry; all provider changes are visible in the shipper’s audit trail.

### Phase D — Improve visibility and resilience (6-12 weeks)

**Goal:** replace simulated status with trusted event data and action-oriented exception management.

1. Create a normalised tracking-event contract: source, source event id, occurred-at, received-at, location, confidence, raw payload pointer and canonical milestone.
2. Ingest provider webhooks/API polling; use carrier email parsing only if the provider authorises it. Deduplicate and retain raw event payloads securely.
3. Build estimated-arrival logic in stages: schedule ETA → event-adjusted ETA → lane/provider historical model. Show the data source and confidence rather than pretending all ETAs are equal.
4. Add configurable alerts for late pickup, no tracking heartbeat, arrival risk, dwell and cancellation.
5. Implement disruption playbooks: notify → freeze/retain the current booking → find alternatives → show cost/carbon/service trade-offs → obtain required approval → rebook.

**Acceptance criteria:** an inbound provider event updates a shipment within a documented latency target; duplicate events are harmless; a high-risk ETA produces an owned exception with auditable resolution.

### Phase E — Build a defendable decision advantage (ongoing)

**Goal:** make AutoShip’s recommendations measurably more useful than a carrier portal or spreadsheet.

1. Track quote-to-book, on-time performance, cancellation, claims, invoice variance, emissions intensity and decision overrides by lane/provider/service.
2. Use historical data for provider scorecards and recommendations; never use a model to bypass an explicit policy threshold.
3. Add scenario analysis: cheapest, fastest, lowest carbon, best reliability, and “within my policy” options.
4. Upgrade carbon calculations using versioned GLEC-aligned factors, actual mode/vehicle/fuel data where supplied, data-quality grades and exportable methodology notes.
5. Add procurement features only once there is repeat volume: mini-RFQs, provider scorecards and renewal recommendations.

**Acceptance criteria:** each recommendation shows price, service, carbon, reliability signal, assumptions and data quality; monthly reporting can distinguish estimated from actual carrier data.

## 6. Proposed technical evolution

```mermaid
flowchart LR
  O[Order sources\nCSV / Shopify / API] --> I[Intake and validation]
  I --> S[(Supabase Postgres\norganisations, shipments, quotes)]
  S --> D[Decision service\neligibility, policy, ranking]
  D --> A[Approval and booking workflow]
  A <--> P[Provider adapters\nrate, book, status]
  P --> E[Event ingestion\nwebhook / polling]
  E --> X[Exception and ETA service]
  X --> N[Notifications and shipper UI]
  S --> R[Reporting\ncost, service, carbon]
```

Keep the existing pure modules for matching, policy, booking orchestration and emissions summaries. Extend them through interfaces rather than moving business logic into React pages or individual provider adapters.

Add these bounded modules:

- `src/lib/quotes/`: quote lifecycle, rate components, validity and provider confirmation.
- `src/lib/orders/`: import mapping, normalisation, duplicate detection and shipment draft creation.
- `src/lib/events/`: raw event storage, canonicalisation, idempotent ingestion and outbox delivery.
- `src/lib/exceptions/`: severity, ownership, resolution workflow and automated playbook suggestions.
- `src/lib/integrations/`: provider/order-source adapters with a shared capability contract.
- `src/lib/analytics/`: immutable metric events and aggregated read models.

## 7. Data model additions

| Entity | Why it is needed first |
| --- | --- |
| `organisation_memberships` and `roles` | Multi-user pilot access and auditability. |
| `orders`, `order_lines`, `addresses`, `contacts` | Converts customer data into shipment drafts without re-entry. |
| `quotes`, `quote_charge_lines`, `quote_terms_versions` | Separates provider-confirmed commercial facts from a calculated recommendation. |
| `provider_connections`, `integration_credentials`, `integration_capabilities` | Makes each API/CSV connection explicit and safely scoped. |
| `tracking_events_raw`, `tracking_events`, `shipment_etas` | Supports event provenance, deduplication and confidence-aware visibility. |
| `exceptions`, `exception_actions`, `notification_deliveries` | Turns monitoring into ownership and action. |
| `payment_transactions`, `refunds`, `reconciliation_items` | Makes payment lifecycle and finance follow-up explicit. |
| `emission_calculations`, `emission_factor_versions` | Allows methodological transparency and later assurance. |

## 8. Prioritisation and measures

### First pilot success measures

| Outcome | Initial measure | Why it matters |
| --- | --- | --- |
| Less manual work | median minutes from order import to bookable decision | Measures the central automation promise. |
| Trust in automation | share of eligible shipments auto-booked; override reason distribution | Automation adoption without hiding loss of confidence. |
| Service reliability | booked shipments with on-time delivery; time from risk event to owner action | Shows whether visibility creates operational value. |
| Commercial value | quote-to-book conversion; provider invoice variance | Proves the product is better than emailing for quotes. |
| Sustainability quality | percentage of shipments with method/data-quality label | Avoids overstating estimated CO2 figures. |

### Explicit non-goals for the first pilot

- Acting as a freight broker or taking title/risk for transport.
- Holding money in escrow or paying carriers from customer funds.
- Global customs automation, hazardous-goods compliance advice or insurance brokerage.
- A general-purpose ERP, warehouse-management system or full enterprise TMS.
- An AI system that autonomously changes customer policy, accepts contractual terms or chooses a provider with no reviewable explanation.

## 9. Immediate next backlog

1. Decide and document the pilot segment: UK pallet/LTL, customer count, target lanes and the first provider integration method.
2. Build Supabase Auth and full persistent repositories before adding more user-facing features.
3. Close the booking lifecycle gaps: clock-aware eligibility, approval expiry, duplicate prevention, cancellation/refund/reconciliation states and quote validity.
4. Conduct five design-partner interviews using real shipment history. Capture current workflow, integrations, monthly volume, approval rules, exception cost and willingness to switch.
5. Implement CSV order/rate-card import and a shipment-draft queue.
6. Add the quote domain and one provider’s real rate/booking/status integration.
7. Build tracking-event ingestion plus an exception inbox before predictive ETA work.

## 10. Decisions to make before implementation

1. Which narrow pilot lane and shipment type should AutoShip own first: UK pallet/LTL, bulky B2B parcels, or UK-to-EU road freight?
2. Will the company sell software only, or also arrange transport as an intermediary? This changes commercial, insurance, customer-support and payment obligations.
3. Which order source do design partners actually use? Build Shopify/WooCommerce only if evidence supports it; CSV is the universal first bridge.
4. Does the business need SolvaPay for prepaid software/usage credits, or should booking payment stay external until there is a compliant marketplace-payment design?
5. What is the published carbon claim? Until carrier-specific data exists, label every figure as an estimate and identify its factor/version.

## 11. Implementation discipline

For each task, preserve the current repository boundary and use test-first development:

1. Add a focused unit or integration test for the new business rule.
2. Implement the smallest change in a pure/domain module or adapter.
3. Verify app flow, account isolation, idempotency and failure handling.
4. Update `docs/spec.md`, `docs/architecture.md` and `docs/tasks.md` when an accepted decision changes product behaviour.
5. Do not expose provider tokens, Supabase service-role keys or payment credentials to the browser or source control.

This sequencing deliberately favours trustworthy execution over a broad feature count. Once AutoShip can reliably ingest real orders, obtain real quotes, enforce company policy, book safely and manage exceptions, richer AI recommendations and multimodal optimisation will have the data foundation they need.
