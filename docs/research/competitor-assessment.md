# Freightos, Shiply, AnyVan and AutoShip: competitor and viability assessment

- Research checked: 11 December 2026
- Geography: UK opportunity, with international freight context
- Status: evidence-based market assessment; AutoShip's product-market fit is unproven

## Executive view

The market category is real: Freightos has built a global freight booking and software business, while AnyVan and Shiply have established large transport marketplaces around local and bulky-item delivery. Each has a different advantage:

- **Freightos** joins freight supply to procurement software. Its strength is digital access to real freight rates, bookings, carrier connections and tools embedded in forwarder and shipper workflows.
- **Shiply** turns spare transport capacity into a public quote market. Customers post a job, compare competing bids and reviews, and choose a provider.
- **AnyVan** sells a managed service. It sets an instant customer price, chooses a vetted local provider, and manages the job, tracking and support.

Those companies already cover quote comparison, bookings, spare-capacity matching, automated pricing, payments, shipment visibility and multi-mode freight. None of those features alone is a defensible AutoShip USP.

**AutoShip could be viable as a focused freight desk for small businesses with repeat shipments:** collect or import options from a small set of carriers, check each shipment against the company's rules, book routine work, and send exceptions to a person. This is different from first trying to assemble a broad marketplace across road, sea and air. Start with one repeatable road-freight use case and one corridor, then add supply only where real pilot demand requires it.

This is a hypothesis to test, not a finding of product-market fit. AutoShip's current prototype has no live carrier rates or capacity, its app data is in memory, its matching is single-listing rather than multi-leg, and its tracking and payment flows are simulated or sandbox-only ([current handoff and known gaps](../handoff.md)).

## At-a-glance comparison

| | Freightos | Shiply | AnyVan | AutoShip today |
|---|---|---|---|---|
| **Core job** | Digital freight procurement and software for international shippers, forwarders and carriers | Let customers collect and compare bids for a transport job | Quote and manage a delivery or move, then assign a provider | Demonstrate shipment intake, rules-based matching, ranking, approval and simulated booking |
| **Main buyers** | Importers/exporters, SMB and enterprise shippers, freight forwarders | Individuals and businesses moving goods | Consumers, businesses and brands buying removals, delivery and vehicle transport | Intended: small businesses moving goods |
| **Main supply** | Airlines, ocean carriers, trucking carriers and forwarders | Couriers, hauliers, movers and specialist transport providers | Vetted local transport partners and moving teams | Demo provider listings only |
| **Customer decision** | Search, compare and book digital freight options; software supports procurement | Review bids and feedback, then choose a bidder | Receive an instant price; AnyVan selects and manages the assigned team | User can compare or let Autopilot rank, apply policy and book a demo option |
| **How it earns** | SaaS/data subscriptions and services, transaction and payment fees, ancillary/customs services | Success fee charged to the provider when a job is won | For private customers, retains the difference between customer price and provider price; other terms vary by customer type | No validated revenue model; sandbox payments are not revenue or provider settlement |
| **Strategic lesson** | Workflow software can create recurring revenue and make marketplace transactions follow | Low-friction listings plus reviews help match fragmented demand to spare capacity | Customers pay for reliability and a managed outcome, not just matching | Validate a narrow workflow and real operating economics before building a large network |

### Competitive boundary

These three are useful benchmarks, but they are not the full set AutoShip would face. Freight procurement tools such as Transporeon's Autonomous Procurement, UK road-freight services such as RouteFill and Houlvek, traditional forwarders, carrier portals, spreadsheets and email are also alternatives. The project's [market-entry research](market-entry-research.md) already lists Transporeon, RouteFill and Houlvek. During discovery, ask each shipper to compare AutoShip with the tools and providers used for their last real booking; that reveals the actual switching alternative for the chosen lane.

## Freightos

### Selling points and USP

Freightos positions itself as a vendor-neutral digital infrastructure layer for international freight. Its products cover pricing, quoting, procurement, booking and payment. Freightos.com serves importers/exporters; WebCargo by Freightos connects forwarders with airline cargo capacity; Freightos for Forwarders provides rate management, quoting, booking, portals, TMS/API connections and payment features. It has expanded its offering across air and ocean, with some ground freight support, and also sells market data and procurement software ([company overview](https://www.freightos.com/about-us/), [Freightos for Forwarders](https://www.freightos.com/forwarders/)).

The strongest advantage is the **combination of connected carrier supply and workflow software**. Buyers can receive live quotes and book; forwarders can manage their own negotiated rates beside live rates; carriers gain a digital sales and distribution channel. Freightos reports 77 carriers actively selling in Q4 2025, 3,500+ forwarders across roughly 10,000 offices, and 21,000 SMB importers/exporters that have procured on Freightos.com since inception. It processed about 1.6 million platform transactions and $1.29 billion in gross booking value in 2025 ([2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1927719/000110465926034941/crgo-20251231x20f.htm), [2025 results](https://www.freightos.com/press-release/freightos-reports-fourth-quarter-and-full-year-2025-results/)).

Its public filing says users who adopt Freightos solutions produce transaction retention around three times that of users who do not. Freightos describes software adoption as the driver for later platform booking growth. That is a useful marketplace lesson: integrate into a customer's daily rate, quote and procurement work before expecting that customer to transact through a new marketplace. The company's filing also identifies seller coverage, buyer coverage, integrations and industry technology adoption as material risks.

### Customers

Freightos serves all three sides of freight: carriers, freight forwarders and business shippers. Customer size ranges from SMB importers/exporters and small/midsize forwarders using self-service tools to multinational forwarders and enterprise procurement teams using paid software and direct enterprise sales. Its filing lists large forwarder customers including FedEx Logistics, DSV/DB Schenker, CEVA and Nippon Express.

### How Freightos makes money

Freightos reported **US$29.5m revenue for 2025**: US$19.6m from its Solutions segment and US$9.9m from Platform. Solutions revenue is mostly recurring SaaS and data subscriptions, commonly priced per user, site or negotiated enterprise licence, plus data ingestion, configuration, engineering and setup services. Platform revenue includes buyer/seller transaction fees, payment-related fees and ancillary services such as insurance and customs brokerage. Fees can be flat per transaction or a percentage of booking value. The company reported an average platform take rate of about **0.8% of GBV in 2025**, with category-level variation; the large booking value should not be confused with Freightos revenue ([2025 Form 20-F](https://www.sec.gov/Archives/edgar/data/1927719/000110465926034941/crgo-20251231x20f.htm), [2025 results](https://www.freightos.com/press-release/freightos-reports-fourth-quarter-and-full-year-2025-results/)).

Freightos for Forwarders says its basic air-booking search and booking is free for forwarders; paid modules include rate management, customer sales portals and integrations. It says airlines pay fixed fees for some bookings, while it does not mark up general air cargo rates. Its mix shows why a B2B workflow product can support a freight marketplace: recurring software revenue is less dependent on a thin take rate on each shipment.

### What this means for AutoShip

AutoShip cannot claim that multi-mode comparison or online booking is unique. Freightos already has a deep international freight system and a software-led route to marketplace liquidity. Competing head-on for global air/ocean booking would require carrier integrations, rate quality, enterprise security, customs and substantial sales effort. A lighter SMB tool that can work across customers' existing carrier accounts may be a more practical opening, if small shippers actually have enough repeat work and fragmented admin to pay for it.

## Shiply

### Selling points and USP

Shiply is a **request-for-quotes marketplace** for deliveries of furniture, vehicles and other goods. The customer describes a job; providers bid; the customer compares price, provider profiles and feedback, then selects a quote. Shiply advertises quotes up to 75% below standard rates, reviews, a refundable deposit and direct communication with the chosen delivery company ([How Shiply Works](https://www.shiply.com/en-gb/how-it-works/)).

For transport providers, the pitch is access to customer demand without subscription or sign-up fees, with search and alerts for jobs along a route. Shiply explicitly promotes full loads, part loads and backloads, positioning its marketplace as a way to monetize unused capacity ([provider marketplace](https://www.shiply.com/service_providers/)). Its product relies on competition between providers and customer choice; customers wait for bids and take responsibility for selecting a suitable provider. Under its UK terms, Shiply describes the site as a neutral venue and says the customer and provider negotiate the transaction themselves ([terms](https://www.shiply.com/terms)).

### Customers

Demand comes from consumers and businesses with one-off or occasional transport needs: household items, furniture, vehicles, equipment and other bulky deliveries. Supply includes independent couriers, small haulage firms, movers and specialist transport companies looking to win additional jobs, fill spare capacity or find backloads. Shiply's website says it has millions of users and thousands of new jobs posted daily; those are company claims, not audited operating statistics.

### How Shiply makes money

The listing and quote process is free. Shiply charges providers a **success fee** when their quote wins. Its provider page says the fee is usually around 10–15% and added on top of the amount the provider wants to receive; terms say the fee is tiered, varies by category and is calculated when a quote is placed. The customer pays a deposit equal to the fee at acceptance; Shiply transfers it to the provider account and deducts its fee, while the provider collects the remaining balance directly from the customer ([provider page](https://www.shiply.com/service_providers/), [UK terms](https://www.shiply.com/terms), [provider fee FAQ](https://support.shiply.com/support/solutions/articles/3362-do-i-have-to-pay-to-use-shiply-)).

The reviewed official material documents the fee structure, but does not disclose the marketplace's revenue or profit. That limits financial comparison with public Freightos and the filed AnyVan accounts.

### What this means for AutoShip

Shiply's model is good at accommodating irregular jobs and fragmented providers: do not require supply to pre-integrate or subscribe, and let a provider bid for work that suits its route. But quote competition is a familiar customer experience and doesn't remove the buyer's decision or coordination burden. AutoShip needs to demonstrate a better repeat-shipment workflow for businesses, rather than repackage a public load board with an automated ranking screen.

## AnyVan

### Selling points and USP

AnyVan presents itself as a **managed marketplace**. It offers a personalised instant price, chooses an appropriate provider from its network, and manages the move through customer support, notifications, live tracking and post-job feedback. It covers home and office removals, furniture and large-item deliveries, vehicle moves, storage and related services. It also serves retail and online brands such as Gumtree, Dunelm, TK Maxx and Vinted, plus automotive businesses including Tesla, The AA and Europcar ([how AnyVan works](https://www.anyvan.com/how-anyvan-works), [customer FAQ](https://www.anyvan.com/faqs/customer)).

AnyVan says its routing technology matches work to providers already operating nearby, combines jobs and fills return journeys. It advertises customer savings up to 40% against traditional movers and highlights fewer empty miles. It also emphasizes vetted providers, a standard price, customer support and £50,000 fire-and-theft cover on moves. These are powerful trust and service claims for an otherwise fragmented category; the savings and carbon figures are company-reported claims, not independent comparisons.

Its supplier proposition is equally operational: partner drivers can choose jobs or combined journeys, receive upfront job prices, use free business tools and driver apps, get proof-of-delivery and live-tracking tools, and receive routine payment typically within 10 days. AnyVan advertises more than 7,000 jobs per week and says provider onboarding can be completed in around 24 hours ([transport partner page](https://www.anyvan.com/become-a-transport-partner)).

### Customers

AnyVan has both consumer and business demand. Consumer jobs include household removals and single large-item transport. Business demand includes retailers and marketplaces needing bulky-item home delivery, and automotive firms moving vehicles. Its supply is a large network of local moving and delivery partners, rather than an owned fleet. AnyVan's customer FAQ describes a 3,700+ partner network; the 2025 company report calls its business asset-light and says it serves consumers and recognised household brands ([customer FAQ](https://www.anyvan.com/faqs/customer), [2025 Companies House accounts](https://find-and-update.company-information.service.gov.uk/company/06837274/filing-history/MzQ5MjE4MzYxMGFkaXF6a2N4/document)).

### How AnyVan makes money

For private customers, AnyVan's terms say it acts as the transport partner's agent and retains the difference between the price paid by the customer and the price charged by the provider. Its terms distinguish business customers, for whom AnyVan acts as principal. AnyVan also advertises a small fee for express payment to eligible providers. The exact commercial schedule can vary by service and customer type; no single public commission percentage is stated ([AnyVan terms](https://www.anyvan.com/terms-and-conditions), [partner payments](https://www.anyvan.com/become-a-transport-partner)).

The latest filed UK company accounts cover the year ending 31 March 2025. Anyvan Ltd reported **£34.7m turnover**, up 26% year on year, and the strategic report stated £2.4m EBITDA profit. The statutory accounts show £130,101 operating profit and a £376,493 loss after tax. These are figures for Anyvan Ltd, not a claim about the entire group or every service line ([Companies House filing](https://find-and-update.company-information.service.gov.uk/company/06837274/filing-history/MzQ5MjE4MzYxMGFkaXF6a2N4/document)).

### What this means for AutoShip

AnyVan demonstrates that matching and empty-mile use become valuable when paired with operational control, predictable pricing, a supplier network, provider vetting, customer support, tracking and a remedy when a job goes wrong. A matching algorithm alone does not produce the customer experience. AutoShip would need to choose its service responsibility carefully: a procurement tool that lets existing carriers fulfill jobs has different insurance, claims, payment and support obligations from a managed transport marketplace.

## Is there a wide market for AutoShip?

There is a large upper-level pool, but headline counts are not a serviceable market. The UK's 2026 business population estimate is **5.58m SMEs**; 4.12m have no employees besides the owner(s), while 1.47m businesses have employees. Wholesale and retail has 523,000 SME businesses. These are all-business counts, not counts of companies shipping pallets regularly or willing to pay for freight software ([DBT, Business Population Estimates 2026](https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release)).

The latest available government exporter count cited here is for 2024: around **331,000 registered SME exporters of goods and/or services**. It is a closer signal for international trade, but includes service exporters and says nothing about shipment frequency, mode, booking process or spend ([DBT, Exporting Businesses 2016–2024](https://www.gov.uk/government/statistics/number-of-exporting-registered-businesses-in-the-uk-2016-to-2024/number-of-exporting-registered-businesses-in-the-uk-2016-to-2024)). Freightos itself reports 21,000 SMB importers/exporters transacting since inception, showing both a genuine SMB segment and an established competitor serving it.

Therefore:

- **The broader logistics category is viable.** Competitor scale and AnyVan's reported turnover show that customers pay for digital freight access, software and managed transport.
- **AutoShip's particular opportunity remains unproven.** A viable first market is likely much smaller than UK SME counts: businesses shipping physical goods repeatedly, on lanes where usable capacity and real quotes are consistently available, and where manual procurement costs time or money.
- **A broad multi-modal marketplace is a poor first launch.** It puts AutoShip against established networks before it has reliable supply, current pricing, provider coverage, operational support or enough transactions to create liquidity.

The first serviceable market calculation should use actual evidence from one segment and corridor:

`reachable target shippers × eligible shipments per shipper × booked value × tested AutoShip revenue per shipment`

For a software-first model, add `paying accounts × tested subscription price`. Deduct variable support, payment, onboarding and exception costs. Do not treat carrier GMV as AutoShip revenue.

## Recommended AutoShip positioning

Position AutoShip as **a lightweight, policy-led freight desk for small businesses with repeat domestic shipments**. Its job is to make recurring transport decisions and exceptions easier across a customer's available carrier options. It should initially ingest supplier options through a small number of practical channels, such as structured CSV or controlled manual entry, before investing in broad carrier APIs or recruiting an open provider marketplace.

The useful promise is: *“For routine shipments, AutoShip checks the real options against your business rules and books the best eligible one. You only step in when a shipment needs a decision.”* The potential difference is a simple, configurable decision and exception workflow for small firms, with one auditable shipment record. It is not “we use AI,” “we match empty space,” “we compare quotes,” or “we cover road, sea and air”; competitors already demonstrate those ideas.

Start by testing **standard pallet or part-load road freight for product businesses shipping repeatedly on a domestic corridor**. Choose the vertical and corridor from customer and carrier evidence; do not assume a route such as Cambridge–London–Midlands is attractive until both sides show repeat demand and usable supply. Exclude consumer removals, dangerous goods, temperature-controlled freight, international customs and high-value specialist loads in the first pilot.

This focus gives AutoShip a more testable value proposition:

1. Normalize real provider offers with price, validity, pickup window, delivery promise and handling restrictions.
2. Check hard fit and delivery constraints before ranking.
3. Apply the shipper's spend and risk rules, with a clear approval path and audit trail.
4. Track confirmation, delivery and exceptions across providers.
5. Show savings and carbon only from measured, documented baselines and factors.

## Next steps

The existing [market-entry research](market-entry-research.md) sets out a 90-day validation sequence. The following are the decisions and evidence to prioritise:

### 1. Confirm the buyer problem before building integrations

Interview around 20 product businesses that ship physical goods, and reconstruct their last two or three bookings. Record shipment type, frequency, lanes, providers, number of quotes, staff time, missed collections, price volatility, tracking and claims. Ask to inspect example quote or booking records where appropriate. Identify who owns the budget and what would cause them to switch. Interview around 15 potential carriers on the same lanes about equipment, routes, spare capacity, booking confirmation, payment terms and claims.

### 2. Secure a narrow pilot on both sides

Select one shipment profile and corridor only where multiple providers can quote it reliably. Secure five design partners willing to run a defined pilot and discuss a real fee. Agree data-sharing, provider verification, price validity, service responsibility, support and cancellation terms before arranging a live load.

### 3. Run the first 20 shipments as a concierge service

Manually collect and normalize real offers, use the current prototype only to demonstrate the decision flow, and coordinate 20 real shipments with explicit customer consent. Record the incumbent option and the time/cost baseline. Do not describe sandbox debits as payment settlement, and do not present simulated capacity or tracking as live logistics.

### 4. Test willingness to pay and per-shipment economics

Offer customers concrete alternatives: a transparent fee per completed booking, a monthly fee for recurring workflow and approvals, and a simple combined offer. Observe which they accept and pay for. Freightos shows the value of recurring workflow revenue; Shiply shows providers may pay when new work is won; AnyVan captures the service margin while controlling the customer price. AutoShip should not copy a percentage fee without proving who receives value and whether the margin covers support and exceptions.

Track, for each completed shipment, booking value, AutoShip revenue, carrier payout, payment fees, support minutes, cancellation/refund cost and contribution margin. SolvaPay's current sandbox adapter does not settle carriers or hold delivery escrow; a production payment and payout model needs a separate design and provider.

### 5. Automate only the steps that repeat safely

Before taking live customer data or moving real money, replace demo authentication and in-memory storage, add production monitoring and recovery, and resolve provider verification, privacy, insurance, booking contract, cancellation, refund, damage and payout responsibilities. Then connect a controlled supply source and confirm each booking with the carrier. Add broader automation only after manual operations reveal stable rules and exception patterns.

### 6. Decide from outcome measures, not demo reactions

Measure:

- Share of pilot shipments with at least one valid option and with multiple options.
- Time from shipment request to confirmed booking, compared with the customer's current process.
- Delivered price and staff time saved against the recorded baseline.
- Recommendation acceptance, manual overrides, repeat use within 60 days and willingness to continue at a real price.
- On-time delivery, carrier cancellations, claims, support time and contribution margin per completed shipment.

Expand to another corridor only when the first corridor has repeat customers, dependable provider coverage, acceptable delivery outcomes and positive contribution margin after variable operating costs. Add another mode only when paying pilot customers ask for it and AutoShip can support its booking and exception obligations.

## Sources and limits

Company product pages and marketing claims establish what each platform says it offers; they are not independent tests of service quality, price savings or emissions. Freightos is a public company with SEC filings and annual results. Shiply's cited official terms and support pages disclose its fee mechanism but not its revenue or profitability. AnyVan's cited Companies House filing is for Anyvan Ltd and its UK statutory reporting. Government business counts define broad populations; they do not identify AutoShip's buyers. All access dates and interpretations are as of 11 December 2026.

Key primary sources:

- [Freightos 2025 Form 20-F, SEC](https://www.sec.gov/Archives/edgar/data/1927719/000110465926034941/crgo-20251231x20f.htm)
- [Freightos 2025 results](https://www.freightos.com/press-release/freightos-reports-fourth-quarter-and-full-year-2025-results/)
- [Freightos for Forwarders](https://www.freightos.com/forwarders/)
- [Shiply: How it works](https://www.shiply.com/en-gb/how-it-works/)
- [Shiply provider marketplace](https://www.shiply.com/service_providers/)
- [Shiply UK terms](https://www.shiply.com/terms)
- [AnyVan: How it works](https://www.anyvan.com/how-anyvan-works)
- [AnyVan customer FAQ](https://www.anyvan.com/faqs/customer)
- [AnyVan transport partners](https://www.anyvan.com/become-a-transport-partner)
- [AnyVan terms and conditions](https://www.anyvan.com/terms-and-conditions)
- [Anyvan Ltd 2025 accounts, Companies House](https://find-and-update.company-information.service.gov.uk/company/06837274/filing-history/MzQ5MjE4MzYxMGFkaXF6a2N4/document)
- [UK Business Population Estimates 2026, DBT](https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release)
- [UK exporting businesses 2016–2024, DBT](https://www.gov.uk/government/statistics/number-of-exporting-registered-businesses-in-the-uk-2016-to-2024/number-of-exporting-registered-businesses-in-the-uk-2016-to-2024)
