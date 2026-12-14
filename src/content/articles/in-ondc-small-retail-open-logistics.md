---
title: "Can ONDC Unbundle Small Retail Without Burning Venture Subsidies?"
description: "India's open commerce protocol lets neighborhood stores plug into multiple apps and third-party delivery riders, though catalog hygiene and returns remain messy."
category: "india"
pubDate: "2026-08-22"
author: "Varshith"
heroImage: "/images/articles/in-ondc-small-retail-open-logistics.jpg"
heroAlt: "Monochrome overhead view of a crowded covered Indian produce market with vendors, baskets, and shoppers"
heroCaption: "Neighborhood merchants and wholesale stallholders handle millions of daily physical transactions outside closed digital marketplaces."
heroCredit: "Wikimedia Commons"
youtubeId: "ugykOPSXskQ"
youtubeTitle: "ONDC Explained: Understanding The 'UPI Of E-Commerce'"
readingTime: 9
featured: false
layoutStyle: "analysis"
videoPlacement: "bottom"
tags:
  - "ONDC"
  - "Digital Commerce"
  - "Retail"
  - "Logistics"
  - "India"
---

At a neighborhood pharmacy and grocery store in Bengaluru's Indiranagar, a shopkeeper checks an incoming order tablet on his counter. The customer placed the order inside Paytm, yet the pharmacy catalog sits on a seller application built by a completely separate software vendor, and a third-party Dunzo or Shadowfax rider arrives fifteen minutes later to pick up the paper bag. None of the three companies share a single corporate balance sheet or proprietary database.

That unbundled transaction is the promise behind the Open Network for Digital Commerce (ONDC), backed by the Department for Promotion of Industry and Internal Trade. Unlike Amazon, Flipkart, Swiggy, or Zomato, which own the storefront app, the merchant onboarding contract, the search ranking algorithm, and the delivery fleet inside one closed garden, ONDC operates as an open communications protocol based on the open-source Beckn specification. Any compliant buyer application can discover inventory published on any compliant seller application and dispatch any independent logistics provider on the same network.

Turning a protocol into profitable everyday retail proved much messier than wiring bank accounts on UPI.

## Why e-commerce resists the UPI playbook

Policymakers frequently call ONDC the UPI of digital commerce, though the physical world behaves very differently from bank-to-bank money transfers. On the Unified Payments Interface, a rupee moving from State Bank of India to HDFC Bank is completely standardized: every rupee looks identical, settlement takes two seconds, and nobody sends back a bruised mango or asks for a different shoe size five days later.

Physical retail breaks down in dozens of edge cases that software protocols alone cannot clean up. A neighborhood kirana shop rarely keeps accurate digital barcodes for its three thousand loose items, meaning stock counts drift out of sync whenever walk-in customers buy the last packet of basmati rice or cooking oil off the shelf. If a buyer app lists an out-of-stock item, cancels the order twenty minutes later, and leaves the customer hungry at dinner time, the consumer blames the app on their phone screen rather than the invisible seller node behind it.

| Marketplace layer | Closed e-commerce platform | ONDC open network | Operational friction point |
| --- | --- | --- | --- |
| Consumer storefront | Single proprietary app | Many buyer apps (Paytm, Magicpin, Ola, Mystore) | Uneven user interface and checkout flows |
| Merchant catalog | Platform-managed SKU taxonomy | Multiple seller apps (SellerApp, GrowthFalcons, Bitsila) | Duplicate SKUs and stale local inventory |
| Delivery fleet | Captive captive-plus-flex riders | Unbundled logistics nodes (Shadowfax, Shiprocket, India Post) | Split accountability on damaged parcels |
| Customer refunds | Centralized instant platform credit | Protocol-routed issue resolution (IGM framework) | Slower dispute closure across three firms |

Because ONDC splits search, catalog hosting, payment settlement, and physical fulfillment across separate network participants, fixing a missing ketchup bottle or a cold biryani box requires an Issue and Grievance Management (IGM) ticket bouncing between three independent tech stacks. Early users quickly noticed that while commissions charged to restaurants and grocers dropped sharply compared with the twenty-five to thirty percent cuts taken by duopoly aggregators, customer support and refund speed lagged badly during peak weekend surges.

## How subsidies inflated early order counts

During 2023 and 2024, monthly order volumes on ONDC climbed rapidly from tens of thousands to well over ten million monthly transactions across food delivery, mobility, groceries, and fashion. Skeptical retail analysts dug beneath the headline chart and saw a familiar Indian startup pattern: heavy cash-back discounts funded partly by ONDC network incentives and aggressive customer-acquisition budgets from buyer apps like Paytm and Magicpin.

A bowl of biryani that cost 240 rupees on Zomato appeared for 110 rupees on an ONDC buyer app thanks to stacked protocol rebates and subsidized fifty-rupee delivery fees. Once ONDC pruned direct buyer-side subsidies in 2024 and shifted incentives toward seller digitization and sustainable logistics fees, discounted food orders cooled abruptly in metro cities, revealing which categories actually worked on unit economics without artificial rebates.

Mobility emerged as one unexpected winner. Auto-rickshaw and cab-hailing apps built on open protocols, most prominently Namma Yatri in Bengaluru and Kochi (later spinning out across Chennai, Kolkata, and Delhi under Juspay and local driver unions), skipped consumer discounts altogether. Drivers paid flat daily or per-ride SaaS fees instead of handing twenty-five percent of every fare to ride-hailing platforms, showing that unbundled matching works smoothly when standardized rides replace messy grocery catalogs.

## Unbundling delivery from city warehouses

For small non-food merchants, fashion boutiques, handicrafts cooperatives, and regional spice brands, ONDC's biggest structural contribution sits in unbundled logistics rather than restaurant discounts. Historically, an independent pickle maker in Guntur or a handloom weaver in Varanasi who wanted pan-India delivery had two choices: surrender margins and search visibility to Amazon and Flipkart, or build a standalone Shopify website and spend fortunes acquiring Google and Instagram clicks.

Through ONDC, a seller node uploads the merchant's catalog once and makes those products visible across multiple buyer apps simultaneously while picking intercity courier rates dynamically from Delhivery, Shiprocket, Blue Dart, or India Post. Logistics providers on the network compete strictly on delivery time, serviceability pin codes, and price per 500-gram slab rather than locking sellers inside exclusive fulfillment warehouses.

Quick-commerce dark stores still hold a massive speed advantage inside dense metropolitan neighborhoods. Blinkit, Zepto, and Swiggy Instamart own climate-controlled 2,500-square-foot micro-warehouses every two kilometers with real-time barcode pickers hitting ten-minute delivery windows. A typical neighborhood kirana connected via an ONDC seller app cannot match ten-minute picking precision because one shopkeeper serves walk-in neighbors, answers phone calls, and packs online baskets simultaneously. Where kiranas actually compete on ONDC is broader neighborhood reach within three to five kilometers, zero platform exclusivity, and personalized credit relationships with regular local households.

## Building trust through network scoring

To stop unreliable seller nodes from poisoning buyer retention, ONDC introduced standardized network-wide scoring metrics tracking cancellation rates, on-time dispatch, order defect ratios, and grievance closure times. Just as credit bureaus track borrower repayment across banks, seller reliability scores travel with a merchant node across every buyer application on the network. If a specific seller app chronically confirms orders it cannot pack, buyer apps can automatically down-rank or filter out that node's inventory from consumer search screens.

Payments settlement received a similar guardrail via the Reconciliation and Settlement Framework (RSF). When four different businesses touch one 600-rupee order, including the buyer app collecting UPI cash, the seller app taking a small software fee, the logistics firm billing 45 rupees for the rider, and the shopkeeper owed the remaining balance, manual bank reconciliations fail at scale. Automated RSF clearinghouses hold funds briefly in escrow and split payouts programmatically once delivery confirmation triggers, cutting working-capital delays that originally kept small grocers wary of online orders.

## Catalog taxonomy headaches across forty million SKUs

Software engineers inside ONDC quickly discovered that matching free-text grocery searches across fifty different seller nodes creates chaotic consumer search screens. One kirana seller app might upload "Amul Gold Milk 1L," a second lists "Amul Full Cream Tetra Pack 1000 ml," and a third posts blurry WhatsApp camera shots with misspelled titles and missing allergen weights.

On Amazon or Flipkart, centralized catalog teams clean product pages, merge identical items under one canonical listing page, and let multiple sellers bid behind a single Buy Box. Because ONDC deliberately avoids centralized retail control, early buyer apps displayed messy walls of twenty duplicate listings for identical toothpaste tubes, pushing shopper drop-off rates skyward. In response, ONDC mandated standardized product taxonomy schemas, mandatory GS1 barcode matching where available, and strict image-quality API validators before buyer apps ingest seller feeds.

Cleaning up regional unbranded items remains harder. Hand-packed turmeric powder from Salem or fresh green chilies weighed in plastic pouches carry no manufacturer barcodes at all, forcing local seller apps to build vernacular voice-to-catalog tools in Hindi, Tamil, Marathi, and Bengali so shopkeepers can photograph items and update prices in seconds during morning restocking.

## Branching into metro tickets, credit, and B2B restocking

What broadened ONDC's volume base beyond subsidized lunch deliveries was turning the Beckn protocol toward standardized services where inventory never spoils or arrives dented.

Public transit ticketing clicked fast. Commuters in Chennai, Kochi, Delhi, and Bengaluru now book metro rail QR passes inside WhatsApp bots, Uber, or Paytm directly through ONDC transit nodes without installing six separate city transit apps. Financial services followed the same rail: Account Aggregator consent flows integrated with ONDC let small shopkeepers apply for working-capital loans and invoice-backed credit lines across competing NBFCs and public banks using verified digital sales histories.

B2B wholesale commerce also gained traction across Tier-2 and Tier-3 towns. Instead of waiting for regional distributor salesmen to visit every Tuesday with paper order pads, neighborhood hardware stores, chemists, and stationery shops browse wholesale distributor catalogs directly on seller-to-buyer nodes, locking transparent bulk rates with India Post or regional parcel fleets handling carton drops.

Meanwhile, small restaurants and regional cloud kitchens learned to run parallel storefronts instead of relying blindly on a single aggregator app. Owners list menus on ONDC seller apps at lower base prices without cannibalizing regular Swiggy or Zomato listings, nudging repeat neighborhood diners toward direct WhatsApp or Magicpin reorders where commissions sit near eight percent rather than twenty-eight percent.

Hyperlocal logistics startups plugged into ONDC also discovered that two-wheeler rider pools perform best when grocery, pharmacy, and restaurant drops blend across the whole day rather than clustering strictly around 1:00 p.m. lunch and 8:00 p.m. dinner peaks.

## What survives once promotional cash ends

By 2026, ONDC stopped chasing vanity comparisons with Blinkit's ten-minute grocery blitz and settled into practical niches where open rails lower distribution costs genuinely. Public procurement portals, rural Farmer Producer Organizations selling pulses and millet flours, metro rail ticketing integrations, small-town electronics dealers, and regional B2B wholesale restocking have quietly become durable volume anchors.

Retailers still pay roughly eight to twelve percent all-in across buyer-app finder fees, seller-node software, and last-mile rider charges on local deliveries, saving roughly half the margin cut of legacy food or marketplace monopolies, though still well above zero. Those savings disappear quickly if return fraud, missed pickups, or clumsy catalog photos push conversion rates down. Whether ONDC captures ten percent or twenty percent of Indian digital retail over the next decade depends less on patriotic speeches about breaking foreign monopolies and entirely on boring plumbing: accurate inventory APIs, automated barcode sync at dusty corner counters, and instant refunds when a carton arrives crushed.
