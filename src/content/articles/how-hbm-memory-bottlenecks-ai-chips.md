---
title: "Explained: Why High Bandwidth Memory Limits How Fast AI Chips Can Run"
description: "Modern AI accelerators spend most of their energy and wait time moving model weights from memory stacks into compute cores."
category: "explainers"
pubDate: "2026-11-15"
author: "Varshith"
heroImage: "/images/articles/how-hbm-memory-bottlenecks-ai-chips.jpg"
heroAlt: "Close-up of high-density semiconductor memory dies on a circuit substrate"
heroCaption: "Vertical DRAM stacks connected by through-silicon vias deliver terabytes per second of bandwidth."
heroCredit: "Mister rf / Wikimedia Commons (CC BY-SA 4.0)"
youtubeId: "yAw63F1W_Us"
youtubeTitle: "The Special Memory Powering the AI Revolution"
readingTime: 9
layoutStyle: "analysis"
videoPlacement: "bottom"
featured: false
tags:
  - "Explained"
  - "HBM"
  - "AI Chips"
  - "Memory"
sources:
  - label: "NIST Semiconductor & Standards Resources"
    url: "https://www.nist.gov/semiconductors"
  - label: "OECD AI Policy Observatory"
    url: "https://oecd.ai/"
  - label: "World Bank Open Data & Explainers"
    url: "https://data.worldbank.org/"
---

An Nvidia H100 GPU can execute nearly a quadrillion 8-bit floating-point operations every second, yet its memory bus delivers only 3.35 terabytes per second. That ratio means the chip's tensor cores can finish roughly 300 math operations in the time it takes to fetch a single parameter from DRAM. Inside a data center serving a large language model like Llama 3 or GPT-4, those thousands of compute cores spend a surprising share of every millisecond sitting idle, waiting for weights to arrive.

Computer architects call this the memory wall. Over the past two decades, raw arithmetic speed on GPUs has grown far faster than the speed of moving bytes off a memory chip and across a circuit board. High Bandwidth Memory (HBM) exists to tear down that bottleneck, and its manufacturing limits now dictate how many AI accelerators the semiconductor industry can ship.

## Why generating text is memory-bound, not compute-bound

Running a large language model splits into two distinct phases: prefill (reading the user's prompt) and decode (generating the answer one token at a time). During prefill, the GPU processes hundreds or thousands of prompt tokens in parallel, multiplying large matrices together so each weight loaded from memory gets reused many times. That phase keeps the math units busy.

During decode, the workload flips. The GPU must read the entire set of neural network weights, tens or hundreds of gigabytes of numbers, out of memory just to produce a single word, then read all of those weights again for the next word. Because each weight is multiplied only a few times per generated token, the math cores finish the calculation in nanoseconds and immediately stall until the next chunk of weights arrives.

Fast arithmetic cores sit idle whenever memory bandwidth lags.

Longer context windows make this worse. As a conversation grows to tens of thousands of tokens, the model's key-value (KV) cache expands in memory and must also be streamed from DRAM on every single step. For a 70-billion-parameter model serving multiple concurrent users with 32,000-token contexts, the KV cache alone can consume tens of gigabytes of memory capacity and saturate the memory bus before the tensor cores ever break a sweat.

Standard DDR5 server memory or GDDR6 graphics memory simply cannot feed bytes fast enough through narrow printed circuit board traces. Moving data even a few centimeters across copper traces also burns far more electrical energy per bit than the floating-point multiplication itself. Fetching 64 bits from off-chip DRAM consumes tens of picojoules, while multiplying two 8-bit numbers inside a tensor core takes less than a tenth of a picojoule.

| Memory type | Bus width per stack/channel | Typical pin speed | Bandwidth per GPU package | Physical placement |
| --- | --- | --- | --- | --- |
| DDR5 (server CPU) | 64-bit per channel | ~4.8 to 6.4 Gbps | ~0.3 to 0.5 TB/s | Plugged into DIMM slots on motherboard |
| GDDR6X (consumer GPU) | 32-bit per chip | ~21 to 24 Gbps | ~1.0 TB/s (384-bit bus) | Soldered around GPU on PCB |
| HBM3 (Nvidia H100) | 1,024-bit per stack | ~6.4 Gbps | 3.35 TB/s (5 stacks) | Bonded on silicon interposer next to GPU |
| HBM3E (Nvidia H200 / B200) | 1,024-bit per stack | ~9.2 to 9.6 Gbps | 4.8 TB/s (H200) to 8.0 TB/s (B200) | 8-high or 12-high stacks on CoWoS interposer |

## Stacking DRAM like a skyscraper

Instead of laying memory chips flat around a processor on a green fiberglass motherboard, HBM turns DRAM vertical. Engineers at SK Hynix, Samsung, and Micron take 8 or 12 thin DRAM dies, grind their backsides down until each silicon wafer is roughly 30 micrometers thick (thinner than a human hair), and stack them on top of a logic base die.

To wire those stacked layers together, fabs drill thousands of microscopic vertical copper pillars straight through the silicon, called Through-Silicon Vias (TSVs). Each HBM stack exposes a massive 1,024-bit-wide data bus, compared to 32 bits on a single GDDR6 chip. Because the bus is so wide, each individual wire can run at a lower clock speed while still delivering over 1.2 terabytes per second from a single HBM3E stack, keeping power draw far lower per gigabyte transferred.

Building those vertical stacks follows different manufacturing economics from standard PC or server memory. An HBM die is roughly twice as large as a standard DDR5 die with the same gigabyte capacity because of the extra silicon area needed for TSV arrays, redundant test pads, and wide I/O drivers. Combined with lower yields during vertical bonding, one gigabyte of HBM costs several times more than a gigabyte of DDR5, and a single HBM3E stack consumes three to four times as much wafer capacity at the DRAM fab.

## The CoWoS packaging bottleneck at TSMC

An HBM stack is too delicate and has too many tiny micro-bumps to sit on a normal circuit board. It has to sit millimeters away from the GPU die on a shared slice of silicon called an interposer, which routes thousands of microscopic copper wires horizontally between the memory stacks and the processor.

TSMC calls this advanced packaging method CoWoS (Chip-on-Wafer-on-Substrate). For years, fabs could print GPU dies faster than TSMC could bond them onto CoWoS interposers alongside HBM stacks. In 2023 and 2024, CoWoS capacity and HBM yield were the primary choke points limiting global shipments of Nvidia H100 and H200 GPUs.

As AI packages grew larger, TSMC also had to split CoWoS into variants. Older CoWoS-S uses one giant monolithic silicon interposer, which becomes prone to cracking and reticle-size limits when a package holds two massive Blackwell GPU dies and eight HBM3E stacks. Newer CoWoS-L embeds smaller, dense silicon bridges inside a cheaper organic molding layer only where the GPU and HBM stacks actually need to talk, letting Nvidia pack 192 gigabytes of HBM3E onto a single B200 module without shattering the substrate.

## SK Hynix vs Samsung: why bonding chemistry decided market share

Bonding 12 ultra-thin DRAM layers without warping the silicon or leaving a single cold solder joint is unforgiving. If one die in a 12-high stack fails after bonding, the entire stack is scrapped, taking eleven good DRAM dies and the base logic die into the trash bin.

Yield loss at the top of a twelve-layer stack ruins every good layer beneath it.

SK Hynix gained an early lead in HBM3 and HBM3E by adopting a process called Mass Reflow Molded Underfill (MR-MUF). Instead of squeezing each layer one by one with heated pressure plates, MR-MUF stacks all the dies, melts all the micro-bumps simultaneously in a reflow oven, and injects a specialized liquid epoxy filled with thermally conductive particles to seal the gaps. That epoxy conducts heat away from the inner DRAM layers much better than older films, keeping stacks cooler when running next to a 1,000-watt GPU.

Samsung initially stuck with Thermal Compression Non-Conductive Film (TC-NCF), where a solid polymer sheet sits between each die and a heated bond head presses every layer down individually. TC-NCF helped control warpage in early stacks, but its polymer sheets trapped more heat and slowed throughput, delaying Samsung's qualification for Nvidia's HBM3E accelerators through much of 2024 while SK Hynix and Micron captured high-margin supply contracts.

## Common questions about HBM and AI memory

### Can chipmakers just add more SRAM on the GPU instead of using HBM?

On-chip SRAM is orders of magnitude faster than HBM, which is why companies like Cerebras and Groq build chips around massive SRAM pools. The catch is density and cost. SRAM takes roughly six transistors per bit, meaning even a giant 800-square-millimeter GPU die can only hold a few hundred megabytes of SRAM, far short of the 80 to 192 gigabytes needed to hold modern frontier models on a single chip.

### Does HBM matter as much for training as for inference?

Training batches thousands of examples together, which gives the GPU high arithmetic intensity and keeps compute cores busy, yet training still depends heavily on HBM capacity. Larger HBM pools let engineers fit bigger models and activations onto fewer GPUs, reducing the slow network communication overhead across racks.

### Why are HBM prices so sensitive to supply shortages?

Unlike commodity DDR5 modules that can be swapped out after assembly, HBM is permanently bonded onto the same interposer as a $30,000 to $40,000 AI accelerator. Hyperscalers like Microsoft, Meta, Google, and Amazon lock up HBM wafer allocations a year in advance, leaving little spot supply when demand jumps.

## Where HBM4 goes next

Every major AI chip roadmap now revolves around memory capacity and bandwidth per watt. An Nvidia H200 carries 141 gigabytes of HBM3E across six stacks, while a B200 reaches 192 gigabytes across eight 8-high stacks, delivering 8 terabytes per second of bandwidth. AMD's MI300X packs 192 gigabytes of HBM3 across eight stacks, and its MI325X pushes to 256 gigabytes of HBM3E.

The next generation, HBM4, standardized by JEDEC for deployment starting in 2026, doubles the interface width per stack from 1,024 bits to 2,048 bits and moves to 16-high stacks. Squeezing 16 DRAM dies into the same strict package height limits forces memory makers to transition toward copper-to-copper hybrid bonding, eliminating micro-bumps entirely so stacked dies touch directly and shed heat faster.

Copper hybrid bonding turns memory stacking into a sub-micron cleanroom discipline.

HBM4 also changes the base logic die underneath the memory stack from a simple DRAM interface made by a memory fab into an active logic chip built on foundry nodes like TSMC's 12nm or 5nm processes. That lets chip designers customize the base die or even move simple data-routing functions directly under the memory, squeezing more bandwidth out of every millimeter around the GPU. By turning the bottom of the memory tower into custom foundry silicon, SK Hynix and TSMC are blurring the traditional boundary between memory makers and logic foundries.

## Thermal limits and the rise of alternative memory tiers

Pushing 8 to 16 DRAM dies together on top of a logic die creates an acute heat problem. High-bandwidth memory sits mere millimeters from a GPU drawing 700 to 1,200 watts, and DRAM cells lose their stored electrical charges faster as temperatures climb above 85 degrees Celsius, forcing more frequent refresh cycles that eat into usable bandwidth. Data center operators moving from Nvidia H100 air-cooled racks to Blackwell GB200 NVL72 liquid-cooled racks are doing so partly to keep HBM3E stacks cool enough to sustain peak clock speeds without throttling.

Because HBM remains expensive and capacity-constrained, system architects also look for ways to stretch every gigabyte. Quantizing model weights from 16-bit floating point down to 8-bit or 4-bit integers cuts memory footprint and bandwidth demand in half or quarters with minimal accuracy loss. Techniques like disaggregated serving split prefill and decode onto separate GPU pools so compute-heavy prompt processing does not stall latency-sensitive token generation. Meanwhile, Nvidia's Grace Hopper and Grace Blackwell modules pair HBM directly with hundreds of gigabytes of lower-cost LPDDR5X system memory over a high-speed coherent interconnect, giving inference servers a larger overflow pool for massive KV caches without paying HBM prices for every byte.
