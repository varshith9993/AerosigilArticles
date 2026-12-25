---
title: "How UPI Circle Lets Families Share One Bank Account Without Sharing PINs"
description: "NPCI built UPI Circle so primary account holders can set monthly spend caps or approve individual payments for relatives using separate phones safely."
category: "india"
pubDate: "2026-12-14"
author: "Aerosigil Editorial Desk"
heroImage: "/images/articles/in-upi-circle-delegated-payments-adoption.jpg"
heroAlt: "Official launch event showcasing India digital payment platforms RuPay, BHIM, and UPI in Singapore"
heroCaption: "India continues expanding its real-time payment rails with delegated spending controls that keep bank credentials under the primary account holder."
heroCredit: "Wikimedia Commons"
youtubeId: "HzqW5v8q-y0"
youtubeTitle: "UPI Circle Partial Delegation - BHIM x Fintech Yatra"
readingTime: 9
featured: false
layoutStyle: "explainer"
videoPlacement: "mid"
keyPoints:
  - "UPI Circle links up to five secondary users to one primary bank account through their own smartphones and apps."
  - "Full delegation allows trusted relatives to spend up to Rs. 15,000 per month and Rs. 5,000 per payment without asking every time."
  - "Partial delegation sends every payment request to the primary holder's phone for manual UPI PIN approval."
tags:
  - "UPI Circle"
  - "NPCI"
  - "Digital Payments"
  - "India Fintech"
  - "Banking"
sources:
  - label: "NPCI UPI Product Overview"
    url: "https://www.npci.org.in/what-we-do/upi/product-overview"
  - label: "Reserve Bank of India Payment Systems"
    url: "https://www.rbi.org.in/Scripts/PaymentSystems_UM.aspx"
  - label: "World Bank Digital Financial Services"
    url: "https://www.worldbank.org/en/topic/financialinclusion"
---

Across millions of Indian households, one bank account still covers daily bills for several family members. A college student buys groceries and bus passes while living in a hostel. An elderly parent pays a pharmacy clerk down the street. A spouse manages household vegetables, milk, and electricity top-ups. Until recently, anyone without an active, funded bank account of their own had two awkward choices: carry cash everywhere, or hand over a shared debit card and ask the main earner for a four-digit or six-digit PIN over a phone call.

Sharing a Unified Payments Interface (UPI) PIN breaks every basic banking rule. It removes transaction visibility, invites accidental overspending, and creates legal disputes if fraud happens. To close that gap without forcing every dependent to open and fund a separate savings account, the National Payments Corporation of India (NPCI) built UPI Circle.

UPI Circle lets a primary bank account holder delegate payment rights to trusted secondary users on their own phones. The primary owner keeps full control over who joins, how much money they can spend, and whether every bill needs live approval before funds move.

## Two delegation modes built for different levels of trust

NPCI designed UPI Circle around a simple split between full delegation and partial delegation. Both modes connect a secondary user's UPI ID to the primary owner's bank account, yet they work very differently at the checkout counter.

Full delegation gives a trusted person a fixed spending allowance inside strict national limits set by NPCI and the Reserve Bank of India (RBI). The primary account holder links a secondary user, such as a spouse or college-going child, and sets a monthly cap up to Rs. 15,000. Each individual payment cannot exceed Rs. 5,000. Once set up, the secondary user scans any merchant QR code and pays right away using their own phone lock or biometric check. They never see the primary holder's UPI PIN, and they never receive bank login details.

Partial delegation removes autonomous spending completely. Under this mode, a secondary user starts the payment at a shop or online checkout. Instead of debiting the account immediately, the app sends a live approval request straight to the primary account holder's smartphone. The primary owner sees the exact merchant name and rupee amount, enters their own UPI PIN, and authorizes the transfer in seconds. Partial delegation works well for teenage children, domestic staff running errands, or elderly parents who want to tap a shop QR code while keeping a second pair of eyes against phone scams.

| Feature | Full delegation | Partial delegation | Shared debit card or PIN |
| --- | --- | --- | --- |
| Monthly spending limit | Up to Rs. 15,000 per user | Subject to primary bank UPI limits | Full account balance exposed |
| Per-transaction cap | Rs. 5,000 maximum | Standard UPI cap per payment | Card or account limit |
| Who enters the UPI PIN | Secondary uses own device auth | Primary approves every payment | Anyone holding the PIN |
| Instant revoke option | Yes, from primary app anytime | Yes, from primary app anytime | Requires PIN reset or card block |
| Fraud visibility | Real-time alerts to primary phone | Live screen check before debit | Delayed SMS alert after loss |

Under current NPCI rules, one primary user can link up to five secondary users in total. On the other side, any single secondary user can accept a delegated link from only one primary user. That rule keeps routing clean and reduces confusion over which account pays at a busy kirana counter.

## What happens under the hood during a delegated payment

Behind the app screen, UPI Circle runs over the same real-time interbank rail that clears billions of standard Indian payments each month. Readers curious about the core message switch and settlement steps can read our explainer on [how UPI settles payments in seconds](/articles/how-upi-settles-payments-in-seconds/).

Setting up a circle begins with device and identity checks. First, the secondary user must have an active UPI ID registered on a participating app such as BHIM, Google Pay, or PhonePe, tied to their own verified mobile number. The primary account holder scans the secondary user's QR code or types their UPI ID, picks the relationship category, selects either full or partial delegation, and sets the spending ceiling.

For security, NPCI enforces a cooling period before full delegation goes live. After linking a secondary user, the primary holder can approve the link with their bank PIN, and the app activates a daily spend cap of Rs. 5,000 only after the verification step completes. In some bank implementations, full delegation payments start with a short cooling window during the first 24 hours to block rushed social engineering attacks.

When the secondary user taps pay at a grocery store, the UPI switch reads a special delegation flag inside the payment packet. In full delegation mode, the switch verifies three checks in milliseconds: the link is still active, the bill stays under Rs. 5,000, and the running monthly total stays under the Rs. 15,000 ceiling (or a lower limit chosen by the primary holder). If all checks pass, the issuing bank debits the primary account and sends confirmation alerts to both phones simultaneously.

In partial delegation mode, the switch pauses debiting and pushes a notification to the primary phone. The request expires if the primary user does not approve it within the allowed window, preventing stale payment prompts from hanging open.

## Why households and small teams use it

Cash leakage and micro-transfers make monthly household budgeting messy. Before UPI Circle, parents commonly transferred Rs. 2,000 or Rs. 3,000 every few days to a student's bank account, losing track of small daily purchases across multiple passbooks. With full delegation, every rupee flows out of one central account. The primary holder can open one app screen and see every coffee, auto ride, and pharmacy bill grouped under the secondary user's label.

That clear trail helps families manage allowances and spot recurring cost creep faster. If a household sets aside monthly savings alongside daily delegated expenses, checking how inflation eats into fixed budgets over five or ten years becomes easier too. Readers planning long-term family goals alongside monthly budgets can run the numbers with our [India SIP inflation calculator](/tools/india-sip-inflation-calculator/).

Elder care is another major driver. Older citizens often avoid digital payments because they fear pressing the wrong button or falling for a fake customer-care call. Partial delegation gives them independence at local markets while letting an adult child inspect the recipient name before any money leaves the bank. If a suspicious caller asks an elderly parent to pay a fake utility fee, the live request hits the child's phone first and can be rejected with one tap.

Small shop owners and family-run workshops also eye partial delegation cautiously. A shop owner sending a delivery helper to buy spare parts or fuel can avoid handing over bundles of cash or personal bank cards. The helper scans the supplier QR code on site, and the owner verifies the invoice photo over chat before entering the PIN remotely.

## Security guardrails, bank rollout gaps, and open limits

No payment feature removes risk completely, especially when scammers target human trust inside families. Banks and NPCI still enforce several guardrails to shrink the fallout if a phone goes missing or gets compromised.

First, every secondary user must lock their UPI app with a screen passcode or biometric check. Even under full delegation, a thief grabbing an unlocked phone still faces app-level locks and a hard Rs. 5,000 per-payment cap. Second, primary users can view active limits, drop a cap to Rs. 500 immediately, or revoke a secondary user altogether in seconds without calling a bank branch or blocking a physical debit card.

Rollout speed across Indian banks and third-party apps has been uneven. Because issuer banks must upgrade their core UPI switches to recognize delegated authorization flags and maintain separate per-delegate monthly counters, some public-sector and smaller cooperative banks added support later than large private lenders. Users on BHIM saw early access first, while major third-party apps rolled out full and partial delegation gradually in phases.

Dispute resolution also demands clear rules. Legally, the primary account holder remains financially responsible for every debit authorized under a link they created. If a teenage user sends Rs. 1,200 to a wrong phone number under full delegation, the primary owner has to raise the standard UPI dispute ticket with their bank, just like an ordinary transfer. Banks therefore tell customers to restrict full delegation strictly to immediate family members and default to partial delegation for everyone else.

Another practical limit sits inside the Rs. 15,000 monthly ceiling. For a college student living in a smaller town, Rs. 15,000 covers canteen food, books, and transit easily. For a spouse managing rent, school fees, or large supermarket runs in Mumbai or Bengaluru, the cap runs dry mid-month. Families handling higher monthly bills still combine UPI Circle for everyday errands with joint bank accounts or add-on credit cards for bigger ticket expenses.

Even with those caps, UPI Circle removes one of the oldest weak spots in India's digital payment habits: writing down a secret bank PIN on a scrap of paper or reading it aloud over a phone line so a relative can buy milk.

## How banks handle alerts, disputes, and everyday limits

When money moves from a bank account, clear paper trails prevent arguments inside a family. UPI Circle tags every delegated transfer inside the primary user's bank statement with the secondary user's name or label. Both phones receive instant alerts showing the shop name, rupee amount, date, and remaining monthly balance.

That shared visibility stops accidental double payments too. Suppose a father asks two children to buy vegetables on the way home. A quick glance at the transaction feed shows whether the first order already cleared before anyone taps pay again.

Limit edits work in real time from the primary phone. A parent can start a student on a Rs. 5,000 monthly allowance during the first semester. If books or exam fees pop up, raising the cap to Rs. 10,000 takes ten seconds inside the app settings. Dropping it back down takes the same tap once the fee clears.

If a secondary phone is lost or stolen, the primary holder does not need to freeze their own bank account or cancel their own UPI ID. They open UPI Circle settings, select the missing phone's link, and press revoke. From that second on, every payment request from the lost device fails at the switch while the main account stays completely open for the primary user's own bills.

Most apps also separate delegated limits by category over time, letting banks monitor odd late-night spikes automatically. If a cardless student account that usually buys Rs. 80 snacks suddenly attempts three back-to-back Rs. 4,500 transfers to an unknown handle at 2 a.m., bank fraud engines can pause the charge and ping the primary holder immediately.

Small policy tweaks may push adoption higher over the next two years. Consumer groups have asked NPCI to test higher monthly ceilings for verified spouses managing full household groceries and utility bills. Until regulators adjust those caps, UPI Circle handles everyday cashless errands cleanly while keeping final account control on one main device.
