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
---

Taiwan Semiconductor Manufacturing Company builds roughly 90 percent of the world's most advanced logic processors, including Apple's iPhone silicon, Nvidia's AI accelerators, and AMD's server CPUs. That geographic concentration in Hsinchu, Taichung, and Tainan makes chip designers and defense planners nervous, and it has prompted Washington, Brussels, and Tokyo to commit tens of billions of dollars in public subsidies trying to build credible manufacturing alternatives.

Only two rivals still have the balance sheets and cleanroom pedigree to compete with TSMC below 3 nanometers: Samsung Foundry in South Korea and Intel Foundry in the United States. Both have spent heavily on extreme ultraviolet (EUV) lithography scanners from ASML and new transistor architectures. Yet winning flagship orders from Apple, Qualcomm, Broadcom, or Nvidia requires more than buying the same lithography machines. It comes down to defect yields, process design kits, advanced packaging capacity, and whether customers trust a rival manufacturer not to compete with their own chip designs.

## The transistor transition at 2 nanometers

For more than a decade, leading-edge chips relied on FinFET transistors, three-dimensional silicon fins wrapped on three sides by a gate that switches current on and off. As feature sizes shrank toward 3 nanometers and 2 nanometers, FinFET gates struggled to stop tiny electrical currents from leaking when switched off, wasting battery life and generating excess heat.

At the 3-nanometer node, TSMC stuck with FinFET transistors while Samsung moved early to Gate-All-Around (GAA) nanosheet transistors, which stack horizontal ribbons of silicon completely surrounded by the gate material. Moving first did not hand Samsung the market. Analysts and supply-chain reports indicated Samsung's early 3nm GAA yields lagged expectations, pushing major mobile chip customers like Qualcomm to stick with TSMC for flagship Snapdragon silicon.

At the 2-nanometer generation, everyone is converging on nanosheets and backside power delivery, a structural overhaul where thick copper power lines move underneath the silicon wafer to reduce voltage drop and free up space for delicate signal wiring on top. TSMC's N2 process entered high-volume production in 2025 and 2026 using nanosheets, with backside power arriving in its follow-on A16 node. Intel bet aggressively on its 18A node, combining its RibbonFET gate-all-around design with PowerVia backside power delivery ahead of TSMC's schedule.

| Foundry | Leading-edge node | Transistor architecture | Backside power delivery | Primary commercial hurdle |
| :--- | :--- | :--- | :--- | :--- |
| TSMC | N2 / A16 | Nanosheet GAA | On A16 (after N2) | Geographic concentration in Taiwan and overseas fab costs |
| Intel Foundry | Intel 18A / 14A | RibbonFET GAA | PowerVia on 18A | Proving third-party design ecosystem and foundry yields |
| Samsung Foundry | SF2 (2nm) | MBCFET GAA | Planned post-2nm | Raising yields to win back marquee fabless customers |

## Why yield and design tools lock customers in

In semiconductor manufacturing, yield is the percentage of working dies harvested from a 300-millimeter silicon wafer. Because a leading-edge EUV wafer can cost $18,000 to $20,000 to process through more than a thousand lithography, etching, and deposition steps, the difference between 55 percent yield and 80 percent yield decides whether a chipmaker turns a profit or burns cash.

Buying the same ASML scanner never guarantees matching fab economics.

TSMC's advantage goes beyond cleanroom discipline. Over three decades as a pure-play foundry that designs zero chips of its own, TSMC built an enormous library of verified intellectual property blocks, memory compilers, and electronic design automation (EDA) recipes tuned with Synopsys, Cadence, and Siemens. When Apple or Broadcom tapes out a 2nm chip, their engineers already know how TSMC's transistors behave across voltage and temperature corners, cutting months off silicon verification.

Intel spent decades optimizing its factories solely for x86 PC and server processors designed in-house. Opening those fabs to external customers forced Intel to overhaul its software tooling, separate its manufacturing books from its product division, and convince rivals like AMD or Nvidia that their proprietary blueprints would remain strictly ring-fenced. Intel's financial strain in 2024 and 2025, which led to billions in foundry operating losses, canceled European fab timelines, and leadership changes, made risk-averse fabless CEOs even more cautious about committing flagship volume to 18A until early production silicon proved reliable.

Samsung faces a similar trust hurdle because its System LSI division designs Exynos mobile processors and image sensors that compete directly with Qualcomm and Sony. Whenever Samsung's foundry capacity gets tight or yields dip, external customers worry that internal Samsung divisions receive priority engineering support.

## Packaging and the Taiwan cost premium

Leading-edge competition no longer stops at transistor lithography. Modern AI accelerators combine logic dies made on 4nm or 3nm wafers with stacks of high-bandwidth memory (HBM) on a silicon interposer using advanced packaging such as TSMC's Chip-on-Wafer-on-Substrate (CoWoS). TSMC controls the largest advanced packaging capacity in the world, giving it a bundled advantage: even if a rival matches transistor density, customers still need CoWoS slots to assemble a working AI server card.

Meanwhile, TSMC is building fabs in Phoenix, Arizona; Kumamoto, Japan; and Dresden, Germany to satisfy political pressure for supply-chain diversification. Overseas fabs carry higher construction, labor, and permitting costs than Taiwan, where TSMC's engineers can move between neighboring mega-fabs in Hsinchu and Tainan within an hour. TSMC has partially offset those overseas costs through CHIPS Act grants in the US, Japanese government subsidies, and higher wafer pricing for Arizona-made chips. Early production runs at TSMC's first Arizona fab achieved yields comparable to its Taiwanese plants, easing doubts about whether its manufacturing discipline could travel abroad. Even so, TSMC continues to reserve its newest research and initial high-volume ramps for Taiwan.

## What happens when a fab sits idle

The economics of leading-edge chipmaking punish underutilization ruthlessly. A modern 2-nanometer fabrication plant capable of processing 40,000 wafers per month costs roughly $20 billion to $25 billion to build and equip, with depreciation accounting for more than half the cost of every finished wafer. Cleanrooms must run 24 hours a day, seven days a week, consuming continuous megawatts of electricity, ultra-pure water, and specialty gases even if customer orders dip.

An idle cleanroom burns depreciation every single hour it waits for wafer orders.

When TSMC runs its fabs at 90 percent to 95 percent utilization across Apple iPhones, Nvidia GPUs, AMD server chips, and MediaTek mobile processors, fixed depreciation spreads thinly across millions of dies, lifting gross margins above 50 percent. When a challenger like Intel Foundry or Samsung Foundry runs a new node at 50 percent utilization because external fabless customers hold back orders, depreciation crushes operating margins and starves the company of cash needed for the next process generation. That compounding flywheel explains why foundry competition tends to tip toward a single dominant leader unless customers actively subsidize a second supplier with multi-year prepayments.

## The software and packaging ecosystem gap

Winning a 2-nanometer contract also requires an army of field application engineers who sit alongside customer design teams for 18 months before a chip ever reaches a lithography scanner. TSMC's Open Innovation Platform coordinates thousands of validated IP vendors, memory designers, and outsourced assembly partners so a startup or cloud giant can assemble a complex system-on-chip from tested building blocks.

Intel has spent billions rebuilding that ecosystem for external buyers, partnering with Arm, Synopsys, and Cadence to certify standard cell libraries for 18A and 14A. Early wins from Microsoft and Amazon Web Services gave Intel credibility, yet broad commercial adoption depends on delivering predictable tape-out schedules without mid-stream rule changes. Samsung has similarly expanded its SAFE ecosystem forum in San Jose and Seoul, courting Japanese and European automotive chipmakers alongside AI startups that struggle to secure scarce wafer and CoWoS packaging allocations at TSMC.

For chip buyers, the ideal outcome over the next three years is a competitive three-way market where TSMC keeps pushing process boundaries while Intel and Samsung prove reliable enough to absorb meaningful overflow and second-source volume. Whether challengers reach that threshold depends on cleanroom execution in Chandler, Oregon, and Pyeongtaek, where subsidy announcements in Washington or Seoul cannot fix a broken wafer yield.

## The capital expenditure race and high-NA EUV

Keeping pace at 2 nanometers and beyond also demands extraordinary annual capital spending. TSMC routinely budgets $30 billion to $40 billion a year on cleanrooms, lithography tools, and packaging lines. Buying ASML's newest High-NA EUV machines, which cost roughly $380 million apiece and require multi-story cleanroom bays, stretches balance sheets even for the world's largest electronics conglomerates.

Intel took early delivery of ASML's first High-NA EUV systems in Oregon for its 14A development roadmap, hoping a leap in optical resolution will reduce the number of complex multi-patterning steps needed in later generations. TSMC has been more conservative, preferring to squeeze extra mileage out of standard 0.33-NA EUV tools on N2 and A16 before absorbing the cost and integration risk of High-NA machines. That split reflects their different positions: the market leader protects high gross margins by avoiding premature tool transitions, while the challenger bets on newer hardware to leapfrog a generation.

## Common questions about the foundry race

**Why can't US or European subsidies quickly break TSMC's lead?**
Government grants under the US CHIPS Act and the European Chips Act cover part of the upfront concrete and tool bills, yet building a leading-edge fab takes three to five years and requires thousands of experienced process engineers. Even after a fab opens, reaching high yields on external customer designs depends on years of iterative defect learning that subsidies cannot buy overnight.

**What does second-sourcing mean for Intel and Samsung?**
Large cloud providers and fabless chipmakers like Microsoft, Amazon, and Qualcomm rarely expect Intel or Samsung to replace TSMC completely. Instead, they want a qualified second source capable of producing 15 percent to 25 percent of their wafer volume, giving them bargaining power during annual contract negotiations with TSMC and a backup plan if geopolitical tensions disrupt Taiwan.

**How does memory tie into Samsung's foundry pitch?**
Unlike TSMC and Intel, Samsung manufactures both DRAM/HBM memory and logic chips under one corporate roof. Samsung has pitched AI chipmakers on a turnkey package combining SF2 logic wafers, HBM4 memory stacks, and advanced packaging in South Korea, though winning those contracts still depends on proving stable 2nm logic yields.

Through 2027, Intel and Samsung are aiming to hit stable yields above 70 percent on 18A and 2nm lines and secure meaningful second-source contracts for custom AI and mobile chips. Winning even a 15 percent to 20 percent share of leading-edge foundry revenue would generate tens of billions in annual wafer sales and ease geographic concentration risk for US and European chip buyers.

Until a challenger holds high yields across multiple tape-outs, TSMC keeps its pricing power.
