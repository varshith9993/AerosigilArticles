---
title: "How India's UPI Network Is Linking With Foreign Payment Systems"
description: "Bilateral fast-payment corridors with Singapore, the UAE, and ASEAN neighbors are turning domestic QR rails into remittance infrastructure."
category: "india"
pubDate: "2026-12-08"
author: "Varshith"
heroImage: "/images/articles/upi-global-cross-border-payments.jpg"
heroAlt: "Customer scanning a QR payment code with a smartphone at a retail counter"
heroCaption: "Unified Payments Interface QR codes have become standard across Indian retail and cross-border corridors."
heroCredit: "European Commission / Wikimedia Commons (CC BY 4.0)"
youtubeId: "s0hdiDyBOTg"
youtubeTitle: "UPI's Global Expansion: NRIs Can Soon Use UPI With International Mobile Number | Newscentre"
readingTime: 8
featured: true
layoutStyle: "explainer"
videoPlacement: "bottom"
keyPoints:
  - "NPCI International (NIPL) expands UPI abroad via two distinct models: overseas merchant QR acceptance for travelers and switch-to-switch remittance links."
  - "The India-Singapore UPI-PayNow corridor settles transfers in seconds by linking central switches directly and locking in FX rates upfront."
  - "Cross-border flows remain modest compared with traditional transfer apps because nostro-vostro liquidity rules and KYC compliance keep transaction caps tight."
  - "India joined the BIS-led Project Nexus in June 2024 to replace slow bilateral treaties with a single multilateral gateway across ASEAN payment networks."
tags:
  - "UPI"
  - "Fintech"
  - "India"
  - "Digital Payments"
---

When an Indian engineer in Singapore opens her DBS banking app and sends S$400 to her mother's State Bank of India account, she types only a mobile number or a UPI ID ending in `@oksbi`. Within five seconds, the screen displays the exact rupee amount her mother will receive, locks the Singapore-dollar exchange rate, and settles the transfer. She skips the 11-character SWIFT routing codes, avoids a $15 intermediary wire fee, and does not wait two days over a weekend.

Domestic UPI volume routinely clears 15 billion monthly payments inside India, handling everything from Rs 20 roadside tea bills to Rs 100,000 rent transfers in under three seconds. Outside India's borders, however, moving money home has historically relied on correspondent banking chains built in the 1970s, where wire charges and opaque currency spreads shave 3 to 6 percent off a migrant worker's remittance.

NPCI International Payments Limited (NIPL), the overseas subsidiary of the National Payments Corporation of India, was created in 2020 to export that domestic speed across borders. Rather than trying to build a global credit-card network to rival Visa or Mastercard from scratch, NIPL is pursuing two parallel tracks: wiring UPI apps into foreign merchant QR terminals for Indian travelers, and linking UPI directly to foreign real-time payment switches for remittances.

## How UPI PayNow and bilateral links work

The technical blueprint for direct switch integration is the UPI-PayNow linkage between India and Singapore, launched jointly in February 2023 by the Reserve Bank of India (RBI) and the Monetary Authority of Singapore (MAS).

Under traditional correspondent banking, a remittance hops from a sending bank to one or more intermediary banks holding pre-funded accounts in each currency before reaching the recipient's domestic clearing house. In the UPI-PayNow link, the two national payment switches talk directly through standardized APIs. Participating Singapore institutions such as DBS and Liquid Group route encrypted payment instructions through PayNow to NPCI, which resolves the Indian recipient's UPI virtual payment address and credits participating Indian banks including SBI, ICICI Bank, Axis Bank, Indian Bank, and Indian Overseas Bank.

Because both switches operate 24 hours a day, settlement happens in seconds, and the sending app quotes the exact foreign exchange rate and fee before the user hits confirm. Outbound transfers from India along the same rail remain subject to the RBI's Liberalised Remittance Scheme (LRS) caps and stricter purpose-code checks.

Beyond Singapore, NIPL signed bilateral agreements across the Gulf, South Asia, and Europe. In the United Arab Emirates, home to roughly 3.5 million Indian expatriates and the single largest source of India's inbound remittances, NIPL partnered with Network International and Al Etihad Payments to enable UPI QR payments across Dubai and Abu Dhabi retail stores while building out bank-to-bank links with the UAE's Aani instant-payment platform. Similar merchant QR links went live in France via Lyra (starting at the Eiffel Tower and Galeries Lafayette), in Sri Lanka via LankaPay, in Mauritius via MauCAS, and in Nepal via Fonepay.

| Corridor / Country | Partner Network | Primary Use Case | Operational Scope |
| --- | --- | --- | --- |
| Singapore | PayNow (MAS) | Person-to-person remittances | Live since Feb 2023 (capped daily limits) |
| UAE | Network International / Aani | Merchant QR and remittances | Merchant QR live; P2P rails expanding |
| France | Lyra | Merchant QR acceptance (tourism) | Live at Eiffel Tower and major retail sites |
| Sri Lanka & Mauritius | LankaPay / MauCAS | Merchant QR acceptance | Live since Feb 2024 |
| Nepal | Fonepay | Cross-border merchant QR | Live since 2024 |

## Merchant QR acceptance vs. full remittance rails

Understanding how UPI works abroad requires separating merchant QR acceptance from peer-to-peer remittances, because the two use very different plumbing behind the scenes.

When an Indian tourist scans a QR code at a Paris museum or a Dubai duty-free counter via Lyra or Network International, the transaction settles as an international merchant payment, functionally similar to tapping a Visa debit card. The traveler's Indian UPI app (such as PhonePe, Google Pay, BHIM, or Paytm) prompts the user to enable UPI International and displays the rupee debit amount including the bank's currency conversion spread. The traveler's Indian bank debits rupees, and a designated settlement bank converts and credits euros or dirhams to the foreign acquirer, which pays the merchant.

Full person-to-person remittance corridors are far harder to wire up and scale. Connecting two domestic fast-payment switches requires harmonizing anti-money laundering (AML) screening, sanctions filtering, and real-time liquidity management across two central bank jurisdictions. Even when payment messages travel in milliseconds, real money still has to settle between commercial banks.

In early fast-payment links, settlement banks must hold pre-funded liquidity pools in both currencies to absorb time-zone differences and weekend surges. That liquidity requirement limits how many banks join at launch and forces regulators to keep daily transfer limits modest, such as S$1,000 per day on the initial Singapore-India corridor. As a result, while domestic UPI moves hundreds of millions of payments a day, cross-border linked corridors still handle a tiny slice of India's $125 billion-plus annual inward remittance market. Most non-resident Indians sending large family transfers still use Wise, Remitly, or traditional bank wires because those channels allow higher single-transfer limits and wider multi-bank access.

## Questions on settlement, FX spreads, and fees

How does a foreign merchant get paid if the Indian user pays in rupees?
The merchant never touches rupees. A licensed local payment acquirer, such as Lyra in France or Network International in the UAE, settles with the merchant in euros or dirhams on their normal payout cycle, while NIPL's cross-border settlement bank handles the rupee-to-foreign-currency conversion on the back end.

Is international UPI free like domestic UPI?
No. Inside India, the government mandated zero Merchant Discount Rate (MDR) on domestic UPI person-to-merchant transactions to drive retail adoption. Cross-border UPI transactions carry foreign exchange spreads set by the issuing Indian bank, typically 1.5 to 3 percent depending on the bank, plus small international acquiring fees paid by the overseas merchant. Even with that spread, users often pay less than standard credit-card foreign transaction markups of 3.5 percent plus GST.

Can non-resident Indians use UPI without an Indian SIM card?
Yes, for eligible accounts. NPCI enabled Non-Resident External (NRE) and Non-Resident Ordinary (NRO) accounts to link directly to international mobile numbers across more than a dozen countries, including the United States, United Kingdom, UAE, Singapore, Australia, and Canada. That fixed a long-standing headache for diaspora visitors who previously had to keep an Indian SIM active just to pay cab drivers or kirana stores while visiting family. Users still need an active Indian bank account compliant with NRI KYC rules, and banks authenticate device binding through international SMS verification.

What happens if a cross-border UPI payment fails or gets debited twice?
Cross-border transactions follow NPCI's dispute-resolution rules alongside bilateral partner protocols. If a merchant terminal times out after debiting rupees from a traveler's account, automated reconciliation between the Indian issuing bank, NIPL's settlement partner, and the foreign acquirer typically reverses the hold within one to five business days, though FX rate differences on refunds remain governed by the issuing bank's card-like settlement terms.

## Exporting the UPI architecture itself

Where NIPL's strategy turns geopolitical is licensing the underlying software architecture rather than merely connecting existing pipes. In June 2024, NIPL signed an agreement with the Central Reserve Bank of Peru to help build a UPI-style real-time payment system in South America. A similar agreement with the Bank of Namibia aims to deploy an interoperable domestic instant-payment switch modeled on India's open protocol, with discussions underway across parts of Africa and the Caribbean.

For partner central banks, licensing India's stack offers a tested, open-protocol alternative to proprietary Western card rails without handing national retail payment data to a foreign commercial network. For India, compatible messaging standards mean countries running UPI-derived domestic switches can connect back to Indian banks with far less technical friction, while Indian fintech vendors gain an opening to sell fraud-scoring, QR onboarding, and switch-management software abroad.

## Compliance hurdles and Project Nexus

Scaling cross-border fast payments faces two stubborn structural limits. The first is India's own foreign exchange control regime. Because the Indian rupee is not fully convertible on the capital account, outbound transfers from Indian residents must pass strict purpose-code verification and Tax Collected at Source (TCS) reporting under RBI rules. Automating those tax and compliance checks inside a three-second mobile checkout flow is far harder than clearing a domestic transfer between two rupee accounts. Banks must also guard against round-tripping and smurfing, where users split large capital transfers into dozens of small instant payments to evade reporting thresholds.

The second limit is the slow pace of bilateral diplomacy. Negotiating custom legal, data-privacy, and settlement treaties one country pair at a time takes years per corridor. To break out of bilateral bottlenecks, the Bank for International Settlements (BIS) Innovation Hub developed Project Nexus, a standardized multilateral hub designed to link domestic instant-payment systems across India, Malaysia, the Philippines, Singapore, and Thailand through one shared gateway.

The Reserve Bank of India joined Project Nexus in June 2024 alongside Bank Negara Malaysia, Bangko Sentral ng Pilipinas, the Monetary Authority of Singapore, and the Bank of Thailand, with Indonesia participating as a special observer. Under the Nexus model, each central bank or national switch connects once to a common technical messaging layer based on ISO 20022 standards, while commercial FX providers compete inside the hub to quote the tightest exchange rate in real time.

If Nexus moves cleanly from architectural blueprint to live commercial traffic through Nexus Global Payments, an Indian bank will integrate once with the multilateral hub and immediately reach tens of millions of accounts across Southeast Asia without signing separate bilateral agreements country by country. For migrant workers in Singapore, Malaysia, and the Gulf, lower FX spreads and instant mobile settlement could finally force legacy wire networks and high-fee remittance houses to cut prices on everyday family transfers.

NIPL's foreign expansion also changes the domestic revenue math for Indian payment firms. Payment fintechs and banks have argued for years that zero-MDR rules on local UPI squeeze their ability to fund fraud-detection infrastructure. Cross-border merchant acceptance and overseas switch licensing give NPCI and Indian banks commercial fee income built directly on top of the UPI protocol without reversing free domestic retail payments.
