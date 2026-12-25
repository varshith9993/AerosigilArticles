---
title: "Can Intel and Samsung Catch TSMC in Leading-Edge Chip Manufacturing?"
description: "Yield rates, gate-all-around transistors, and customer trust determine who wins the next generation of 2-nanometer foundry orders."
category: "business"
pubDate: "2026-11-21"
author: "Varshith"
heroImage: "/images/articles/tsmc-intel-samsung-foundry-competition.jpg"
heroAlt: "Modern semiconductor foundry campus and fabrication facility"
heroCaption: "Leading-edge foundry competition hinges on defect yields and packaging integration."
heroCredit: "Peellden / Wikimedia Commons (CC BY-SA 3.0)"
youtubeId: "2kJDTzFtUr4"
youtubeTitle: "How ASML, TSMC And Intel Dominate The Chip Market | CNBC Marathon"
readingTime: 8
featured: false
layoutStyle: "explainer"
videoPlacement: "mid"
keyPoints:
  - "TSMC manufactures roughly 90 percent of the world's most advanced processors, prompting US, European, and Japanese subsidies for alternative fabs."
  - "At the 2-nanometer node, TSMC, Intel, and Samsung are shifting to Gate-All-Around nanosheet transistors and backside power delivery."
  - "Defect yield differences between 55 percent and 80 percent on $20,000 EUV wafers determine whether a foundry earns margins or burns cash."
  - "TSMC's CoWoS advanced packaging capacity and verified third-party IP libraries lock in fabless designers beyond transistor density alone."
tags:
  - "TSMC"
  - "Intel"
  - "Samsung"
  - "Foundries"
sources:
  - label: "NIST Semiconductor & Standards Resources"
    url: "https://www.nist.gov/semiconductors"
  - label: "Bank for International Settlements (BIS)"
    url: "https://www.bis.org/"
  - label: "International Monetary Fund (IMF)"
    url: "https://www.imf.org/"
---

TSMC makes about 90 percent of the world's top logic chips, including Apple iPhone silicon, Nvidia AI chips, and AMD server CPUs. That tight stack in Hsinchu, Taichung, and Tainan makes chip buyers and defense planners nervous. It pushed the US, Europe, and Japan to pledge tens of billions in public cash to build strong rivals.

Only two firms still have the deep cash and cleanroom skill to chase TSMC past 3 nanometers: Samsung Foundry in South Korea and Intel Foundry in the US. Both spent big on ASML EUV tools and fresh chip layouts. Still, winning top deals from Apple, Qualcomm, Broadcom, or Nvidia takes more than buying the same machines. It comes down to good chip yields, solid tool kits, packing space, and whether buyers trust a rival fab not to copy their own chips.

## The transistor transition at 2 nanometers

For over ten years, top chips used FinFET gates, tiny 3D fins wrapped on three sides to switch power on and off. As parts shrank toward 3nm and 2nm, FinFET gates could not stop small leaks when switched off. That wasted battery and made excess heat.

At 3nm, TSMC kept FinFET while Samsung jumped early to Gate-All-Around (GAA) nanosheets. Those stack flat silicon bands wrapped on all four sides by the gate. Going first did not win Samsung the crowd. Supply notes showed Samsung's early 3nm GAA yields fell short. Top phone buyers like Qualcomm stayed with TSMC for flagship Snapdragon chips.

At 2nm, all three move to nanosheets and rear-side power, which moves thick copper power lines under the wafer. That drops volt loss and frees top space for clean signal wires. TSMC's N2 hit mass run in 2025 and 2026, with rear power coming on A16. Intel bet big on 18A, packing RibbonFET GAA and PowerVia rear power ahead of TSMC's pace.

| Foundry | Leading-edge node | Transistor architecture | Backside power delivery | Primary commercial hurdle |
| :--- | :--- | :--- | :--- | :--- |
| TSMC | N2 / A16 | Nanosheet GAA | On A16 (after N2) | Geographic concentration in Taiwan and overseas fab costs |
| Intel Foundry | Intel 18A / 14A | RibbonFET GAA | PowerVia on 18A | Proving third-party design ecosystem and foundry yields |
| Samsung Foundry | SF2 (2nm) | MBCFET GAA | Planned post-2nm | Raising yields to win back marquee fabless customers |

## Why yield and design tools lock customers in

In chip plants, yield means the share of good dies cut from one 300mm wafer. One top EUV wafer costs $18,000 to $20,000 to run through over a thousand steps. The gap between 55 percent yield and 80 percent yield decides who earns fat profit and who burns cash.

Buying the same ASML tool never guarantees the same yield.

TSMC's edge runs far past neat cleanrooms. For thirty years as a pure plant that designs zero chips of its own, TSMC built a huge vault of tested IP blocks, RAM tools, and design rules tuned with Synopsys, Cadence, and Siemens. When Apple or Broadcom builds a 2nm chip, their staff know how TSMC gates act at every volt and heat point. That cuts months off testing.

Intel spent decades tuning its plants strictly for its own x86 PC and server chips. Opening doors to outside firms meant splitting its plant books from its chip unit and fixing its software stack. It also had to prove to rivals like AMD or Nvidia that their secret plans stay locked tight. Heavy losses in 2024 and 2025, paused EU plant plans, and CEO shifts made cautious buyers wait until early 18A silicon proved rock solid.

Samsung hits a like trust snag. Its System LSI group makes Exynos phone chips and camera parts that fight straight against Qualcomm and Sony. When fab lines fill up or yields dip, outside buyers fear Samsung's own teams get the best engineers first.

## Packaging and the Taiwan cost premium

The chip race no longer ends at tiny gates. Modern AI cards pair 4nm or 3nm math dies with HBM memory stacks on one silicon base via TSMC's CoWoS packing. TSMC owns the largest packing share on Earth. That gives it a bundle lock: even if a rival matches gate size, buyers still need CoWoS slots to build a live AI server card.

Meanwhile, TSMC builds fabs in Phoenix, Arizona; Kumamoto, Japan; and Dresden, Germany to meet calls for spread-out supply. Sites abroad cost far more to build, staff, and permit than Taiwan, where TSMC crews hop between giant fabs in Hsinchu and Tainan inside an hour. US CHIPS grants, Japan aid, and higher Arizona wafer prices offset part of that bill. Early Arizona runs matched Taiwan yield rates, silencing doubts about whether TSMC's skill travels. Even so, TSMC keeps its newest R&D and first mass ramps home in Taiwan.

## What happens when a fab sits idle

Top chip math punishes half-full plants hard. One new 2nm fab built for 40,000 wafers a month costs $20 billion to $25 billion. Tool wear eats over half the cost of each finished wafer. Cleanrooms run 24/7, burning steady power, pure water, and rare gases even when orders slow down.

An idle cleanroom burns depreciation cash every single hour it waits.

When TSMC keeps plants 90 to 95 percent full with Apple, Nvidia, AMD, and MediaTek runs, fixed bills spread thin across millions of chips. Gross margins stay past 50 percent. When Intel or Samsung runs a new node half full because outside buyers stall, fixed bills crush profit and starve cash for the next node. That spiral tilts the whole field toward one giant leader unless buyers prepay for a backup supplier.

## The software and packaging ecosystem gap

Winning a 2nm deal also takes a small army of field techs who sit beside buyer teams 18 months before a chip hits a scanner. TSMC's Open Innovation Platform links thousands of tested IP shops, RAM teams, and pack houses so any startup can build a top chip from proven parts.

Intel spent billions building that web for outside firms, teaming with Arm, Synopsys, and Cadence to test 18A and 14A kits. Early wins from Microsoft and Amazon Web Services gave Intel a real boost. Still, wide trust takes steady launch dates with zero mid-run rule shifts. Samsung grew its SAFE forum in San Jose and Seoul too, pitching Japanese and EU car makers plus AI startups shut out of tight TSMC slots.

For chip buyers, the dream result over the next three years is a healthy three-way race. TSMC keeps pushing new nodes while Intel and Samsung prove steady enough to hold backup volume. Whether rivals hit that bar comes down to cleanroom grind in Chandler, Oregon, and Pyeongtaek. Press talks in Washington or Seoul cannot fix a weak wafer yield.

## The capital expenditure race and high-NA EUV

Staying near 2nm takes jaw-dropping yearly cash. TSMC budgets $30 billion to $40 billion a year on halls, scanners, and pack lines. ASML's new High-NA EUV units cost about $380 million each and need tall cleanroom bays. That stretches even the richest balance sheets on Earth.

Intel took the first High-NA EUV tools in Oregon for its 14A plan. It hopes sharper light cuts complex mask steps later on. TSMC stayed cautious, squeezing more life out of standard 0.33-NA EUV tools on N2 and A16 before taking on High-NA cost and risk. The leader guards fat margins by dodging early tool leaps. The challenger bets on new gear to jump ahead.

## Common questions about the foundry race

**Why can't US or European subsidies quickly break TSMC's lead?**
CHIPS Act grants in the US and Europe pay part of the concrete and tool bills. Still, a new top fab takes three to five years and thousands of veteran engineers. Reaching high yield on outside designs takes years of trial fixes that public checks cannot buy overnight.

**What does second-sourcing mean for Intel and Samsung?**
Cloud giants and buyers like Microsoft, Amazon, and Qualcomm rarely expect rivals to replace TSMC fully. They want a solid backup making 15 to 25 percent of their chips. That gives them real bargaining power on annual TSMC price talks and a shield if tensions ever hit Taiwan.

**How does memory tie into Samsung's foundry pitch?**
Unlike TSMC and Intel, Samsung builds both DRAM/HBM memory and logic under one roof. It pitches AI buyers a single bundle mixing SF2 logic wafers, HBM4 stacks, and packing in South Korea. Winning those deals still hinges on proving steady 2nm logic yields.

Through 2027, Intel and Samsung chase steady yields past 70 percent on 18A and 2nm lines. Winning even 15 to 20 percent of top foundry sales means tens of billions in yearly wafer orders and less risk tied to one island.

Until a rival holds high yields across many real chips, TSMC keeps its pricing power.

Buyers watch defect maps far more closely than keynote slides. One clean ramp on a flagship phone or server chip does more to win trust than ten billion-dollar grant photos. The next two years of real wafer shipments will settle whether this stays a one-horse race or finally opens into a real three-way market.

Behind the cleanroom walls, talent may prove the hardest gap to close of all. Taiwan spent four decades training teams of tool engineers, shift leads, and chemical pros who live within an hour of three giant fab parks. Pulling that same deep bench together in Arizona, Oregon, or Dresden takes far more than a signing bonus. New hires spend years learning how tiny dust specks, heat drifts, and worn lens parts bend chip yields on a real 24/7 line.

Public grants helped pour the concrete and buy the scanners. They cannot rush the steady daily grind of fixing one defect class at a time until a wafer line ships near-perfect chips month after month. That slow climb is why TSMC still sleeps soundly at night even as two rich rivals throw everything they have at 2nm and beyond.

Big chip buyers know the score too. They sign small test lots with Intel and Samsung to keep TSMC honest on price. Yet they keep their flagship phones and top AI cards locked onto TSMC lines until a challenger proves it can hit yield targets twice in a row with no slipped launch dates. Trust in chip making is earned slowly, one clean wafer lot at a time, and lost in a single bad quarter.
