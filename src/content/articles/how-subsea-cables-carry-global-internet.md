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
sources:
  - label: "International Maritime Organization (IMO)"
    url: "https://www.imo.org/"
  - label: "World Bank Open Data & Explainers"
    url: "https://data.worldbank.org/"
  - label: "International Monetary Fund (IMF) Finance & Development"
    url: "https://www.imf.org/en/Publications/fandd"
---

In February 2024, a missile struck the cargo ship MV Rubymar in the southern Red Sea. As the ship sank, its dragging anchor cut three big fiber cables on the shallow sea floor between Yemen and Djibouti: AAE-1, Seacom, and TGN-EA. In a flash, about a quarter of web traffic between Europe and Asia slowed down or looped around Africa.

Most people think global web traffic bounces off space satellites. It does not. Over 98 percent of cross-ocean data runs through glass lines resting on the sea bed. Video calls in Mumbai, cloud backups in Frankfurt, and stock trades from London to Singapore all travel down those cables.

TeleGeography, a telecom research firm in Washington, D.C., tracks these lines. It counts about 570 live and planned subsea systems spanning more than 1.4 million kilometers of sea floor. Satellites still serve planes, ships, and remote towns. Undersea glass handles almost everything else because light pulses move far more data, with less lag, at a fraction of the cost per gigabit.

## Inside a cable the width of a garden hose

In deep water below 2,000 meters, trawlers and anchors cannot reach the bottom. A deep-sea cable is shockingly thin there. It measures just 17 to 21 millimeters wide, about the size of a garden hose. Near shore, on shallow shelves, crews wrap the line in heavy steel armor wires. That pushes the width up to 50 millimeters and makes each meter weigh several kilograms.

At the core sit pure silica glass strands. Each strand is thinner than a human hair. Around the glass lie soft gel buffers, plastic layers, a welded copper tube, steel wires, and a tough black plastic jacket.

| Subsea cable layer | Material used | Primary function |
| --- | --- | --- |
| Optical core | Ultra-pure silica glass fibers | Carries laser light pulses across ocean basins |
| Tube and buffer | Thixotropic gel and steel/plastic tube | Blocks water ingress under extreme seabed pressure |
| Strength member | High-tensile steel wire strands | Prevents cable snapping during deployment and recovery |
| Power conductor | Welded copper cylinder | Carries ~10,000V DC to power seabed optical repeaters |
| Outer jacket | Polyethylene (plus steel armor near shore) | Insulates high voltage and resists abrasion on rock or sand |

That copper tube keeps the whole line alive. Laser light grows dim after passing through thousands of kilometers of glass. Every 60 to 80 kilometers, crews splice in a titanium pod shaped like a torpedo. That pod is a repeater. Inside it, pump lasers boost the fading light beam directly without turning photons back into power.

Shore plants on each beach send 10,000 to 15,000 volts of direct current down the copper tube to run those pods. The ocean itself acts as the return wire via ground beds dug near the shore. Because the power runs in one loop, any cut causes a sudden voltage fault. Shore teams spot the break right away before a single web packet drops.

## Wavelength division multiplexing: packing terabits into glass

Older subsea cables held just 4 to 8 fiber pairs inside one jacket. Newer cloud cables built for Meta, Google, and Microsoft pack 16 to 32 fiber pairs into about the same width. Engineers send dozens of distinct shades of infrared light down each single strand at once. They call this method Dense Wavelength Division Multiplexing (DWDM).

> Because each shade of light rides down the same glass strand without clashing, crews can boost line speed later with ease. They simply swap out the laser gear inside shore stations while leaving the wet cable untouched on the sea floor for its 25-year life.

New cross-ocean lines pack huge speed. Google's Grace Hopper links New York, Bude in the UK, and Bilbao in Spain. Meta's 2Africa system wraps around a whole continent. Each pair on a new line carries 15 to 20 terabits per second. That is enough to stream millions of 4K shows at once. Labs now test hollow-core and multi-core glass so lines can push even past standard silica limits.

## How cable ships map and lay the seabed

Before a ship leaves port, survey boats map the whole path with sonar. They steer clear of deep canyons, fault lines, hot vents, and subsea volcanoes. Route teams also dodge wind farms, gas pipes, fishing zones, and older lines. That way, a repair crew can hook one cable later without snagging its neighbor.

Once the map clears, yards load miles of cable into round tanks inside big cable ships. Firms like SubCom in the United States, Alcatel Submarine Networks in France, NEC in Japan, and Orange Marine run these ships. Loading 10,000 kilometers of glass takes weeks of slow, steady coiling. One sharp kink ruins the strand.

Near the beach, divers or small robot subs bury the armored line 1 to 2 meters deep. A towed sea plow cuts a thin trench, lays the line, and drops sand back on top. Out in deep water, 4,000 to 8,000 meters down, the ship cruises at 4 to 6 knots. It feeds cable off a big stern drum. Deck crews watch tension meters nonstop so the line rests flat on soft mud. If a cable hangs tight across two sharp rocks, sea currents shake it until it snaps.

## Who owns the seafloor internet now

For over a hundred years, from the 1850s to the early 2000s, phone groups built undersea cables. Big carriers like AT&T, BT, Orange, Singtel, and Tata pooled cash to lay shared lines like SEA-ME-WE. Then they sold line space to smaller web firms.

In the past ten years, cloud giants flipped that model upside down. Google, Meta, Microsoft, and Amazon now fund or co-own most new long-haul subsea glass. They need massive pipes to sync AI clusters, cloud files, and video streams across oceans. Google alone backed dozens of lines including Dunant, Equiano, Grace Hopper, and Umoja. Meta led the 45,000-kilometer 2Africa ring around Africa.

That build boom turned cable making into a global power game. Just four firms make and lay most long subsea lines: SubCom, Alcatel Submarine Networks (bought by France from Nokia in 2024), Japan's NEC, and China's HMN Technologies (once Huawei Marine). Western leaders have blocked Chinese bids on key Pacific and sea routes. They cite fears of wiretaps or cuts, and push allies to fund safer paths that skip the South China Sea and the Red Sea.

## Anchors, earthquakes, and repair ships

Thick steel armor near shore helps, yet people still cause most breaks. TeleGeography counts about 150 to 200 subsea faults each year worldwide. Roughly two-thirds come from fishing nets and ship anchors dragging in shallow water. Quakes can trigger mud slides under water that snap whole groups of lines at once. That hit the Luzon Strait off Taiwan in 2006. It struck again in the Congo Canyon in March 2024, cutting four big lines that served West and South Africa.

When a line breaks, shore crews fire test light pulses down the strand. That method, called OTDR, reads the bounce from the snapped glass face. It nails the break spot within a few hundred meters. A repair ship based at a nearby port sails out fast. It drags a flat hook along the sea bed to catch the line and lift one cut end to deck. In very deep water, crews cut the line on the bottom first so they do not haul miles of dead weight straight up.

Inside a cool, clean deck room, techs strip off the steel jacket. They melt the tiny glass ends back together with a hot spark tool. Next, they seal the copper tube and outer coat, then drop the loop back into the sea. One repair takes one to two weeks. Bad storms, deep water, or slow permits from foreign states can stretch that wait much longer.

Backup paths keep most of the web smooth during a single cut. Regions with only one or two thin sea links feel sharp slowdowns when a cluster fails. In the Red Sea, over a dozen cables pass through one tight gap between Egypt and Yemen. Attacks at sea and permit stalls left cut lines sitting broken for months in 2024. Only about 60 repair ships exist on Earth. Many are over 30 years old. That leaves the entire global web resting on a very small fleet of aging hulls and skilled crews.

## Landing stations and the vulnerability at the beach

Deep-sea lines rest quiet and cold four kilometers down in total dark. Their weakest point is actually where they climb onto dry land. Every undersea cable ends at a beach landing station. That plain concrete building holds the high-volt power gear and links sea glass into city fiber grids.

Beach manholes, not deep ocean floors, create the tightest choke points on Earth.

Calm bays and sandy beaches near big cities are rare. As a result, rival cables often climb ashore through the very same street manholes. Towns like Bude in Cornwall, Marseille in southern France, Ashburn's coast feeds in Virginia, Fujairah in the UAE, and Tuas in Singapore serve whole continents. One power cut, stray digger, or storm surge near those hubs can knock out many ocean paths at once. The deep-sea glass miles away can stay totally intact.

Cloud firms now try to spread out that risk. They dig new landings into smaller ports. They also lay land fiber paths across Saudi Arabia, Israel, and Egypt to skip the Red Sea choke point. Even so, maps and shallow straits set hard limits. Nearly every byte crossing an ocean still runs through a few tight sea lanes and plain beach sheds built to outlast anchors, storms, and salt water.

Sixty aging repair ships still stitch the world's cloud traffic together across dark ocean floors.

Building one new repair ship takes years and costs well over $100 million. Yards must fit wide cable drums, auto thrusters that hold the hull still in high waves, and clean splicing bays. Ship crews train for years before they can splice a live glass core in rolling swells. When two cables snap in the same week, operators must bid for the closest open hull. Wait times climb fast. Until fleets grow, the global web hangs on thin glass strands and the small group of sea crews who pull them up from the mud.
