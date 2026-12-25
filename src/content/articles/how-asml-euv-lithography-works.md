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
sources:
  - label: "NIST Semiconductor & Standards Resources"
    url: "https://www.nist.gov/semiconductors"
  - label: "World Bank Open Data & Explainers"
    url: "https://data.worldbank.org/"
  - label: "International Monetary Fund (IMF) Finance & Development"
    url: "https://www.imf.org/en/Publications/fandd"
---

In clean rooms in Veldhoven, Hsinchu, Pyeongtaek, and Chandler, Arizona, a tool the size of a city bus fires a big gas laser at falling drops of hot tin. Each drop is 25 to 30 microns wide. The beam hits each drop twice in mid-air. It does this 50,000 times a second. Every single hit must land dead center on a moving speck of metal smaller than a red blood cell, hour after hour, with zero rest.

That wild blast is how chip firms make light at 13.5 nanometers. Old deep UV tools use lasers at 193 nanometers. That beam grew too wide to print tiny chip gates in one shot. Firms had to split one layer across four runs or more. Extreme UV (EUV) shrinks the light wave by more than fourteen times. Chip fabs can now print parts below 10 nanometers in far fewer steps. That cuts time, heat, and stray flaws on each wafer that leaves the line.

ASML in Veldhoven is the sole firm on Earth that builds these EUV tools. Each Twinscan NXE weighs around 180 metric tons. It ships in 40 crates on jumbo jets or trucks. One tool costs close to $200 million. The new High-NA tool, the Twinscan EXE:5000, tops $380 million a unit. Once a tool lands at a fab, teams need months of work just to bolt it down, seal the pipes, and tune the mirrors to sub-atom specs.

## Why 13.5-nanometer light refuses to behave like normal light

Light at 13.5 nanometers sits right next to soft X-rays. Air eats it right away. Nitrogen and oxygen soak up these high-energy rays in a few millimeters. Glass lenses eat them too. That kills the quartz and glass parts used in every phone lens, lab scope, and old chip tool.

Nothing clear can bend EUV light. So ASML runs the whole path inside a near-total vacuum. Zeiss in Oberkochen, Germany, builds mirrors in place of lenses. Even a plain silver mirror soaks up these rays. Zeiss coats curved glass blanks with 40 to 50 thin pairs of molybdenum and silicon. Each pair is just 6.9 nanometers thick. Together they bounce about 70 percent of the light and eat the rest as heat. Those glass blanks must be so flat that if you blew one up to the size of Germany, its tallest bump would be less than a hair wide.

> A full EUV scanner uses around ten to eleven mirrors between the tin plasma and the silicon wafer. If 70 percent survives each bounce, compounding ten reflections leaves less than 3 percent of the original light reaching the wafer.

That harsh math tells you why the light source must hit so hard. You lose 97 percent of the light before it even hits the wafer. So the plasma must throw out hundreds of watts just to land a few watts on the chip. The lost watts heat the glass too. That would bend a mirror by tiny steps and blur the print if ASML and Zeiss did not pump cooling lines and active controls right behind it.

| Lithography system | Light wavelength | Numerical aperture | Optical medium | Typical wafer throughput | Approximate unit price |
| --- | --- | --- | --- | --- | --- |
| ArF Immersion DUV | 193 nm | 1.35 | Water immersion + glass lenses | 275+ wafers/hour | $70M to $90M |
| Low-NA EUV (NXE) | 13.5 nm | 0.33 | Vacuum + Bragg mirrors | 160 to 220 wafers/hour | ~$200M |
| High-NA EUV (EXE) | 13.5 nm | 0.55 | Vacuum + anamorphic mirrors | 185+ wafers/hour | ~$380M |

## Two laser pulses per droplet, 50,000 times a second

Cymer makes the light box in San Diego. ASML bought the firm in 2013 for around $2.5 billion after years of failing to push power past 10 watts. Inside the chamber, a jet shoots pure hot tin straight down at 70 meters a second. A 30-kilowatt CO2 laser built by Trumpf in Ditzingen, Germany, fires two shots at every single drop.

The first shot, the pre-pulse, smashes the round tin ball flat into a thin disk half a millimeter wide. A flat disk traps way more heat from hit two than a ball would. It turns more tin into bright plasma instead of stray dust. A split second later, the main pulse slams that flat tin disk. It heats the metal past 200,000 degrees Celsius and turns it into glowing plasma.

As electrons drop down inside that plasma, they throw out 13.5-nanometer light. A huge curved mirror sits behind the blast to catch those rays and aim them into the main tool. Tin dust loves to stick on cold walls. So hydrogen gas flows through the box nonstop. It turns loose tin into a gas that vacuum pumps pull out fast before it can dull the mirror. Even with gas flush, mirrors wear out over months and get swapped in fab pit stops.

## How the 1990s consortium bet turned into a monopoly

EUV was not a sure bet at the start. In the mid-1990s, chip firms hit a wall past 193-nanometer tools. Many rival plans fought for the crown: X-ray prints, e-beam tools, and 157-nanometer lasers.

In 1997, Intel, Motorola, and AMD set up EUV LLC with three US energy labs: Lawrence Livermore, Sandia, and Lawrence Berkeley. Those labs had built soft X-ray mirrors for fusion tests and missile work. ASML was a small Dutch firm then, far behind Nikon and Canon in sales. It joined the group and bought Silicon Valley Group in 2001 to grab key US patents.

Nikon and Canon walked away from full EUV builds in the 2000s. The cost of vacuum glass, tin plasma, and fine stages looked too high to win back on a normal timeline. ASML pressed on. It got its top three buyers, Intel, TSMC, and Samsung, to put in over 5 billion euros in 2012. Those firms got stock stakes and first dibs on new tools. That cash funded the leap from lab rigs making 10 wafers an hour to the NXE:3400B and NXE:3600D tools that hit TSMC and Samsung lines in 2019.

## Mask reflection, wafer stages, and pellicles

Once inside the tool, the light bounces off a flat mask instead of passing through glass. The mask holds the master map of one chip layer. Makers etch that map onto a quartz blank lined with the same mirror stack. In Low-NA tools, the mask map is four times wider than the print on silicon. In High-NA 0.55 tools, mirrors shrink the map four times across and eight times up and down. That odd tilt stops the steeper beam from blocking itself.

To line up wafers at speed, the tool runs two stages side by side. One stage prints a 300-millimeter disk under the beam. The other stage maps the bumps on the next disk with light sensors. Mag-lev motors swap the two in a blink and hold the wafer dead-on within one nanometer while pulling several Gs.

A thin film called a pellicle floats just above the mask to catch dust. Any speck at 13.5 nanometers casts a hard shadow that wrecks every chip on the disk. So the film must stop dust yet pass over 90 percent of the light twice, once in and once out. Early films tore or drooped under 400-watt beams. That forced Samsung and TSMC to run bare masks with nonstop checks, or lose some speed with newer films from Mitsui and ASML.

## Stochastic defects and the photoresist chemistry problem

Shrinking light to 13.5 nanometers brings a odd math snag called shot noise. Each EUV light packet holds fourteen times more punch than a 193-nanometer packet. So one set dose of light holds fourteen times fewer packets.

On a 2-nanometer chip, a line can be just 12 to 14 nanometers wide. The count of light hits on one sharp corner shifts by pure chance from chip to chip. If too few hits land on a spot in the resist coat, a wire breaks or bleeds into the next line. That stray flaw kills the die. Labs at JSR, Tokyo Ohka Kogyo, and Inpria now build tin- and hafnium-based coats. Those heavy atoms soak up EUV rays far better than old carbon films. They lock down sharp edges without slowing the fab down.

## Why High-NA EUV changes the geometry and the fab bill

To print finer lines, you change two things: shorter waves or a wider lens opening (NA). Moving past 13.5 nanometers to 6.7 nanometers would force the whole field to build new mirrors, coats, and sources from zero. So ASML went wider instead.

Low-NA EUV uses a 0.33 opening and prints down to 13 nanometers in one pass. To go tighter, fabs must split one layer across two masks and etch twice. High-NA EUV jumps to a 0.55 opening with huge, steep mirrors. That prints an 8-nanometer pitch in one shot.

Intel put the first commercial Twinscan EXE:5000 in its D1X fab in Hillsboro, Oregon, in late 2023 and tuned it through 2024. TSMC and Samsung booked the faster EXE:5200 for sub-2-nanometer lines. Each High-NA tool weighs over 150 metric tons bare and needs taller clean rooms for its giant optics box. Fab floors must pour deep concrete pads so faint truck tremors on a nearby road cannot shake the lens by even one atom.

One tool shakes a fab's power bill too. An EUV box pulls 1.1 to 1.4 megawatts of juice, mostly for the Trumpf laser and vacuum pumps. A wet DUV tool pulls just 200 kilowatts. Still, even at $380 million a pop and huge power draw, top fabs line up to buy them. One High-NA pass cuts weeks of build time and drops whole etch and test steps per wafer. Export bans steer sales too. Dutch rules, tied to US policy, block ASML from shipping EUV and top DUV tools to China. That leaves SMIC and Huawei stuck on 193-nanometer loops that raise flaw rates and wafer costs. Few supply chains on Earth ride on a single Dutch factory and one German lens shop.

Each High-NA tool turns tin drops, CO2 lasers, and vacuum mirrors into a one-pass chip press. No rival firm has built a working peer, and none appears close to shipping one before the end of the decade.
