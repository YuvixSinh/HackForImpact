# AutoShip: market research and development plan

- Status: proposed strategy and execution plan
- Owner: founding team
- Research refreshed: 1 December 2026
- Planning horizon: 18 months from founder commitment

## 1. Executive decision

**Build AutoShip as a UK road-freight operating layer for small, repeat shippers, beginning with return-leg and spare-capacity matching on one or two dense corridors.** It should not begin as a broad consumer courier site, a three-mode marketplace, or a carrier of record.

The wedge is a business shipper that currently books irregular palletised or bulky shipments through calls, email, spreadsheets, or ad-hoc quote marketplaces. AutoShip should return an explainable, policy-aware recommendation, secure a vetted provider, and give the customer one operational record from quote through proof of delivery. The supply-side promise is profitable backhaul work with less admin, never a race to the cheapest bid.

This is a thesis to test, not a claim that product-market fit exists. The next 90 days are for evidence: paid design partners, genuine carrier capacity, completed shipments, and repeat use.

## 2. Why this market / evidence base

| Signal | What it means for AutoShip |
| --- | --- |
| GB-registered HGVs lifted 1.53bn tonnes in 2025, across 163m journeys. [DfT road-freight statistics](https://www.gov.uk/government/statistics/road-freight-statistics-2025/domestic-road-freight-statistics-united-kingdom-2025) | The addressable activity is enormous; the realistic near-term market is a tiny, corridor-specific subset rather than “all freight”. |
| Road freight is highly fragmented: the DfT finds a higher concentration of micro-enterprises in road freight/removals than across the UK economy. [DfT market report](https://www.gov.uk/government/publications/understanding-the-road-freight-market) | Small carriers are a credible supply segment, but require trust, onboarding help and simple workflows. |
| Analysis of DfT data reports roughly one in three UK lorry kilometres as empty in 2022–24. [IPP analysis](https://www.ipp-pooling.com/en/news/statistics-on-empty-miles-in-the-uk-and-eu/) | Return-leg utilisation is a sharp, measurable buyer and carrier value proposition. Validate it on actual routes before using it in sales claims. |
| Domestic transport represented 31% of UK emissions in 2025; emissions rose 2% year-on-year, largely from road fuel use. [DESNZ provisional figures](https://www.gov.uk/government/statistics/provisional-uk-greenhouse-gas-emissions-statistics-2025/2025-uk-greenhouse-gas-emissions-provisional-figures-statistical-release) | Carbon reporting can be a decision aid and retention feature, but must use transparent methodology—not marketing estimates. |
| Government is actively supporting freight innovation; the 2026 Freight Innovation Fund Accelerator offers selected SMEs up to £10k to develop a real-world trial proposal. [Innovate UK Business Connect](https://iuk-business-connect.org.uk/opportunities/freight-innovation-fund-accelerator-2026/) | A tightly measured pilot makes AutoShip more fundable and is a plausible non-dilutive funding route. |

### Market sizing method (use bottom-up, not a speculative TAM)

Do not lead an investor deck with a generic “global logistics market” number. Build these figures from target-corridor evidence:

1. **Serviceable customer universe:** businesses in the chosen geography and vertical that ship 1–20 eligible loads/month.
2. **Eligible annual gross merchandise value (GMV):** `active shippers × average eligible loads/month × average booked price × 12`.
3. **Net revenue:** `GMV × realised take rate`, with carrier and payment costs deducted separately.
4. **Beachhead target:** 10 paying shippers and 20 vetted providers in one corridor, then 100 completed jobs with a measured repeat rate.

Until interviews and live pilot data exist, label every number as an **assumption** rather than market fact.

## 3. Customer, job, and beachhead

### Primary ICP: small repeat business shipper

- UK SME with 5–250 staff; initially a manufacturer, wholesaler, specialist retailer, trades supplier, exhibition supplier, or returns operation.
- Sends palletised, boxed, or bulky goods in the UK, commonly £150–£1,500 per movement and often within a known weekly lane.
- Wants cost control, a delivery promise, and someone accountable; does **not** want to learn a complex transport-management system.
- Decision maker: owner, operations manager, procurement/logistics lead, or finance lead.
- Exclude initially: hazardous goods, temperature-controlled cargo, high-value controlled goods, international customs movements, and consumer removals. These add liability and compliance before the marketplace has operational maturity.

### Supply ICP: vetted small carrier / owner-operator

- UK road carrier with repeat routes and spare capacity or known return legs.
- Needs profitable loads, prompt and predictable payment, and no duplicate administration.
- Requires valid operating credentials, goods-in-transit/public-liability insurance appropriate to the load, bank-account verification, and clear service terms before being visible to shippers.

### Initial corridor decision

Run discovery in Cambridge/London/Midlands and choose **one** corridor after scoring 20 interviews and carrier supply. The likely first choice is a route with regular SME flow and an available carrier cluster—e.g. London–Midlands or London–Cambridge—rather than selecting it on intuition. Launch one equipment category first (standard pallet/boxed freight) and one service level (non-time-critical, business-day collection/delivery).

### Jobs to be done

| Customer | Functional job | Emotional / business outcome | AutoShip proof |
| --- | --- | --- | --- |
| Shipper | “Move this load safely by its deadline without spending my day getting quotes.” | Confidence, cost control, fewer escalations | One intake, explained options, booking confirmation, status and proof of delivery |
| Shipper | “Know whether I can approve this automatically.” | Governance without delay | Saved spend/delivery/carbon policy and a clear approval queue |
| Carrier | “Fill spare space at a viable price.” | Less deadheading, less admin | Relevant loads, transparent details, accept/decline, reliable payment status |
| Ops manager | “Show what we shipped, spent and emitted.” | Auditability and reporting | Downloadable shipment ledger, invoices, methodology and exceptions |

## 4. Competitors and differentiated position

| Category / example | Strength | Gap AutoShip can test |
| --- | --- | --- |
| Consumer/general quote marketplace: [Shiply](https://www.shiply.com/en-gb/terms), [AnyVan](https://www.anyvan.com/) | Broad supply, familiar quote-request experience | Shiply positions itself as a neutral venue: users select providers and negotiate. AutoShip can compete on recurring-B2B controls, accountable workflow and operational record—not merely cheaper quotes. |
| Enterprise freight marketplace / TMS: [Transporeon](https://www.transporeon.com/en/platform/freight-marketplace/carrier-lsp/business-model/carrier) | Scale, procurement tools, tenders, integrations | Often heavier than a small shipper needs. AutoShip’s advantage would be a guided, low-setup workflow for 1–20 loads/month. |
| Digital forwarder: [sennder](https://www.sennder.com/about-us) | Managed carrier network, technology and execution | AutoShip must not claim parity. Its wedge is local, repeat SME operational simplicity and transparent backhaul matching; it can later partner rather than compete head-on. |
| Manual broker / existing carrier relationship | Trust and exception handling | AutoShip must match human reliability, then eliminate repetitive quote chasing. Pilot with existing carrier relationships before seeking anonymous supply. |

### Positioning

> **AutoShip is the policy-aware freight desk for small businesses: book trusted spare road capacity, with a clear recommendation and an accountable shipment record.**

Do not position as an “AI freight broker” until outcome data proves reliability. The automation should be visible as an assisted decision system with a human exception path.

### Moat hypothesis

The durable advantage is not the first matching algorithm. It is a compound data-and-workflow loop: verified corridor supply → completed job data and service scores → better eligibility/ETA/price confidence → more repeat shipper demand → better carrier utilisation. This only compounds if AutoShip owns the operational record and maintains provider quality.

## 5. What must be true before calling it a startup

### 90-day validation gates

| Gate | Target evidence | Pass condition | If it fails |
| --- | --- | --- | --- |
| Problem | 20 shipper and 15 carrier interviews, recorded in a research log | At least 12 shippers describe a recurring, costly quote/booking pain and will share historical lane data | Narrow vertical, change workflow, or stop |
| Supply | Vetted provider pipeline | At least 10 providers can serve the chosen lane; at least 3 commit capacity windows | Partner with a broker/carrier first; do not launch an open marketplace |
| Demand | Design-partner commitment | 5 business shippers sign a free/paid pilot letter with a named user and expected shipments | Change ICP or pain statement |
| Transaction | Concierge completions | 20 completed live shipments with on-time and incident data | Fix operations before automating further |
| Retention | Repeat behaviour | 40%+ of activated pilot shippers place a second job within 60 days | Interview churned users; do not scale paid acquisition |
| Economics | Contribution margin | Positive contribution margin on completed jobs before founder salaries | Adjust take rate, service scope or operating model |

### Research protocol

1. Recruit interviews from personal networks, local manufacturers, trade associations, carrier yards, LinkedIn, and customer referrals. Do not use friends only.
2. Ask for the last shipment, not hypothetical preferences: origin, destination, weight, notice, quotes received, time spent, carrier chosen, invoice, late/damaged event, and current tool.
3. Watch the person create a shipment request using a prototype; measure completion and misunderstandings.
4. Ask for a trial commitment only after understanding their real workflow. Capture objections verbatim.
5. Store consent, company, segment, lane, frequency, decision maker, willingness to pay, and follow-up date in a simple CRM.

## 6. Business model and unit economics

### Recommended launch model: managed marketplace

- Charge shippers a transparent booking/service fee or earn a disclosed carrier-side commission. Test both; do not double-charge without explicit terms.
- Start with a target **8–12% gross take rate** only as an experiment, not a promised price. Compare it to the cost of manual brokerage and payment processing.
- Offer a small monthly **Pro** plan only after recurring customers value policies, multi-user controls, exports and reporting. Keep basic booking free during the pilot.
- Never hold customer funds as an “escrow” without regulated-payment advice and the appropriate provider structure. The existing SolvaPay integration is a sandbox authorisation/debit adapter, not a marketplace settlement product.

### Contribution-margin equation

`revenue per job – carrier payout – payment fees – refunds/claims provision – variable support/ops – routing/tracking/API costs = contribution margin`

Measure this per route, customer cohort and service type. Do not treat GMV as revenue. Cash-flow terms matter: avoid paying carriers before shipper funds have cleared unless the business has working-capital facilities and a managed credit policy.

### Illustrative pilot economics (assumptions to replace)

| Metric | Illustrative assumption | Why it is tracked |
| --- | ---: | --- |
| Average shipment GMV | £450 | Determines potential revenue per completed job |
| Take rate | 10% | £45 gross revenue/job before variable cost |
| Payment + variable ops | £14/job | Shows whether concierge execution can become profitable |
| Contribution margin | £31/job / 6.9% of GMV | Must stay positive before scaling volume |
| Jobs/month at 10 shippers × 3 jobs | 30 | Small enough for concierge operations |

These are planning assumptions, not forecasts. Build a spreadsheet from completed pilot jobs before fundraising.

## 7. Go-to-market

### Phase A: founder-led sales (months 0–3)

- Pick one vertical and corridor after discovery; land 5 design partners.
- Offer a “freight desk pilot”: AutoShip handles bookings manually behind the product, with agreed response times and no claim of automated dispatch.
- Acquire supply through direct carrier outreach and existing relationships; sell utilisation and payment clarity, not “AI”.
- Create one case study only after a customer permits it and metrics are verified: booking lead-time, cost variance, on-time rate and CO₂ methodology.

### Phase B: repeatability (months 4–8)

- Turn successful lane playbooks into outbound lists: vertical, postcode cluster, monthly shipment count and decision-maker role.
- Introduce referral incentives only after provider and customer quality controls work.
- Partner with accountants, SME operations consultants, pallet networks, incubators, and commerce/ERP implementers where their customers already have a shipping workflow.
- Publish useful operations content: “what a shipment brief needs”, “how to set approval limits”, and lane-level performance—not generic AI posts.

### Phase C: controlled expansion (months 9–18)

- Add adjacent corridors only when the first corridor meets quality and retention gates for two consecutive months.
- Add integrations requested by active accounts, in order: CSV upload/export → accounting/ERP → carrier/TMS → real tracking.
- Test annual SaaS plans for reporting/governance once booking volume is recurrent.

### Funnel and key metrics

Track: qualified lead → discovery held → pilot signed → activated (first request) → quote/option viewed → booked → delivered → repeat booked. Also track provider activation, capacity acceptance, quote coverage, cancellation, late delivery, claims, gross margin/job, and net revenue retention.

## 8. Product and implementation roadmap

The current repository is a **well-tested prototype**, not a live marketplace. It has typed matching, policy decisions, demo sign-in, in-memory data, mock/seeded capacity, tracking simulation, and a sandbox-capable SolvaPay adapter. It explicitly defers persistent production identity/data, real carrier/routing/tracking integrations, payout/settlement, and production compliance. Preserve that honest boundary.

### Sequence and exit criteria

| Phase | Timebox | Outcome | Must ship / decide | Exit evidence |
| --- | --- | --- | --- | --- |
| 0. Customer discovery | Weeks 1–3 | Choose ICP, corridor and job | Interview log, landing page, clickable flow, pricing test | 20 shipper + 15 carrier interviews and a written choice |
| 1. Concierge pilot | Weeks 3–8 | Complete real jobs safely | Carrier due diligence, manual operations console, job checklist, support channel, terms/privacy review | 20 completed shipments, no unresolved critical incident |
| 2. Production foundation | Weeks 5–12 | Safe persistent multi-user system | Supabase Auth + durable repositories, audit logging, test/staging/prod separation, error monitoring, backups, admin roles | Threat model review, production-readiness checklist, recovery test |
| 3. Assisted booking | Months 3–5 | Automate repeated low-risk work | Real quotes/capacity import, provider accept/decline SLA, human override, pricing versioning, notifications | >90% valid quote coverage in pilot lane; all exceptions reachable by operator |
| 4. Trust and measurement | Months 4–7 | Accountable operational record | Proof of delivery, document storage, incident/claims workflow, invoice/payout reconciliation, carbon methodology | On-time and claim metrics reportable per provider/lane |
| 5. Repeatable product | Months 6–12 | Repeat customers with defensible workflow | CSV/ERP intake, teams/roles, policies, reporting, recurring lanes, API/webhooks if demanded | 40%+ 60-day repeat rate and positive contribution margin |
| 6. Scale carefully | Months 12–18 | Adjacent lanes / verticals | Expansion playbook, provider quality score, fraud controls, data warehouse and experiment system | First lane maintains its quality while second is launched |

### Immediate technical work (ordered)

1. **Define live-service boundaries.** Update `docs/spec.md` and `docs/tasks.md` with the chosen launch corridor, excluded cargo, operating hours, service promise, cancellation/refund rules and human escalation owner. No coding until these are agreed.
2. **Separate environments.** Create distinct Supabase projects and credentials for development, staging and production; never continue using a CLI-labelled “production” prototype project for real customer data. Add CI migration checks and immutable release configuration.
3. **Replace demo authentication and memory stores as one migration.** Implement Supabase Auth with `@supabase/ssr`, durable repositories, email verification, password reset, session rotation, rate limits and organisation membership. Migrate only test data; do not mix demo and customer identities.
4. **Build an internal operations console.** Allow authorised staff to inspect a shipment, see its decision/audit trail, contact shipper/provider, pause automation, attach proof, resolve a dispute and record a compensating action. Every intervention needs an actor and timestamp.
5. **Implement provider onboarding and verification.** Store verification status/expiry, insurance evidence, vehicle/equipment capabilities, legal entity and payout status. Hide unverified providers from automatic matching.
6. **Replace mock capacity incrementally.** Begin with CSV/template upload and carrier confirmation; only then add selected carrier feeds. Preserve original quote, expiry, availability and carrier acceptance in each booking.
7. **Add event-driven communications.** Transactional email/SMS/in-app events for quote expiry, booking, collection, delay, delivery and exception. Build preferences and delivery logs before marketing notifications.
8. **Integrate proof of delivery and exceptions.** Signed/photo/electronic POD; late/damage/cancelled workflows; claims evidence; immutable event history.
9. **Replace demo carbon logic with a documented calculation service.** Version inputs and factors, declare scope and allocation rules, show uncertainty, and avoid offset claims. The UI should say “estimated” where applicable.
10. **Treat payments and payouts as a regulated design question.** Keep SolvaPay only within its approved product and contracts. Obtain specialist payments/legal advice before collecting on behalf of providers, storing balances, split payouts or delayed settlement. Evaluate a marketplace payment provider after the operating model is known.

### Non-negotiable engineering controls

- Server-authorised prices and capacity reservations; never trust browser-supplied price, account or provider identifiers.
- Idempotency keys on every booking, payment, refund and provider-status call.
- Ledger-style immutable event/audit trail; no destructive rewrite of booking/payment facts.
- Least-privilege keys, secrets manager, key rotation, SAST/dependency scanning, monitoring, alerts and incident runbook.
- Contract tests for every carrier/payment adapter plus a sandbox/staging environment.
- Measured accessibility (keyboard, screen reader labels, mobile) and performance budgets.
- GDPR-oriented data map, retention schedule, subject-rights process, data-processing agreements and a named data owner before public launch.

## 9. AI / Autopilot policy

Autopilot is appropriate for scoring, explaining and routing a defined decision. It is **not** appropriate as an unconstrained agent that can promise transport, select unverified carriers or move money without deterministic controls.

| Capability | Launch stance | Safety condition |
| --- | --- | --- |
| Eligibility / route ranking | Deterministic rules plus explainable score | Versioned inputs, test fixtures and visible reasons |
| Natural-language shipment intake | Optional assistant | User confirms structured fields before matching |
| Policy approval | Rules-based | Thresholds, explicit approver, audit record |
| Auto-booking | Only trusted providers / low-risk lanes | Pre-authorised policy, quote freshness, capacity hold, idempotency and human kill switch |
| ETA / disruption prediction | Later | Measured accuracy against real tracking data; never fabricate a status |
| Customer support assistant | Later | Retrieval from approved policies; clear escalation to a person |

Track false-match rate, quote-to-book conversion, manual-override rate, late-delivery rate, policy breaches and cost of errors. If a model or ruleset is wrong, roll back by version and notify affected users.

## 10. Operations, legal and risk

### Operating model

At launch AutoShip should be a **software-enabled managed marketplace**, with named humans responsible for exceptions. Decide with counsel whether AutoShip is an agent, broker, marketplace software provider, or contracting principal; that decision changes insurance, liability, invoicing and claims obligations.

### Minimum launch pack

- Customer and carrier terms: role, fees, cancellation, liability, service limits, dispute handling, governing law.
- Privacy notice, data-processing register, cookie policy, retention and deletion policy.
- Carrier verification and insurance checklist; expiry reminders and suspension path.
- Cargo acceptance matrix, prohibited goods list and dangerous-goods escalation path.
- Incident, late-delivery, damage and loss workflows, including who communicates and who authorises refunds/credits.
- Business continuity plan: carrier no-show, payment outage, security incident, data restore and key-person absence.
- Insurance broker and specialist legal review before live paid bookings.

### Top risks and mitigations

| Risk | Early mitigation | Leading indicator |
| --- | --- | --- |
| Marketplace liquidity failure | Launch one corridor, aggregate committed windows, concierge match | Quote coverage and time-to-first-option |
| Poor provider quality / fraud | Verify before visibility, stage payment, quality score, manual review | Cancellations, late rate, claims per 100 jobs |
| Thin economics from manual work | Measure every support minute, price for service, automate only repeat steps | Contribution margin/job and minutes/job |
| Liability / payment misunderstanding | Clear contractual role, counsel, no unsupported escrow claims | Disputes and payment exceptions |
| Incorrect AI recommendation | Deterministic gates, explainability, user confirmation and kill switch | Overrides and false-match rate |
| Data/security incident | Separate environments, least privilege, monitoring and drills | Unusual access, dependency alerts, recovery test results |
| Premature expansion | Corridor-level quality gate before new routes | Retention and on-time trend by corridor |

## 11. Funding plan

### Stage 1: bootstrap and non-dilutive (now to validated pilot)

Use founder capital, university/hackathon support and customer-funded pilots for discovery and concierge operations. Apply selectively to programmes that fund a real trial, not a generic deck:

- [Innovate UK Business Growth](https://www.gov.uk/business-finance-support/innovate-uk-business-growth) for investment-readiness and innovation support.
- [Freight Innovation Fund Accelerator](https://iuk-business-connect.org.uk/opportunities/freight-innovation-fund-accelerator-2026/) when eligibility/window fits: craft an evidence-based trial proposal with a named carrier and shipper partner.
- Relevant local/university programmes only after confirming the current terms, equity requirements and eligibility.

Budget objective: fund 3–6 months of discovery/pilot, legal/insurance advice, verification tooling and a part-time operations founder—not speculative scale marketing.

### Stage 2: pre-seed (after repeatable pilot evidence)

Raise a modest pre-seed from sector angels, logistics operators and generalist UK pre-seed funds only when the team can show:

- at least 5–10 active paying/repeat shippers;
- a real carrier cohort with verified capacity;
- 100+ completed jobs or a defensible equivalent of live operational evidence;
- positive contribution margin on a defined service scope;
- cohort retention, on-time performance, claims/cancellation metrics, and a clear use of funds.

Use-of-funds: production security/data foundation, operations, carrier integrations, a founder-led sales motion and carefully measured corridor expansion. Do not raise to subsidise unpriced jobs or build global coverage.

### Stage 3: seed (after repeatability)

Consider seed financing after several cohorts show retention, improving gross margin, service quality and a credible expansion playbook. By then, show why the workflow/data loop is stronger than a generic load board and why payment/working-capital needs are controlled. If carriers require early payment, separate equity funding from a carefully structured debt/working-capital facility; never hide credit risk inside “revenue”.

### Investor narrative

1. Fragmented road freight means small shippers still run transport through manual coordination.
2. AutoShip starts with a narrow, repeatable corridor and turns a shipment brief into a governed booking and delivery record.
3. The proof is completed, measurable jobs: utilisation, on-time delivery, fewer admin minutes, and positive contribution margin.
4. Expansion comes from a proven carrier/shipping workflow, not from buying liquidity nationally.

## 12. Team, governance and weekly operating cadence

### Minimum founding capability

- **Commercial/operations founder:** customer discovery, carrier network, live issue ownership and terms.
- **Technical/product founder:** secure product, integrations, data/quality and delivery.
- **Domain advisers:** road-freight operations, insurance/legal, payments and sustainability methodology. Use paid/time-boxed advice where possible.

Do not hire a growth team until founder-led sales has a repeatable message and existing customers repeat.

### Weekly scorecard

| Area | Weekly measure |
| --- | --- |
| Demand | interviews, qualified pipeline, pilots signed, activated shippers |
| Supply | verified providers, live capacity windows, quote coverage, acceptance time |
| Execution | requests, bookings, on-time %, cancellations, claims, median support minutes/job |
| Product | intake completion, quote-to-book conversion, overrides, defects, uptime |
| Economics | GMV, net revenue, variable cost, contribution margin, days to cash collection |
| Trust | verification expiry, security alerts, unresolved incidents, customer satisfaction |

Run a weekly operations review on all failures, a fortnightly product review against evidence, and a monthly board/adviser update with the scorecard and cash runway. Keep an assumption log; promote an assumption to a decision only when evidence supports it.

## 13. First 30 days: founder checklist

- [ ] Appoint one founder as accountable for customer discovery and one for product/engineering.
- [ ] Create a research CRM and interview script; book 20 shippers and 15 carriers.
- [ ] Select a tentative vertical/corridor, then publish the explicit selection criteria.
- [ ] Produce a one-page pilot offer, terms draft and operational checklist; have a logistics-law/payments professional review them before live bookings.
- [ ] Build a waitlist/landing page and a manual intake channel—do not wait for production code to learn.
- [ ] Record five real historical shipment journeys end-to-end and recreate them in AutoShip’s data model.
- [ ] Create separate development/staging/production environment plan; rotate any exposed credentials and confirm `.env.local` is never committed.
- [ ] Define the baseline metrics, event taxonomy and dashboard before the first pilot job.
- [ ] Draft provider verification evidence requirements and a prohibited-cargo list.
- [ ] Set a weekly review and stop/go date at day 30.

## 14. Decision log to update after discovery

Before implementation proceeds past the prototype, record each of these in `docs/decisions/` and update `docs/spec.md` / `docs/tasks.md`:

1. Initial corridor, vertical, equipment category and excluded cargo.
2. AutoShip’s legal/contractual role and payment flow.
3. Provider verification standard and ongoing quality threshold.
4. Price / take-rate model, cancellation/refund rules and carrier payout timing.
5. Production authentication and persistent-data migration plan.
6. Carbon calculation methodology, source factors, claims wording and reporting boundary.
7. Automation permission boundaries, human escalation SLA and kill-switch owner.

## Sources and research hygiene

This document separates cited market signals from planned assumptions. Sources are linked at their point of use and should be rechecked before any external pitch, grant application or customer claim:

- [Department for Transport: Domestic road freight statistics, 2025](https://www.gov.uk/government/statistics/road-freight-statistics-2025/domestic-road-freight-statistics-united-kingdom-2025)
- [Department for Transport: Understanding the road freight market](https://www.gov.uk/government/publications/understanding-the-road-freight-market)
- [DESNZ: provisional UK greenhouse gas emissions, 2025](https://www.gov.uk/government/statistics/provisional-uk-greenhouse-gas-emissions-statistics-2025/2025-uk-greenhouse-gas-emissions-provisional-figures-statistical-release)
- [Innovate UK Business Connect: Freight Innovation Fund Accelerator 2026](https://iuk-business-connect.org.uk/opportunities/freight-innovation-fund-accelerator-2026/)
- [Innovate UK Business Growth](https://www.gov.uk/business-finance-support/innovate-uk-business-growth)
- [IPP: analysis of UK empty-running statistics](https://www.ipp-pooling.com/en/news/statistics-on-empty-miles-in-the-uk-and-eu/)
- [Shiply UK terms](https://www.shiply.com/en-gb/terms), [sennder company overview](https://www.sennder.com/about-us), and [Transporeon Freight Exchange](https://www.transporeon.com/en/platform/freight-marketplace/carrier-lsp/business-model/carrier) for competitor positioning.

Revalidate all grants, competitors’ terms, regulations and market figures immediately before relying on them: they change. Obtain qualified UK legal, insurance, tax, payments and data-protection advice before carrying live customer goods or money.
