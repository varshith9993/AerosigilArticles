---
title: "Why HVDC Interconnectors Stall Long Before the Cables Touch Water"
description: "Converter station backlogs, cable-laying vessel scarcity, and cross-border cost splits are slowing Europe and Asia's high-voltage power links."
category: "climate-energy"
pubDate: "2026-11-27"
author: "Varshith"
heroImage: "/images/articles/clm-hvdc-interconnector-grid-bottlenecks.jpg"
heroAlt: "High-voltage direct current converter station hall and electrical yard under construction"
heroCaption: "HVDC converter stations rectify alternating grid power into direct current for long-distance subsea and overland links."
heroCredit: "Ken Heaton / Wikimedia Commons (CC BY-SA 4.0)"
youtubeId: "JH9-0AbR_1U"
youtubeTitle: "Electricity Across Oceans: Is HVDC the Future?"
layoutStyle: "analysis"
videoPlacement: "top"
readingTime: 9
featured: false
keyPoints:
  - "Long subsea and cross-regional power corridors require HVDC to avoid reactive power losses that choke AC cables past 80 kilometers."
  - "Three European and Japanese manufacturers dominate voltage-source converter halls and extruded 525-kV cables, pushing delivery slots past 2030."
  - "Cross-border grid links often stall over who pays for landfall reinforcement when one country acts mainly as a transit corridor."
tags:
  - "HVDC"
  - "Grid Transmission"
  - "Interconnectors"
  - "Energy Policy"
---

When British grid operators curtail Scottish wind farms during winter gales while paying gas plants in southern England to ramp up, the problem is rarely a shortage of turbines. It is a shortage of copper and aluminum wire wide enough to haul gigawatts south without overheating transmission corridors built for coal plants in the 1960s.

High-voltage direct current (HVDC) links solve that physics problem over long distances. Unlike standard alternating current lines, which lose capacity rapidly to capacitive charging currents inside buried or subsea cables after roughly 80 kilometers, direct current carries power through hundreds of kilometers of seabed or underground trench with minimal electrical losses and precise directional control.

Yet across the North Sea, the Bay of Biscay, India's Rajasthan-to-coast corridors, and Japan's split 50-hertz and 60-hertz grids, planned HVDC interconnectors are running years behind schedule and tens of billions of dollars over initial budget estimates. The bottleneck lies in factory floors, specialized ships, and political bargaining tables rather than electrical engineering.

## Inside the three-vendor converter bottleneck

An HVDC cable cannot plug straight into a national alternating current network. At each end, an industrial complex the size of a warehouse must house thousands of high-power insulated-gate bipolar transistors (IGBTs), massive DC smoothing capacitors, phase reactors, and custom cooling loops. Modern links use voltage-source converter (VSC) topology, which flips power direction in milliseconds without reversing cable polarity and can help stabilize weak coastal grids.

Only a handful of companies on Earth engineer and commission 525-kilovolt VSC converter halls at 2-gigawatt scale: Hitachi Energy, Siemens Energy, and GE Vernova, alongside Chinese state suppliers serving domestic mega-lines and select export projects. Every major European transmission operator, from TenneT in Germany and the Netherlands to National Grid in the UK and RTE in France, rushed into the same order books at once between 2022 and 2024.

To lock in manufacturing slots, TenneT abandoned project-by-project competitive bidding for its North Sea offshore wind connections and signed multi-year framework agreements worth roughly 30 billion euros for fourteen standardized 2-gigawatt HVDC systems. Even with those giant frame contracts, equipment backlogs at Siemens Energy and Hitachi Energy stretched into the early 2030s, leaving smaller developers in Ireland, Greece, or Southeast Asia scrambling for engineering hours and semiconductor valve modules.

## Cable extrusion and the vessel squeeze

The cable itself presents a matching manufacturing choke point. Extruding cross-linked polyethylene (XLPE) insulation cleanly around a thick copper or aluminum conductor rated at 525 kilovolts leaves zero room for microscopic voids or dust specks, because any impurity under continuous DC electrical stress can trigger partial discharge and melt the cable buried two meters beneath the seabed.

NKT, Prysmian, and Nexans expanded vertical continuous vulcanization towers in Sweden, Finland, Italy, France, and the United States, while LS Cable & System and Sumitomo Electric scaled plants in South Korea and Japan. Still, a single high-voltage factory line produces only a few kilometers of finished armored subsea cable per week. A 700-kilometer interconnector such as the Viking Link between Britain and Denmark requires two parallel poles plus fiber-optic telemetry cables, consuming years of continuous extrusion time.

Once coiled onto giant rotating carousels dockside, that heavy armor-wrapped cable can only be installed by purpose-built cable-laying vessels equipped with GPS-guided azimuth thrusters, massive deck turntables, and seabed trenching plows. Because offshore wind arrays and telecommunications trunks compete for specialized marine tonnage, vessel day rates climbed sharply, and any North Sea autumn storm window delay can push marine installation into the following spring.

## Why multi-terminal grids remain harder than point-to-point pipes

Nearly all operational subsea HVDC lines today are point-to-point corridors linking two converter stations, like the 1,400-megawatt North Sea Link between Norway and England or India's +/-800-kilovolt Raigarh-Pugalur ultra-high-voltage link moving power from central coal belts to Tamil Nadu. Point-to-point links are simple to protect: if a ship's anchor snags the cable, breakers on the AC side open and shut down the entire line within tens of milliseconds.

Connecting offshore wind platforms directly to multiple countries in a meshed DC grid requires ultra-fast HVDC circuit breakers. Because direct current never crosses zero volts a hundred times a second like AC does, opening a live 525-kilovolt DC line creates a violent sustained electrical arc unless solid-state semiconductors and mechanical ultrafast disconnectors quench the current within 2 to 5 milliseconds. Prototype DC breakers exist from Hitachi Energy and European Horizon research consortia, yet high equipment cost, large hall footprints, and differing protection philosophies between national grid operators have slowed commercial multi-terminal networks like the proposed North Sea wind power hubs.

Interoperability between vendors creates a second friction point. If TenneT orders the eastern converter station from Siemens Energy and National Grid contracts the western station from GE Vernova, subtle differences in control-loop firmware can trigger harmonic resonances across the DC bus. European transmission agencies and the European Commission's InterOPERA project spent years drafting standardized black-box simulation models so different suppliers' converter halls can operate on the same DC network without revealing proprietary valve switching algorithms.

## Who pays when electrons cross borders

Even when converters and cables are booked, cross-border interconnectors run straight into domestic politics over wholesale power prices. Norway offers the sharpest warning. After hydro-rich southern Norway connected via high-capacity cables to Germany and Britain in 2021, continental European gas price spikes pulled Norwegian electricity prices upward, triggering fierce voter backlash in Oslo and prompting politicians to question renewing aging Denmark links.

Similar distributional fights slow land routes inside countries and across regions. In Germany, the SuedLink and SuedOstLink underground HVDC corridors meant to carry North Sea wind power to Bavarian factories faced over a decade of routing lawsuits, burying mandates that multiplied civil construction costs compared to overhead towers, and local resistance in transit states. In Southeast Asia, the ASEAN Power Grid effort has struggled for years to move beyond bilateral deals like the Laos-Thailand-Malaysia-Singapore exchange because transit nations demand wheeling tariffs and guaranteed domestic supply protections before allowing third-party electrons across their lines.

Japan faces an internal version of the same constraint. Eastern Japan runs at 50 hertz because Tokyo bought German AEG generators in the 1890s, while western Japan runs at 60 hertz using American General Electric equipment installed in Osaka. Today, only three back-to-back frequency converter stations totaling roughly 2.1 gigawatts link the two halves of the country, capping how much surplus solar from Kyushu or wind from Hokkaido can rescue Tokyo during summer heat waves while upgrades toward 3 gigawatts crawl through land acquisition and station expansion.

## India's desert-to-load corridors and North American seams

India shows both the speed and the physical limits of ultra-high-voltage overland DC links. Because the country's cheapest utility solar sits across Rajasthan and Gujarat while heavy industrial and residential loads cluster along the eastern coast and southern manufacturing belts, Power Grid Corporation of India built some of the world's longest +/-800-kilovolt bipole lines, including the 1,830-kilometer Raigarh-Pugalur link and the Champa-Kurukshetra corridor.

Even with streamlined central land-use powers for transmission towers, new western renewable evacuations such as the Fatehgarh-Bhadla-Bikaner-Khetri corridors and the planned Ladakh high-altitude HVDC line face severe environmental and equipment hurdles. Building a multi-gigawatt converter station above 4,000 meters in Ladakh requires derating air-insulated bushings for thin mountain air and scheduling civil concrete pours inside short snow-free summer windows. Meanwhile, delays in commissioning regional 765-kilovolt AC collector substations regularly force solar parks in Thar Desert zones to spill afternoon megawatts before the main DC trunks open.

North America faces an even more fragmented institutional wall. The continental United States operates across three largely separate synchronous grids: the Eastern Interconnection, the Western Interconnection, and ERCOT in Texas, joined by only a handful of aging, low-capacity DC ties across the Great Plains. Projects like the 3,500-megawatt SunZia line stretching 550 miles from New Mexico wind fields to Arizona and California spent more than fifteen years navigating federal Bureau of Land Management reviews, military airspace clearances around White Sands Missile Range, and county-level right-of-way challenges before breaking ground.

| Corridor | Voltage & capacity | Route distance | Primary bottleneck |
| :--- | :--- | :--- | :--- |
| Viking Link (UK-Denmark) | 525 kV, 1,400 MW | 765 km subsea & land | Completed Dec 2023; cable slots scarce for follow-ons |
| SuedLink (Germany) | 525 kV, 4,000 MW | ~700 km underground | Burying costs, state permitting, trenching schedule |
| SunZia (New Mexico-Arizona) | +/-525 kV, 3,500 MW | ~885 km overhead | 15+ years federal/state siting & defense clearances |
| Eastern Green Link 2 (UK) | 525 kV, 2,000 MW | 505 km subsea & land | Converter backlog, North Sea vessel & supply costs |

## The cost-allocation trap for offshore islands

Regulators tried to fix cross-border disputes using net-benefit splits, where two countries divide construction costs based on modeled welfare gains for each wholesale market. Yet wholesale price models shift wildly over a forty-year asset life. If Britain builds far more North Sea wind than expected, an interconnector built to import Norwegian hydro power can flip into an export pipe sending cheap British wind surplus to continental electrolyzers, leaving whichever grid paid 50 percent of the capital bill feeling shortchanged.

Merchant interconnectors built by private investors, such as Eleclink running through the Channel Tunnel or NeuConnect linking Britain and Germany, avoid taxpayer guarantees by living off hourly price spreads between two markets. Regulators often cap their maximum return to prevent windfall profits, which pushes conservative pension capital back toward regulated cap-and-floor regimes where taxpayers underwrite downside risk.

Grid planners are also leaning on intermediate fixes while converter factory backlogs clear. Real-time line rating sensors clamped onto existing AC conductors measure wind speed and conductor sag continuously to free up an extra 15 to 25 percent of thermal headroom on cool breezy days, and modular power flow controllers steer current off overloaded circuits onto parallel paths. Reconductoring aging steel-core lines with composite-core carbon-fiber cables doubles thermal ampacity on existing tower footprints without digging a single new foundation, letting utilities string higher-capacity lines across constrained river crossings in months rather than waiting a decade for new corridor permits. Those measures buy precious months across congested regions, yet they cannot carry multi-gigawatt flows across open seas or disconnected synchronous grids.

Until cable extrusion towers, IGBT valve halls, and seabed trenching fleets catch up with renewable buildout, neighboring power markets will keep diverging by $80 per megawatt-hour across less than two hundred kilometers of water. Short-term software fixes help utilities squeeze more megawatts onto existing steel pylons, yet multi-year supply chain lead times for high-voltage bushings, shunt reactors, and skilled submarine cable jointers still dictate when clean electrons actually reach distant cities.

Without spare converter bays and trenching vessels, cheap coastal wind stays trapped behind local bottlenecks.
