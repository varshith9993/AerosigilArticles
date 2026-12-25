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
sources:
  - label: "National Payments Corporation of India (NPCI)"
    url: "https://www.npci.org.in/"
  - label: "Press Information Bureau, Government of India"
    url: "https://pib.gov.in/"
  - label: "Reserve Bank of India (RBI)"
    url: "https://www.rbi.org.in/"
---

At a corner chemist and food shop in Bengaluru's Indiranagar, the owner checks a small tablet by the cash box. A buyer placed an order inside Paytm. Yet the shop's item list sits on a seller app run by a totally different software firm. Fifteen minutes later, a rider from Dunzo or Shadowfax pulls up to grab the paper bag. None of those three firms share one owner or one closed database.

That split-up order is the big pitch behind the Open Network for Digital Commerce (ONDC). Backed by India's trade ministry, it breaks apart the closed walls built by Amazon, Flipkart, Swiggy, and Zomato. Those giants own the buyer app, the shop sign-up deal, the search list, and the bike fleet under one roof. ONDC works as an open rulebook built on the Beckn spec. Any approved buyer app can search goods listed on any approved seller app and send any free rider firm to make the drop.

Turning that open rulebook into healthy daily retail proved far trickier than hooking up banks on UPI.

## Why e-commerce resists the UPI playbook

Leaders often call ONDC the UPI of online shopping. Still, boxes and bags act nothing like bank cash moving across wires. On UPI, one rupee moving from State Bank of India to HDFC Bank is fully standard. Every rupee looks the same, clears in two seconds, and nobody sends back a bruised mango or swaps a shoe size five days later.

Real-world shops hit dozens of messy snags that open code alone cannot fix. A small kirana store rarely keeps live barcodes for three thousand loose items. Stock counts go stale the second a walk-in neighbor grabs the last bag of rice or bottle of oil. If a buyer app sells an item that ran out, cancels twenty minutes later, and leaves a family hungry at night, the buyer blames the app on their phone, not the hidden seller tool behind it.

| Marketplace layer | Closed e-commerce platform | ONDC open network | Operational friction point |
| --- | --- | --- | --- |
| Consumer storefront | Single proprietary app | Many buyer apps (Paytm, Magicpin, Ola, Mystore) | Uneven user interface and checkout flows |
| Merchant catalog | Platform-managed SKU taxonomy | Multiple seller apps (SellerApp, GrowthFalcons, Bitsila) | Duplicate SKUs and stale local inventory |
| Delivery fleet | Captive-plus-flex riders | Unbundled logistics nodes (Shadowfax, Shiprocket, India Post) | Split accountability on damaged parcels |
| Customer refunds | Centralized instant platform credit | Protocol-routed issue resolution (IGM framework) | Slower dispute closure across three firms |

Because ONDC splits search, item lists, cash clearing, and rides across separate firms, fixing a missing sauce cup or cold biryani box gets messy. An Issue and Grievance Management (IGM) ticket must bounce between three different software stacks. Early shoppers loved lower shop fees compared to the 25 to 30 percent cuts taken by top apps. Yet they quickly noticed slow help desks and late refunds on busy weekend nights.

## How subsidies inflated early order counts

In 2023 and 2024, monthly ONDC orders jumped from tens of thousands past ten million across food, rides, groceries, and clothes. Sharp retail watchers looked under the hood and saw an old startup script: heavy cash-back promos paid partly by network perks and big buyer-app push budgets from Paytm and Magicpin.

A bowl of biryani sold for 240 rupees on Zomato showed up for 110 rupees on an ONDC app thanks to stacked rebates and cheap fifty-rupee drop fees. Once ONDC cut direct buyer perks in 2024 and put money toward shop tools and steady delivery pay, cheap food orders cooled fast in big cities. That revealed which lines could stand on real unit math without cash handouts.

Rides turned out to be a surprise winner. Auto and cab apps built on open rules, led by Namma Yatri in Bengaluru and Kochi, skipped fake buyer discounts. It soon spread to Chennai, Kolkata, and Delhi with help from Juspay and local driver groups. Drivers paid flat daily or per-ride fees instead of giving 25 percent of every fare to a giant app. Standardized trips fit open matching far better than messy corner-shop shelves.

## Unbundling delivery from city warehouses

For small makers outside food, ONDC's best gift is open shipping, not cheap lunch promos. A pickle maker in Guntur or a weaver in Varanasi used to face two hard paths to reach buyers across India. They could hand fat margins and search power to Amazon and Flipkart, or build a solo web shop and burn cash on Google and Instagram ads.

On ONDC, a seller node posts the shop's item list once. Those goods then show up across many buyer apps at the same time. For shipping, the shop picks live rates from Delhivery, Shiprocket, Blue Dart, or India Post. Courier firms fight on speed, pin-code reach, and price per 500-gram slab instead of locking shops inside one closed warehouse.

Quick-commerce dark stores still win on raw speed inside tight city blocks. Blinkit, Zepto, and Swiggy Instamart run cool 2,500-square-foot mini-hubs every two kilometers with fast pickers hitting ten-minute drops. A corner kirana on an ONDC app cannot beat ten-minute speed while one owner helps walk-ins, takes calls, and packs bags at once. Where kiranas win is wider neighborhood reach out to three or five kilometers, zero app lock-in, and trusted monthly credit tabs with regular homes.

## Building trust through network scoring

To stop sloppy seller nodes from chasing buyers away, ONDC set up network-wide scores. Those scores track cancel rates, on-time packing, wrong items, and how fast firms close complaints. Just like credit checks follow a borrower across banks, shop scores follow each seller node across every buyer app. If one seller app keeps confirming items it cannot pack, buyer apps drop it down the search screen or hide it automatically.

Cash clearing got a matching safety tool via the Reconciliation and Settlement Framework (RSF). Four firms often touch one 600-rupee basket: the buyer app taking UPI cash, the seller app taking a small tool fee, the rider firm charging 45 rupees, and the shop owed the rest. Doing that math by hand fails at scale. Automated RSF desks hold cash briefly in escrow and split payouts once the drop clears. That cuts payout delays that once scared small grocers away from online sales.

## Catalog taxonomy headaches across forty million SKUs

Engineers inside ONDC quickly ran into a messy text problem. Merging free-text lists from fifty seller apps turns search pages into clutter. One shop writes "Amul Gold Milk 1L." A second types "Amul Full Cream Tetra Pack 1000 ml." A third uploads a blurry phone photo with bad spelling and missing weight info.

On Amazon or Flipkart, one central team cleans pages, merges twin items into one clean slot, and lets sellers bid behind a single Buy Box. ONDC avoids central control on purpose. So early buyer apps showed ugly walls of twenty identical toothpaste tubes, pushing shoppers to quit. ONDC fought back with strict product lists, GS1 barcode checks where possible, and sharper photo checks before buyer apps load a seller feed.

Local loose goods stay much harder to tame. Hand-packed turmeric from Salem or fresh green chilies in plain bags carry no printed barcodes at all. Seller apps now build local voice-to-list tools in Hindi, Tamil, Marathi, and Bengali. Shopkeepers snap a quick photo and speak the price during morning restocking to keep shelves fresh.

## Branching into metro tickets, credit, and B2B restocking

What pushed ONDC past cheap lunch promos was shifting the Beckn protocol toward clean services where nothing spoils or cracks in transit.

Metro rail tickets took off fast. Riders in Chennai, Kochi, Delhi, and Bengaluru now buy QR rail passes inside WhatsApp bots, Uber, or Paytm straight over ONDC rails. Nobody needs six different city rail apps on their phone. Money tools jumped on the same track. Account Aggregator sharing lets small shops ask competing lenders and public banks for working loans using verified digital sales trails.

Transit shows the open model at its cleanest. A rail pass never bruises in a bag, never comes back torn, and needs zero rider pickups. Riders tap, pay by UPI, and scan the QR code at the gate in two seconds. That smooth flow brings millions of regular phone users onto open rails every single week without burning a single rupee on cash-back promos.

Wholesale B2B buying also grew across Tier-2 and Tier-3 towns. Hardware shops, chemists, and paper stores used to wait for a distributor rep every Tuesday with a paper pad. Now they check live bulk lists on open nodes and lock clear carton rates shipped by India Post or regional truck fleets.

Small owners like the price check too. Seeing three wholesale bids side by side lets a tiny town shop spot unfair markups right away. Better margins on soap, tea, and snacks help local stores stay open when giant online apps fight over big-city shoppers.

Those small margin wins matter most in towns with tight family cash flows. Every extra rupee kept at the corner counter helps pay rent, power bills, and staff wages on time.

Small food spots learned a smart balancing act too. They stay on Swiggy and Zomato to catch new diners, while also listing on ONDC apps at lower base prices. Repeat locals drift over to direct WhatsApp or Magicpin reorders where fees sit near eight percent instead of twenty-eight.

Bike fleets on ONDC found a nice perk as well. Two-wheeler pools earn better when grocery, drug, and food runs spread across the whole day instead of piling up only at 1:00 p.m. lunch and 8:00 p.m. dinner peaks.

## What survives once promotional cash ends

By 2026, ONDC stopped chasing splashy fights with Blinkit's ten-minute rush. It settled into real niches where open rails actually trim selling costs. Public buying portals, farm groups selling pulses and millet flour, metro QR tickets, small-town gadget shops, and B2B restocking now drive steady daily volume.

Shops still pay roughly eight to twelve percent total across buyer-app fees, seller software, and rider charges on local drops. That saves about half the bite of old food and shopping giants, though it is far from free. Even those savings vanish fast if fake returns, late pickups, or poor photos sink repeat sales. Whether ONDC takes ten or twenty percent of Indian online retail over the next decade depends less on big speeches about breaking giants. It comes down to boring daily pipes: clean stock APIs, live barcode sync at dusty counters, and fast refunds when a box shows up crushed.
