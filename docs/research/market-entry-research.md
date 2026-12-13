# AutoShip market research and development plan

- Research checked: 11 December 2026
- Status: market-entry hypothesis, not validated product-market fit
- Scope: UK freight, with an initial focus on repeat small-business shipments

## 1. Recommendation

Start with one UK road-freight corridor and one standard pallet or part-load use case for repeat small-business shippers. Build AutoShip as a straightforward freight decision workflow: assess which offers meet the shipment requirements, rank them against the shipper's priorities, book within preset rules, and send exceptions for approval.

Do not launch as a broad road, sea and air marketplace. That would require supply, pricing, operations and compliance across several markets before proving demand in any one of them.

The current app is a prototype. Matching, provider capacity, payments and tracking use seeded or simulated data. There is no live carrier network, persistent customer data, production payment settlement, or verified shipment performance. All commercial claims below are hypotheses until measured in a real pilot.

## 2. Market evidence

| Evidence | Implication and limit |
| --- | --- |
| In the 12 months to June 2026, GB HGVs travelled 5.321 billion kilometres empty, 29% of total vehicle distance. Empty running averaged 27% in the latest three quarters, versus 30% across the previous four years. [DfT, July 2025 to June 2026](https://www.gov.uk/government/statistics/domestic-road-freight-statistics-april-2025-to-march-2026/domestic-road-freight-statistics-united-kingdom-april-2025-to-march-2026) | Spare vehicle mileage is a real operational issue, but this statistic does not show that the capacity is available, suitable, or economically matchable for a particular shipment. AutoShip must prove this lane by lane. |
| In that same period, GB HGVs lifted 1.55 billion tonnes of goods across 18.5 billion vehicle kilometres. | Confirms the scale of domestic road activity, not AutoShip's serviceable market. Build market size from reachable shippers, shipment frequency, corridor supply and actual booking value. |
| DfT analysis found that 92% of UK road-freight businesses had 0 to 9 employees in 2023. [DfT, Understanding the road freight market](https://www.gov.uk/government/publications/understanding-the-road-freight-market) | Small carriers are an important potential supply segment. Fragmentation also makes provider verification, response times and consistent service harder. |

Do not use a global logistics-market estimate as AutoShip's TAM. Calculate the initial serviceable market from a selected corridor: reachable target businesses, eligible loads per month, actual completed-load value and a tested revenue rate.

## 3. Competitor comparison

The market already offers quote comparison, booking, shipment visibility, spare-capacity listings and automated procurement. AutoShip should not claim any one of those features as unique.

| Product | Publicly described offer | What this means for AutoShip |
| --- | --- | --- |
| [Shiply](https://www.shiply.com/en-gb/how-it-works/) | General delivery marketplace. Customers post a job, compare provider quotes and feedback, choose a provider, pay a deposit and communicate with the provider. | A quote list and provider choice are established features. AutoShip needs to reduce the decision and coordination work for repeat business shipments. |
| [AnyVan](https://www.anyvan.com/terms-and-conditions) | Broad delivery and removals service. Its terms describe both an auction model, where customers wait for quotes, and an instant-price model, including for business customers. | Instant pricing alone is not a differentiator. AutoShip should avoid competing as a general bulky-goods courier. |
| [Freightos](https://www.freightos.com/marketplace/) | Multi-provider international freight comparison, booking, payment and shipment management across air, ocean and trucking. | Multi-modal comparison and a single place to manage freight already exist, including for smaller importers. AutoShip's opportunity is a narrower domestic workflow, not simply putting modes on one screen. |
| [Transporeon Autonomous Procurement](https://www.transporeon.com/en/platform/freight-marketplace/shipper/autonomous-procurement) | Automates spot procurement using shipper price guardrails, carrier selection, offer pricing and execution. | AI-assisted or autonomous procurement is already established in freight. AutoShip cannot differentiate by saying it uses AI or books automatically. |
| [RouteFill](https://routefillexchange.com/how-it-works) and [Houlvek](https://www.houlvek.co.uk/) | UK road-freight services promote load posting, return-load or capacity matching, carrier comparisons and shipment records. Houlvek describes itself as building its first community; its public demo does not provide live loads or calculated rates. | Empty-mile matching and end-to-end job records are crowded claims. Newer services show market activity, but their public pages do not establish scale or performance. |

Competitor descriptions reflect public product pages reviewed on 11 December 2026. They are not independent performance tests. For the first corridor, compare live prices, quote response time, carrier coverage and service quality by running the same sample shipments through AutoShip and available alternatives.

## 4. AutoShip's differentiation hypothesis

The most credible positioning is: **a lightweight, policy-led freight desk for small businesses with recurring domestic shipments.** Its proposed advantage is the combination of:

- Shipment-level eligibility checks for dimensions, weight, cargo constraints, pickup readiness and delivery deadline.
- Ranking of eligible options by the shipper's selected priority, such as cost, speed, estimated emissions or a balanced score.
- Company-defined limits that allow low-risk bookings to proceed and route costly, urgent or otherwise exceptional shipments for approval.
- A continuing record of the decision, booking and shipment updates.

This is a positioning hypothesis, not a proven moat. Shiply and Freightos already support comparison and booking; Transporeon already automates freight procurement; newer UK platforms also target spare capacity. AutoShip must show that small-business users can set rules more easily, make fewer manual decisions, and get a reliable shipment outcome at an acceptable total price.

The prototype demonstrates this workflow only with mock data. A real advantage would require live carrier supply, dependable quote and delivery data, repeat shipper usage, and better results on a chosen lane. The defensibility hypothesis is trusted corridor liquidity and shipment-performance data, not the matching algorithm alone.

## 5. Customer and market validation

### Initial customer hypothesis

- **Buyer:** UK small business shipping standard pallets or part loads repeatedly on domestic road routes.
- **User:** Owner, operations lead or office manager currently collecting quotes and coordinating delivery.
- **Supply:** Vetted small carriers with repeat routes and confirmed capacity windows.
- **Exclude initially:** Dangerous goods, temperature-controlled freight, high-value specialist cargo, international customs and consumer removals.

Choose the first vertical and corridor after discovery. Cambridge/London/Midlands can be an interview area, but is not yet a validated launch corridor.

### First 90-day evidence plan

| Test | Target evidence | Decision |
| --- | --- | --- |
| Buyer discovery | Interview 20 shippers about their last real shipment. Record lane, frequency, quotes, time spent, failed deliveries, existing tools and willingness to trial. | Continue only if a focused group shares a recurring, costly coordination problem and can provide real shipment examples. |
| Supply discovery | Interview 15 carriers and verify the actual equipment, routes, availability, insurance and booking process of candidate providers. | Select a corridor only if several providers can serve the same use case reliably. |
| Paid commitment | Secure five design partners willing to run a defined pilot and discuss a real fee. | No commitment means revisit the customer segment or value proposition before adding features. |
| Concierge bookings | Manually coordinate 20 real shipments with consent and clear terms. Record total price, quote time, delivery outcome, support time, cancellation and claims. | Use actual completed jobs to decide whether to automate, change the service or stop. |
| Repeat and economics | Track second bookings within 60 days and contribution margin per completed job. | Expand only when customers repeat and each job can cover variable payment, support and operating costs. |

During interviews, ask customers to reconstruct their last booking and show relevant quotes or records where comfortable. Do not treat positive reactions to a demo as evidence of willingness to pay.

## 6. Product development sequence

| Stage | Product work | Exit condition |
| --- | --- | --- |
| 1. Validate the workflow | Keep the current prototype for demonstrations. Run the pilot manually behind it, using verified providers and real shipment details. Document the operator steps and exceptions. | Target users complete intake, understand the recommendation and commit to repeat or paid use. |
| 2. Prepare for real customers | Before storing live customer data, add production authentication, persistent account-scoped data, separated development/staging/production environments, monitoring, backups and an operator audit trail. Complete privacy, contract, insurance and provider-verification requirements for the chosen service. | A reviewed operational and security checklist, access controls, recovery test and signed pilot terms are in place. |
| 3. Connect the chosen corridor | Start with structured carrier capacity updates or a controlled CSV import. Preserve quote source, price, availability expiry and carrier acceptance. Add booking confirmation, customer notifications, proof of delivery and exception handling. | The system can show current options and operators can resolve missed collections, delays, cancellations and damage reports. |
| 4. Automate proven decisions | Turn only repeatable, low-risk concierge steps into automation. Require fresh quotes, server-side pricing, idempotent booking, explicit approval thresholds and an operator pause path. | Automation improves time or cost without worsening acceptance, on-time delivery, cancellation or claims measures. |
| 5. Expand selectively | Add adjacent lanes or integrations requested by active customers. Consider additional modes only after demand and operating capability are demonstrated. | The first lane retains service quality and positive contribution margin while expansion is tested. |

Do not present SolvaPay's current sandbox debit as marketplace escrow or provider payout. Decide payment collection, refunds and carrier settlement with a qualified payments provider and legal adviser before handling live funds.

## 7. Revenue and funding

### Revenue model to test

Test a transparent per-booking service fee against a disclosed commission and, later, a subscription for recurring policies, team approvals and reporting. Ask pilot customers to choose between concrete offers and observe payment behaviour. Do not adopt a take rate or subscription price until completed bookings show the buyer's value and AutoShip's cost to serve.

Track revenue per completed shipment, carrier payout, payment fees, variable support time, refunds or claims, and contribution margin. Gross merchandise value is not AutoShip revenue.

### Funding route

- **Now:** use founder time, university support and paid design-partner pilots to validate demand and supply before raising to scale.
- **Freight Innovation Fund:** the [2026 Accelerator](https://iuk-business-connect.org.uk/opportunities/freight-innovation-fund-accelerator-2026/) application window closed on 1 June 2026. That round required a UK-registered and VAT-registered SME, 30% match funding, a solution at TRL 5 or higher and a real-world trial. The programme has been extended for 2026 to 2030, but no future AutoShip-suitable call is confirmed here. Monitor the [official programme evaluation and future workstreams](https://assets.publishing.service.gov.uk/media/6aff06c5ccc4c5f2cd423fef/fif-freight-innovation-fund-feasibility-study.pdf#page=17) and check each call's current requirements. The present mock-data prototype alone does not establish eligibility.
- **Pre-seed:** approach logistics operators, sector angels and early-stage investors after the team has repeat paying shippers, verified supply, completed-job outcomes and a credible contribution-margin model. Raise for a proven corridor playbook, not national coverage or unvalidated feature development.

## 8. Key risks and measures

| Risk | Measure before expansion |
| --- | --- |
| Too little supply or demand on a lane | Eligible-option coverage, carrier response time and quote-to-book rate |
| Poor delivery or carrier reliability | On-time rate, cancellations, claims and provider-level performance |
| Manual operations make jobs unprofitable | Support minutes and contribution margin per completed shipment |
| Recommendation is wrong or over-automated | User approval rate, overrides, false matches and policy exceptions |
| Carbon estimate is misleading | Documented factors, calculation version and clear estimate wording |
