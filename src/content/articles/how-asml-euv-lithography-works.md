---
title: "Explained: How ASML's EUV Machines Etch Circuits With Vaporized Tin"
description: "A step-by-step look at how high-power lasers blast tin droplets 50,000 times a second to print nanometer-scale chip features."
category: "explainers"
pubDate: "2026-12-13"
author: "Varshith"
heroImage: "/images/articles/how-asml-euv-lithography-works.jpg"
heroAlt: "Extreme ultraviolet lithography equipment inside a semiconductor cleanroom"
heroCaption: "EUV light at 13.5 nanometers must travel through vacuum chambers and Bragg-reflector mirrors."
heroCredit: "Wikimedia Commons contributor / Wikimedia Commons (CC BY-SA 3.0)"
youtubeId: "MiUHjLxm3V0"
youtubeTitle: "The Closest Thing We Have to Alien Technology"
readingTime: 9
layoutStyle: "feature"
videoPlacement: "mid"
featured: true
tags:
  - "Explained"
  - "ASML"
  - "EUV"
  - "Semiconductors"
---

Inside a cleanroom in Veldhoven, the Netherlands, or inside fabs in Hsinchu, Pyeongtaek, and Chandler, Arizona, a machine the size of a city bus fires an industrial carbon dioxide laser at falling drops of molten tin. Each drop is roughly 25 to 30 micrometers wide. It gets hit twice in mid-air before it falls past the focal zone, 50,000 times every second.

That violent sequence is how the semiconductor industry makes light at a wavelength of 13.5 nanometers. Traditional deep ultraviolet (DUV) lithography uses argon fluoride excimer lasers at 193 nanometers, a wavelength that became too wide to print the finest transistor gates without splitting a single circuit layer into four or more separate exposures. Extreme ultraviolet (EUV) lithography shrinks the wavelength by more than fourteen times, letting chipmakers print features below 10 nanometers in fewer passes.

ASML, headquartered in Veldhoven, is the only company in the world that builds commercial EUV scanners. Each Twinscan NXE machine weighs around 180 metric tons, ships in roughly 40 freight containers across multiple Boeing 747 cargo flights or dedicated trucks, and costs close to $200 million. The newer High-NA EUV system, the Twinscan EXE:5000, exceeds $380 million per unit.

## Why 13.5-nanometer light refuses to behave like normal light

Photons at 13.5 nanometers sit near the boundary between ultraviolet radiation and soft X-rays. Air absorbs them almost instantly because nitrogen and oxygen molecules soak up high-energy ultraviolet photons within millimeters. Glass lenses absorb them too, which rules out the transmissive quartz and calcium fluoride optics used in every camera, microscope, and older chip scanner ever built.

Because nothing transparent can focus EUV light, ASML's entire optical path sits inside a near-total vacuum, and Zeiss in Oberkochen, Germany, builds mirrors instead of lenses. Even a standard silvered or aluminum mirror absorbs EUV photons, so Zeiss coats curved glass-ceramic substrates with 40 to 50 alternating layers of molybdenum and silicon. Each layer pair is roughly 6.9 nanometers thick. Together they form a Bragg reflector that bounces about 70 percent of the incoming 13.5-nanometer light while absorbing the remaining 30 percent as heat.

> A full EUV scanner uses around ten to eleven mirrors between the tin plasma and the silicon wafer. If 70 percent survives each bounce, compounding ten reflections leaves less than 3 percent of the original light reaching the wafer.

That single physical constraint explains why the light source at the start of the machine has to be so absurdly powerful. Losing 97 percent of your photons before they even touch the photoresist means the plasma source must pump out hundreds of watts of raw 13.5-nanometer radiation just to deliver a few watts at the wafer plane. Those absorbed watts also heat the mirrors, which would warp their atomic curvature by nanometers and blur the image if Zeiss and ASML did not circulate cooling fluids and run active thermal compensators behind the glass.

| Lithography system | Light wavelength | Numerical aperture | Optical medium | Typical wafer throughput | Approximate unit price |
| --- | --- | --- | --- | --- | --- |
| ArF Immersion DUV | 193 nm | 1.35 | Water immersion + glass lenses | 275+ wafers/hour | $70M to $90M |
| Low-NA EUV (NXE) | 13.5 nm | 0.33 | Vacuum + Bragg mirrors | 160 to 220 wafers/hour | ~$200M |
| High-NA EUV (EXE) | 13.5 nm | 0.55 | Vacuum + anamorphic mirrors | 185+ wafers/hour | ~$380M |

## Two laser pulses per droplet, 50,000 times a second

Cymer builds the light source in San Diego. ASML acquired the company in 2013 for roughly $2.5 billion after years of struggling to push source power past 10 watts. Inside the source vessel, a droplet generator squirts purified molten tin downward at roughly 70 meters per second. A 30-kilowatt carbon dioxide laser made by Trumpf in Ditzingen, Germany, fires two separate pulses at every single droplet through a series of beam-steering optics.

The first pulse, called the pre-pulse, flattens the round tin sphere into a thin, pancake-shaped disk about half a millimeter wide. A flat disk catches far more energy from the second hit than a sphere would, and turns more of the tin mass into radiating plasma rather than solid shrapnel. Microseconds later, the main laser pulse strikes that flattened tin target, heating the metal past 200,000 degrees Celsius and turning it into an ionized plasma.

As electrons in the tin plasma drop back into lower energy states, they emit photons clustered around 13.5 nanometers. A giant curved collector mirror sits behind the plasma to gather those photons and aim them toward an intermediate focus point, where the light enters the main scanner body. Because tin vapor condenses on any cold surface it touches, hydrogen gas flows continuously through the chamber. The hydrogen reacts with stray tin to form gaseous stannane, sweeping the debris out through vacuum pumps before it can coat the collector mirror and ruin its reflectivity. Even with hydrogen flushing, collector mirrors degrade over months of continuous firing and must be swapped out during scheduled fab maintenance.

## How the 1990s consortium bet turned into a monopoly

EUV did not start as a guaranteed commercial winner. In the mid-1990s, chipmakers hit a wall trying to see past 193-nanometer immersion lithography. Several competing technologies vied to replace optical scanners, including X-ray proximity printing, electron-beam projection, and 157-nanometer fluorine lasers.

In 1997, Intel, Motorola, and AMD formed the Extreme Ultraviolet Limited Liability Company (EUV LLC) with three U.S. Department of Energy national laboratories: Lawrence Livermore, Sandia, and Lawrence Berkeley. The labs had spent years developing soft X-ray mirrors for nuclear fusion diagnostics and missile defense research. ASML, then a smaller Dutch challenger trailing Japan's Nikon and Canon in total scanner shipments, joined the research effort and later bought Silicon Valley Group in 2001 to secure U.S. lithography patents.

Nikon and Canon eventually backed away from full-scale EUV commercialization in the 2000s because the capital cost of building vacuum optics, tin plasma sources, and sub-nanometer stages looked unrecoverable on a normal corporate timeline. ASML pushed ahead by persuading its three biggest customers, Intel, TSMC, and Samsung, to invest over 5 billion euros combined in 2012 under the Customer Co-Investment Program in exchange for equity stakes and priority delivery slots. That capital funded the long transition from laboratory prototypes delivering 10 wafers an hour to the NXE:3400B and NXE:3600D production machines that entered high-volume manufacturing at TSMC and Samsung in 2019.

## Mask reflection, wafer stages, and pellicles

Once inside the scanner, the beam strikes a reflective photomask rather than passing through a transparent one. The mask holds the master blueprint of a single chip layer, etched into an absorber layer on top of a low-thermal-expansion quartz blank coated with the same molybdenum-silicon Bragg layers. In standard Low-NA EUV scanners, the mask pattern is four times larger than the final pattern printed on silicon. In the newer 0.55 High-NA systems, the optics shrink the image by four times horizontally and eight times vertically, an anamorphic trick that avoids blocking the angled light path when the mirror numerical aperture grows steeper.

Keeping a wafer aligned to that blueprint while scanning at high speed requires two separate wafer stages working in tandem. While one stage exposes a 300-millimeter silicon wafer under the EUV beam, a second stage measures the topography of the next wafer using optical sensors, mapping microscopic hills and valleys across the disk. Magnetic levitation motors then swap the two stages in fractions of a second and position the silicon to within roughly one nanometer of error while accelerating at several Gs.

A thin protective membrane called a pellicle sits millimeters above the photomask to stop dust particles from landing directly on the circuit pattern. Because any stray particle at 13.5 nanometers casts a sharp shadow that ruins every die on a wafer, the pellicle must block debris while letting over 90 percent of the EUV light pass through twice, once on the way in and once on the way out. Early carbon-nanotube and polysilicon pellicles tore or sagged under 400-watt EUV beams, forcing chipmakers like Samsung and TSMC to decide between running without pellicles and inspecting masks constantly, or accepting slight throughput losses with newer composite membranes made by Mitsui Chemicals and ASML.

## Stochastic defects and the photoresist chemistry problem

Shrinking the wavelength to 13.5 nanometers creates a statistical headache at the wafer surface called shot noise. Because each EUV photon carries roughly fourteen times more energy than a 193-nanometer DUV photon, a fixed dose of light energy contains fourteen times fewer individual photons.

When a feature on a 2-nanometer chip is only 12 or 14 nanometers wide, the number of photons hitting a single corner of a transistor pattern can fluctuate randomly from one chip to the next. If too few photons strike a spot in the chemical photoresist, a metal line can break or bridge into its neighbor, causing a stochastic defect that kills the chip. Chemists at JSR, Tokyo Ohka Kogyo, and Inpria have responded by developing metal-oxide photoresists containing tin or hafnium atoms. Those heavy metal atoms absorb EUV photons far more efficiently than traditional carbon-based polymers, capturing more of the scarce light and sharpening line edges without forcing fabs to slow down wafer exposure times.

## Why High-NA EUV changes the geometry and the fab bill

Printing smaller features depends on two variables in the Rayleigh equation: shorter wavelength and higher numerical aperture (NA). Since changing wavelength again from 13.5 nanometers to something shorter like 6.7 nanometers would force the entire industry to invent new mirrors, photoresists, and light sources from scratch, ASML raised the numerical aperture instead.

Low-NA EUV machines use a numerical aperture of 0.33 and print features down to roughly 13 nanometers in a single exposure. To print narrower pitches, chipmakers must use EUV double patterning, splitting one layer across two masks and running the wafer through chemical etching twice. High-NA EUV raises the numerical aperture to 0.55 by making the final projection mirrors much larger and steeper, shrinking the minimum printable pitch to 8 nanometers in one pass.

Intel installed the first commercial Twinscan EXE:5000 system at its D1X fab in Hillsboro, Oregon, in late 2023 and began calibrating it in 2024, while TSMC and Samsung scheduled deliveries of the higher-throughput EXE:5200 for their sub-2-nanometer lines. Each High-NA scanner weighs over 150 metric tons before ancillaries and requires a taller cleanroom floor than standard EUV tools because of its massive projection optics box.

Operating one of these machines also reshapes a fab's utility bill. A single EUV scanner consumes roughly 1.1 to 1.4 megawatts of electrical power, mostly for the Trumpf CO2 laser and the vacuum pumps, compared with about 200 kilowatts for an immersion DUV tool. Even with a $380 million purchase price and megawatt-scale power draw, leading-edge foundries buy them because running one High-NA exposure saves weeks of cycle time and eliminates multiple chemical etching, deposition, and metrology steps per wafer. Export controls shape the economics as well: the Dutch government, aligned with Washington, bars ASML from shipping EUV scanners and advanced immersion DUV tools to China, leaving SMIC and Huawei reliant on older 193-nanometer multi-patterning that drives up defect rates and wafer costs.

Each High-NA tool turns tin droplets, CO2 lasers, and vacuum mirrors into a single-pass printing press.