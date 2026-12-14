---
title: "How US-China Semiconductor Export Controls Reshaped Global Supply Chains"
description: "Tighter restrictions on advanced lithography and memory tools accelerated parallel supply chains across Asia, Europe, and North America."
category: "world"
pubDate: "2026-12-11"
author: "Varshith"
heroImage: "/images/articles/us-china-chip-export-controls-2026.jpg"
heroAlt: "Cargo cranes loading containers at a major Pacific shipping terminal"
heroCaption: "Export licensing rules have redrawn where advanced chips are designed, fabricated, and packaged."
heroCredit: "Bertrand SOUBEYRAND / Wikimedia Commons (CC BY-SA 4.0)"
youtubeId: "b88mOUwxyJk"
youtubeTitle: "SMIC: China’s Main Bet Against TSMC and Samsung | WSJ"
layoutStyle: "analysis"
videoPlacement: "mid"
readingTime: 9
featured: true
tags:
  - "Geopolitics"
  - "US-China"
  - "Semiconductors"
  - "Trade"
---

When the US Bureau of Industry and Security (BIS) published its first sweeping semiconductor export rules on October 7, 2022, White House officials described the policy as a "small yard, high fence" aimed narrowly at blocking Chinese military AI and supercomputing. Four years later, the yard has grown to cover high-bandwidth memory (HBM), deep ultraviolet lithography scanners, electronic design automation software, and advanced chip packaging, while the fence runs directly through engineering teams, server factories, and raw-mineral shipping lanes across three continents.

Each round of Washington's licensing updates forced chipmakers, tool vendors, and server assemblers to redraw their supplier maps. The October 2022 package targeted logic chips below 16 or 14 nanometers, DRAM under 18 nanometers, and NAND flash with 128 layers or more. In October 2023, BIS closed performance-density loopholes that Nvidia had used to sell downgraded A800 and H800 accelerators into China. In December 2024, Washington expanded the net again, adding 140 firms to the Entity List, restricting 24 categories of wafer-fabrication equipment and three software tools, and cutting off HBM2 and higher memory stacks used inside AI accelerators.

Those controls split global electronics manufacturing into parallel supply tracks that cost tens of billions of dollars more to duplicate and maintain.

## How allied toolmakers absorbed the licensing shock

Equipment suppliers in California, the Netherlands, and Japan felt the commercial impact before consumer electronics brands did. Under Dutch export policy, ASML in Veldhoven had already been barred from shipping extreme ultraviolet (EUV) lithography machines to China since 2019. In September 2023, the Dutch government added advanced immersion deep ultraviolet (DUV) systems, including the Twinscan NXT:2000i and later models, to its national licensing list, and tightened rules in 2024 so ASML required Dutch government approval even to service and supply spare parts for certain installed immersion scanners in China.

Japan followed a parallel track. In July 2023, Tokyo's trade ministry, METI, enacted export controls across 23 categories of semiconductor manufacturing equipment, covering wafer-cleaning baths, atomic layer deposition chambers, and lithography coaters built by Tokyo Electron, Screen Holdings, and Nikon.

Allied export rules turned passport citizenship inside East Asian cleanrooms into a compliance boundary.

Chinese foundries responded by buying aggressively in every equipment tier that remained outside licensing bans. Throughout 2023 and the first three quarters of 2024, Chinese chipmakers ordered record quantities of older KrF and ArF dry lithography scanners, etching tools, and metrology systems to build out 28-nanometer and 45-nanometer production lines. China's share of ASML's total system sales surged to nearly 47 percent in the third quarter of 2024 before normalization and tighter maintenance rules pulled shipments lower.

For US toolmakers Applied Materials, Lam Research, and KLA, compliance reached deep into human resources. Under BIS "US person" restrictions, American citizens, green-card holders, and US-incorporated entities cannot support, service, or ship items to advanced-node fabs in China without a specific license. Multinational chipmakers operating across East Asia had to segregate engineering rosters by passport and firewall internal CAD and yield-analytics servers so US staff could not inadvertently assist restricted Chinese lines.

Beyond physical hardware, Washington extended its reach through two legal mechanisms: electronic design automation (EDA) software controls and the Foreign Direct Product Rule (FDPR). US and German-owned EDA leaders Synopsys, Cadence Design Systems, and Siemens EDA dominate the software tools needed to lay out and verify billions of transistors on a modern chip. BIS barred exports of EDA software tailored for Gate-All-Around (GAA) nanosheet transistors below 3 nanometers, cutting off Chinese startups trying to design next-generation AI accelerators. Under the FDPR, BIS asserted jurisdiction over any foreign-made chip or tool produced anywhere in the world if US-origin software or equipment played a role in its manufacture, forcing Taiwanese, Korean, and European foundries to screen Chinese fabless design customers against Entity List rules.

Enforcing those rules at the chip-delivery stage proved far harder than blocking multi-million-dollar lithography scanners. Teardown reports and trade investigations documented grey-market brokers routing restricted Nvidia H100 and B200 servers through third countries, while Chinese AI labs legally rented remote GPU compute hosted in data centers across Singapore, Malaysia, and the Middle East. In response, the Biden administration proposed a global AI Diffusion framework in early 2025 imposing tiered compute caps on intermediate countries, a rule that drew sharp pushback from US cloud providers and allied governments before later policy reviews sought narrower bilateral enforcement.

| Choke point | Controlling jurisdiction | Restricted technology | Industry workaround or response |
| :--- | :--- | :--- | :--- |
| EUV and immersion DUV lithography | Netherlands / United States | Twinscan NXE EUV and NXT:2000i+ DUV | Chinese stockpiling of older ArF dry and KrF tools |
| High-bandwidth memory (HBM) | United States (FDPR) | HBM2, HBM3, HBM3E stacks for AI chips | CXMT domestic HBM2 R&D; SK Hynix/Samsung shift to Korea/US |
| Wafer-prep and etch tools | US (BIS) / Japan (METI) | 24 US tool types and 23 Japanese categories | Domestic Chinese substitution via Naura, AMEC, Piotech |
| Critical minerals | China (MOFCOM) | Gallium, germanium, antimony, graphite | Western recycling and non-Chinese refining contracts |

## Server assembly and memory lines split outside China

Multinational hardware brands moved early to insulate North American and European product lines from Entity List exposure. Apple, Dell, HP, and hyperscale cloud operators pushed contract manufacturers Foxconn, Quanta Computer, and Wiwynn to qualify non-Chinese printed circuit board, chip-packaging, and server-rack assembly lines.

By 2024 and 2025, final integration of AI server racks bound for US data centers had shifted heavily toward facilities in Guadalajara and Ciudad Juarez in Mexico, Taoyuan in Taiwan, and Pardubice in the Czech Republic, alongside new packaging lines in Penang, Malaysia. Running duplicate surface-mount and burn-in test lines outside southern China raised unit assembly costs and forced cloud buyers to pay for redundant customs compliance and regional inventory buffers.

South Korean memory giants Samsung Electronics and SK Hynix navigated a delicate middle path. Both firms operate massive legacy memory plants inside China: Samsung produces roughly 40 percent of its NAND flash in Xi'an, while SK Hynix runs a major DRAM fab in Wuxi and acquired Intel's NAND plant in Dalian. Washington granted both companies indefinite Validated End-User (VEU) waivers allowing them to maintain and repair existing Chinese lines, while barring them from upgrading those plants to leading-edge sub-10-nanometer or HBM nodes. In response, SK Hynix and Samsung concentrated their newest HBM3E and HBM4 expansions in South Korea and committed billions to new advanced packaging facilities in Indiana and Texas under US CHIPS Act grants.

TSMC took a similar approach on the logic side, expanding its CoWoS advanced packaging capacity in Taiwan while breaking ground on overseas fabs in Kumamoto, Dresden, and Phoenix, Arizona, so Western defense, automotive, and AI customers could source leading-edge silicon outside a single geographic chokepoint.

## SMIC, Huawei, and China's 344-billion-yuan push

Export controls slowed China's access to leading-edge compute without sealing off its domestic fabs completely. In August 2023, Huawei stunned Washington policymakers by releasing the Mate 60 Pro smartphone powered by the Kirin 9000S processor, fabricated by Shanghai-based SMIC at a 7-nanometer-class node without EUV lithography.

Semiconductor teardown analysts confirmed that SMIC achieved 7-nanometer line widths by running older ASML Twinscan NXT:1980Di immersion DUV scanners acquired before the 2023 Dutch restrictions through self-aligned quadruple patterning (SAQP). Multiple-patterning requires four or five separate lithography, deposition, and etch steps for a single metal layer, which sharply increases wafer defects, lowers yields, and drives up per-chip production costs compared with TSMC's single-exposure EUV process. Even at higher cost, SMIC proved China could fabricate domestic 7-nanometer mobile and Ascend 910B AI processors at commercial scale for state-backed buyers.

Beijing backed that domestic effort with massive fiscal capital. In May 2024, China launched the third phase of its National Integrated Circuit Industry Investment Fund, known as "Big Fund III," with registered capital of 344 billion yuan (roughly 47.5 billion dollars), larger than the first two tranches combined. Capital flowed directly into domestic toolmakers that can replace US and Japanese gear, including Naura Technology in etching and deposition, Advanced Micro-Fabrication Equipment (AMEC) in dielectric etch, and Piotech in thin-film deposition.

One bottleneck remains stubbornly out of reach: leading-edge lithography scanners. State-backed Shanghai Micro Electronics Equipment (SMEE) has worked for years to commercialize 28-nanometer ArF immersion scanners, yet domestic fabs still depend on stockpiled foreign tools and imported components for precision optics, light sources, and wafer stages.

## Legacy chips and retaliatory mineral bans

As leading-edge nodes stalled, Chinese fabs poured subsidies into mature-node silicon between 28 nanometers and 180 nanometers, chips that power electric vehicles, washing machines, solar inverters, industrial robotics, and medical monitors. Western trade officials grew alarmed that subsidized Chinese foundries would flood global markets with cheap microcontrollers and power semiconductors, mirroring how Chinese overcapacity reshaped solar panels a decade earlier.

Washington responded in May 2024 by raising Section 301 tariffs on Chinese semiconductors from 25 percent to 50 percent effective in 2025, followed in December 2024 by a formal Section 301 trade investigation into China's foundational chip policies that could trigger broader duties on finished electronics containing Chinese legacy silicon. European regulators stopped short of matching US tariffs outright, opting instead to launch supply-chain mapping surveys across automotive, industrial, and telecom equipment makers to measure exposure to Chinese 28-nanometer to 180-nanometer fabs. Industry groups representing US and European automakers warned trade officials that broad duties on legacy chips could disrupt vehicle assembly lines unless Western foundries like GlobalFoundries, STMicroelectronics, and Infineon expand older-node capacity at matching prices.

Beijing answered using its own dominance upstream in specialty metals. China's Ministry of Commerce (MOFCOM) imposed export licensing on gallium and germanium in August 2023, tightened export permits on high-purity graphite later that year, and in December 2024 banned all exports of gallium, germanium, antimony, and superhard materials to the United States. Gallium arsenide and gallium nitride are essential inputs for military radar, RF amplifiers, and power electronics, while germanium feeds fiber-optic cables and infrared optics. Because China accounts for roughly 98 percent of global primary gallium production and over 60 percent of refined germanium, the ban forced Western defense contractors and compound-semiconductor foundries to scramble for recycled scrap and higher-cost refining capacity in Canada, Belgium, and Japan.

Global electronics manufacturers now run two separate engineering and procurement tracks: one clean bill of materials verified free of Entity List silicon and Chinese-controlled software for North American and European data centers, and a parallel domestic bill of materials built with local Chinese wafers and tools for mainland buyers. Companies now budget for twin qualification pipelines, from raw ingots to finished server racks, as a standard operating expense in global tech hardware.
