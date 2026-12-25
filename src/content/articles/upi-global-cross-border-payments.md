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
sources:
  - label: "National Payments Corporation of India (NPCI)"
    url: "https://www.npci.org.in/"
  - label: "Press Information Bureau, Government of India"
    url: "https://pib.gov.in/"
  - label: "Reserve Bank of India (RBI)"
    url: "https://www.rbi.org.in/"
---

An Indian worker in Singapore opens her DBS app and sends S$400 to her mom's SBI account back home. She types just a phone number or a UPI ID ending in `@oksbi`. In five seconds, the app shows the exact rupee payout, locks the FX rate, and clears the send. She skips 11-digit SWIFT codes, drops a $15 wire fee, and avoids waiting two days over a weekend.

Inside India, UPI clears 15 billion payments each month. It handles Rs 20 tea bills and Rs 100,000 rent sends in under three seconds. Outside India, sending cash home still leaned on slow 1970s bank chains. Wire fees and fuzzy FX spreads often eat 3 to 6 percent of a worker's hard-earned pay.

In 2020, India built NPCI International (NIPL) to carry that local speed abroad. NIPL does not try to build a new Visa or Mastercard from zero. Instead, it runs two clear tracks: linking Indian UPI apps to foreign shop QR codes for tourists, and tying UPI straight into foreign fast-pay hubs for sending cash home.

## How UPI PayNow and bilateral links work

The model for direct hub links is UPI-PayNow between India and Singapore. RBI and Singapore's MAS launched it in February 2023.

Old bank wires hop from one bank to middle banks holding cash in each currency before landing at home. On UPI-PayNow, the two national hubs talk straight through clean APIs. Singapore apps like DBS and Liquid Group send encrypted data through PayNow to NPCI. NPCI checks the Indian UPI ID and pays participating banks like SBI, ICICI, Axis, Indian Bank, and Indian Overseas Bank.

Both hubs run 24 hours a day. So cash lands in seconds, and the sender sees the exact rate and fee before tapping send. Sends going out of India stay under RBI's LRS caps and strict purpose checks.

Past Singapore, NIPL signed deals in the Gulf, South Asia, and Europe. Roughly 3.5 million Indians live in the UAE, India's top source of inward remittances. NIPL teamed with Network International and Al Etihad Payments to turn on UPI QR pays across Dubai and Abu Dhabi shops. It also builds bank links with the UAE's Aani hub. Similar shop QR links went live in France via Lyra (starting at the Eiffel Tower and Galeries Lafayette), Sri Lanka via LankaPay, Mauritius via MauCAS, and Nepal via Fonepay.

| Corridor / Country | Partner Network | Primary Use Case | Operational Scope |
| --- | --- | --- | --- |
| Singapore | PayNow (MAS) | Person-to-person remittances | Live since Feb 2023 (capped daily limits) |
| UAE | Network International / Aani | Merchant QR and remittances | Merchant QR live; P2P rails expanding |
| France | Lyra | Merchant QR acceptance (tourism) | Live at Eiffel Tower and major retail sites |
| Sri Lanka & Mauritius | LankaPay / MauCAS | Merchant QR acceptance | Live since Feb 2024 |
| Nepal | Fonepay | Cross-border merchant QR | Live since 2024 |

## Merchant QR acceptance vs. full remittance rails

To grasp how UPI runs abroad, split shop QR pays from person-to-person sends. Both use very different pipes behind the screen.

Say an Indian tourist scans a QR code at a Paris museum or a Dubai duty-free desk via Lyra or Network International. That acts like tapping a Visa debit card. The tourist's UPI app (PhonePe, Google Pay, BHIM, or Paytm) asks to turn on UPI International. It shows the rupee bill plus the bank's FX spread. The Indian bank pulls rupees. A clearing bank swaps cash and pays euros or dirhams to the local shop firm.

Full cash-home links are far harder to wire and grow. Joining two national hubs means matching money-laundering checks, sanction screens, and live cash pools across two central bank zones. Messages fly in milliseconds, yet real money still has to clear between real banks.

In early links, clearing banks hold pre-funded cash pools in both currencies to cover time zones and weekend spikes. That ties up bank cash and limits how many banks join at launch. So regulators keep daily caps low, like S$1,000 a day on the early Singapore-India link. Domestic UPI clears hundreds of millions of pays a day. Linked foreign rails still carry a tiny slice of India's $125 billion-plus yearly inward cash flow. Most diaspora senders still use Wise, Remitly, or bank wires for big family sends since those allow higher limits and more banks.

## Questions on settlement, FX spreads, and fees

How does a foreign merchant get paid if the Indian user pays in rupees?
The shop never sees rupees. A local licensed acquirer like Lyra in France or Network International in the UAE pays the shop in euros or dirhams on its normal schedule. NIPL's clearing bank handles the rupee swap behind the scenes.

Is international UPI free like domestic UPI?
No. Inside India, Delhi set zero shop fees (MDR) on local UPI buys to drive mass use. Foreign UPI buys carry FX spreads set by your Indian bank, often 1.5 to 3 percent, plus small shop fees abroad. Even with that spread, users still often beat standard credit-card markups of 3.5 percent plus GST.

Can non-resident Indians use UPI without an Indian SIM card?
Yes, for eligible accounts. NPCI let NRE and NRO accounts link straight to foreign phone numbers across over a dozen lands, including the US, UK, UAE, Singapore, Australia, and Canada. That fixed a big pain for visiting families who used to keep an old Indian SIM alive just to pay cabs or corner shops. You still need an active Indian bank account that meets NRI KYC checks. Device setup clears via global SMS.

What happens if a cross-border UPI payment fails or gets debited twice?
Foreign pays follow NPCI dispute rules plus partner deals. If a shop box times out after taking rupees, auto-checks between your bank, NIPL's partner, and the foreign acquirer usually refund the hold in one to five work days. Any FX rate gap on refunds follows your bank's card-like rules.

## Exporting the UPI architecture itself

NIPL's biggest swing is licensing the core code, not just joining existing pipes. In June 2024, NIPL signed a pact with Peru's central bank to help build a UPI-style live pay hub in South America. A similar pact with the Bank of Namibia aims to roll out an open domestic instant-pay switch modeled on India's protocol. Talks also run across parts of Africa and the Caribbean.

For partner central banks, India's open stack beats pricey Western card rails. They keep local retail pay data inside their own borders. For India, matching code standards makes future hookups far smoother. Indian fintech firms also win chances to sell fraud scoring, QR tools, and switch software abroad.

## Compliance hurdles and Project Nexus

Growing global fast pays hits two hard walls. First sit India's own FX controls. The rupee is not freely traded on capital accounts. So cash leaving India must pass strict purpose checks and TCS tax rules under RBI guides. Running tax checks inside a three-second phone tap is far tougher than clearing two local rupee accounts. Banks must also block tricks like breaking big sums into dozens of tiny instant sends to dodge flags.

The second wall is slow one-on-one talks. Writing legal, data, and clearing pacts one pair of nations at a time takes years per link. To break that logjam, the Bank for International Settlements (BIS) built Project Nexus. It is one shared hub linking fast-pay nets across India, Malaysia, the Philippines, Singapore, and Thailand.

RBI joined Project Nexus in June 2024 with Bank Negara Malaysia, Bangko Sentral ng Pilipinas, MAS, and the Bank of Thailand. Indonesia joined as a special observer. Each central bank plugs into one shared ISO 20022 layer. FX firms then bid live inside the hub to offer the tightest rates.

If Nexus turns into live traffic via Nexus Global Payments, an Indian bank plugs in once and reaches tens of millions of accounts across Southeast Asia. No more slow country-by-country pacts. For workers in Singapore, Malaysia, and the Gulf, cheaper rates and fast sends could finally push old wire firms to cut fees on family cash.

Going global also shifts pay math back home. Banks and apps long argued zero-MDR rules leave thin cash for fraud checks. Foreign shop QR pays and switch deals bring fresh fee income built right on top of UPI, with zero need to charge Indian shoppers at local stalls.

Small wins add up fast. Every new country added to the network lowers friction for tourists, students, and workers alike. In time, sending cash across borders may feel just as easy as paying for morning tea down the street.

Real-world habits take time to shift though. Most travelers still carry a backup card on long trips abroad in case a shop reader fails or a phone loses signal. Small street cafes in Europe or the Gulf may take years to display foreign QR stickers beside card pads. Even when the software link goes live in a press release, steady daily use grows one trained cashier and one working checkout at a time.

Clear fee screens build trust faster than slogans. When a sender sees both the exact exchange rate and the exact rupees hitting home before tapping confirm, guesswork vanishes. Old wire firms thrived for decades because hidden rate markups were hard for busy families to check. Open instant rails shine a bright light on every single rupee shaved along the way.

Banks still carry heavy work behind each tap. Teams monitor fraud rings around the clock, update sanction lists, and balance cash pools across global time zones. Those quiet checks cost real money even when a phone transfer looks effortless to the user.

Over the next five years, Project Nexus and new bilateral links will test whether fast domestic switches can truly stitch together across borders. Success does not mean wiping out cards or wire firms overnight. It simply means giving millions of families a faster, fairer, and clearer way to move their own money home.

Cheap, instant wires help regular workers most. When a nurse in Singapore or a builder in Dubai keeps even two percent more of every paycheck sent home, that spare cash pays for school books, clinic visits, and groceries back in India. Scale that across millions of transfers every month, and small software bridges start making a real dent in household budgets.

The pipes are finally catching up with the people who use them.
