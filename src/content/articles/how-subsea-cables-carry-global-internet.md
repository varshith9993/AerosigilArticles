---
title: "Explained: How Undersea Fiber Cables Carry Almost All Intercontinental Data"
description: "Hose-sized fiber-optic cables laid by specialized ships across ocean trenches move trillions of bits per second between continents."
category: "explainers"
pubDate: "2026-11-30"
author: "Varshith"
heroImage: "/images/articles/how-subsea-cables-carry-global-internet.jpg"
heroAlt: "Specialized cable-laying ship deploying armored fiber-optic lines at sea"
heroCaption: "Optical repeaters spaced every 60 to 80 kilometers amplify light signals across ocean basins."
heroCredit: "Stephane Lesbats (IFREMER, Pôle Ifremer par le mot et l'image, Centre Bretagn... / Wikimedia Commons (CC BY 4.0)"
youtubeId: "Ve810FHZ1CQ"
youtubeTitle: "Thin underwater cables hold the internet. See a map of them all."
readingTime: 9
layoutStyle: "feature"
videoPlacement: "bottom"
featured: false
tags:
  - "Explained"
  - "Subsea Cables"
  - "Internet"
  - "Infrastructure"
---

In February 2024, when the bulk carrier MV Rubymar sank in the southern Red Sea after a missile strike, its dragging anchor severed three major submarine fiber-optic cables resting on the shallow seabed between Yemen and Djibouti: AAE-1, Seacom, and TGN-EA. Roughly a quarter of the data traffic flowing between Europe and Asia slowed down or rerouted around the southern tip of Africa within milliseconds.

Most people assume international internet traffic bounces off satellites in orbit. In reality, more than 98 percent of all intercontinental data, from video calls in Mumbai and cloud backups in Frankfurt to stock trades between London and Singapore, travels through fiber-optic cables lying on the ocean floor.

According to TeleGeography, a telecommunications research firm in Washington, D.C., roughly 570 active and planned submarine cable systems span more than 1.4 million kilometers of seabed worldwide. Satellites handle niche roles in aviation, maritime shipping, and remote villages, while subsea fiber carries almost everything else because glass strands move vastly more data with far lower latency and a fraction of the cost per gigabit.

## Inside a cable the width of a garden hose

In deep ocean water, below 2,000 meters where fishing trawlers and ship anchors cannot reach, a modern subsea cable is surprisingly thin: around 17 to 21 millimeters in diameter, roughly the width of a standard garden hose. Only near coastlines, in shallow continental shelves, do engineers wrap the core in heavy galvanized steel armor wires, pushing the diameter up to 50 millimeters and the weight to several kilograms per meter.

At the center of that cable sit hairline strands of ultra-pure silica glass, each thinner than a human hair. Surrounding the glass are jelly-like waterproofing buffers, polycarbonate insulation, a welded copper tube, steel strength wires, and an outer sheath of black polyethylene.

| Subsea cable layer | Material used | Primary function |
| --- | --- | --- |
| Optical core | Ultra-pure silica glass fibers | Carries laser light pulses across ocean basins |
| Tube and buffer | Thixotropic gel and steel/plastic tube | Blocks water ingress under extreme seabed pressure |
| Strength member | High-tensile steel wire strands | Prevents cable snapping during deployment and recovery |
| Power conductor | Welded copper cylinder | Carries ~10,000V DC to power seabed optical repeaters |
| Outer jacket | Polyethylene (plus steel armor near shore) | Insulates high voltage and resists abrasion on rock or sand |

The copper tube is essential because laser light dims as it travels through thousands of kilometers of glass. Every 60 to 80 kilometers along the seabed, engineers splice in a torpedo-shaped titanium cylinder called an optical repeater. Inside each repeater, erbium-doped fiber amplifiers boost the fading light signals directly using pump lasers, without converting the photons back into electricity.

Power feeding equipment at the landing stations on each shore pushes up to 10,000 to 15,000 volts of direct current down the copper sheath to keep those repeaters running continuously, with the ocean itself acting as the electrical return path through grounding beds buried near the beach. That single-conductor DC circuit is why a cable break also creates an immediate electrical fault that shore engineers can detect before a single optical packet drops.

## Wavelength division multiplexing: packing terabits into glass

A single cable historically contained 4 to 8 fiber pairs, though newer hyperscale cables built for Meta, Google, and Microsoft pack 16 to 32 fiber pairs inside a similar outer jacket using space-division multiplexing. Each individual fiber carries dozens of distinct wavelengths (colors) of infrared laser light at the same time through a technique called Dense Wavelength Division Multiplexing (DWDM).

> Because different wavelengths of light pass through the same silica core without interfering with each other, operators can light up more capacity over time simply by upgrading the optical transponders inside shore-based landing stations, leaving the wet cable untouched on the seafloor for its 25-year design life.

Newer transoceanic cables such as Google's Grace Hopper (linking New York, Bude in the UK, and Bilbao in Spain) and Meta's 2Africa system deliver hundreds of terabits per second, enough to stream millions of 4K videos simultaneously. Every fiber pair on a modern cable routinely carries 15 to 20 terabits per second, and newer hollow-core or multi-core fiber designs under lab testing promise even higher densities when traditional silica approaches its physical Shannon capacity limit.

## How cable ships map and lay the seabed

Before a ship ever leaves port, survey vessels map the entire seabed corridor using multibeam sonar to avoid underwater volcanoes, steep canyon cliffs, hydrothermal vents, and earthquake fault lines. Route planners also negotiate around marine protected areas, offshore wind farms, oil pipelines, and existing cables so repair ships can later hook one line without snagging its neighbor.

Once the route is approved, coiled cable is loaded into giant cylindrical tanks inside specialized cable-laying ships operated by companies like SubCom (United States), Alcatel Submarine Networks (France), NEC (Japan), or Orange Marine. Loading a transpacific cable of 10,000 kilometers into a ship's tanks takes weeks of continuous, careful coiling by hand and winch so the glass never kinks.

In shallow waters near the beach, divers or remotely operated vehicles bury the armored cable 1 to 2 meters beneath the seabed using a towed sea plow that cuts a trench, lays the cable, and lets sand fall back over it. Farther out in the abyssal plain, at depths reaching 4,000 to 8,000 meters, the ship steams steadily at 4 to 6 knots while paying out cable over a stern drum. Crew members monitor tension gauges continuously so the line settles gently onto the mud without forming loops or hanging suspended between underwater ridges where ocean currents could vibrate and snap it over time.

## Who owns the seafloor internet now

For more than a century, from the first telegraph cables of the 1850s through the early 2000s, submarine cables were built by telecom consortia. National carriers such as AT&T, BT, Orange, Singtel, and Tata Communications pooled capital to lay shared lines like SEA-ME-WE and sold bandwidth circuits to smaller internet providers.

Over the past decade, big cloud and content companies flipped that ownership model. Google, Meta, Microsoft, and Amazon now fund or co-own the majority of new intercontinental subsea capacity, driven by the massive traffic required to synchronize AI training clusters, cloud storage, and video streaming across continents. Google alone has backed dozens of subsea systems including Dunant, Equiano, Grace Hopper, and Umoja, while Meta has spearheaded the 45,000-kilometer 2Africa ring around the African continent.

That shift has also turned subsea manufacturing into a geopolitical battleground. Four companies build and install most of the world's long-haul submarine cables: SubCom, Alcatel Submarine Networks (acquired by the French state from Nokia in 2024), Japan's NEC, and China's HMN Technologies (formerly Huawei Marine). Western governments have repeatedly intervened to block Chinese-backed bids on sensitive routes across the Pacific and Mediterranean, citing fears of tapping or sabotage, while pushing allies to fund alternative links bypassing choke points like the South China Sea and the Red Sea.

## Anchors, earthquakes, and repair ships

Despite thick coastal armor, human activity causes most breaks. TeleGeography estimates roughly 150 to 200 subsea cable faults happen globally every year, and about two-thirds come from commercial fishing trawlers and ships dragging anchors in shallow water. Underwater landslides triggered by earthquakes can snap multiple cables at once, as happened in the Luzon Strait off Taiwan in 2006 and in the Congo Canyon off West Africa in March 2024, when turbidity currents severed four major cables serving West and South Africa.

When a fault occurs, operators on shore send optical time-domain reflectometry (OTDR) pulses down the fiber to pinpoint the exact distance to the break within a few hundred meters by measuring the light bouncing back from the snapped glass face. A repair ship stationed at a nearby regional port under a maintenance zone agreement sails to the coordinates, drops a flat-bladed grapnel hook to snag the cable off the seabed, and hauls one cut end up to the deck. If the cable lies in deep water, crews often cut it on the seafloor first with a special cutting grapnel to avoid pulling kilometers of heavy line straight up through the water column.

Working inside an air-conditioned splicing room on the ship, technicians strip back the steel armor, fuse the microscopic glass fibers together using an electric arc splicer, reseal the copper and polyethylene layers, and lower the repaired loop back into the ocean. A single repair typically takes one to two weeks, depending on weather, water depth, and how long it takes to obtain diplomatic permits to enter another country's territorial waters.

Redundant routing keeps the wider internet running during most cuts, though regions served by only one or two coastal corridors face sharp slowdowns whenever multiple lines fail in the same stretch. In the Red Sea, where more than a dozen cables funnel through a narrow maritime corridor between Egypt and Yemen, Houthi maritime attacks and permitting delays left damaged lines waiting months for repair ships in 2024. The global fleet of specialized repair vessels numbers only around 60 ships worldwide, many of them more than 30 years old, leaving ocean-floor maintenance dependent on a surprisingly small pool of crews and hulls.

## Landing stations and the vulnerability at the beach

Deep-ocean cables lie undisturbed in cold darkness four kilometers below the surface, yet their most exposed point is where they come ashore. A submarine cable terminates at a coastal cable landing station, an unassuming concrete building near a beach where the high-voltage power feeding equipment sits and the undersea fiber connects into terrestrial metro backhaul networks.

Coastal landing manholes, not deep ocean trenches, are where global routes cluster most tightly.

Because sandy beaches, calm bays, and proximity to major cities are scarce, multiple competing cables often come ashore through the exact same coastal manholes. Places like Bude in Cornwall, Marseille in southern France, Ashburn's coastal feeds in Virginia, Fujairah in the United Arab Emirates, and Tuas in Singapore are dense bottlenecks for entire continents. A localized power outage, construction backhoe, or coastal storm surge near one of those landing hubs can knock out multiple international routes simultaneously, even when the deep-sea glass miles offshore remains untouched.

To reduce those single points of failure, cloud companies increasingly build diverse landing routes into secondary ports and invest in overland terrestrial fiber corridors across Saudi Arabia, Israel, and Egypt to bypass the Red Sea maritime choke point. Even so, the physical geography of continents and shallow straits guarantees that almost every byte crossing an ocean still passes through a handful of narrow underwater corridors and coastal stations built to withstand anchors, currents, and decades of salt water.

Sixty aging repair ships still keep the world's cloud traffic stitched together across ocean floors.