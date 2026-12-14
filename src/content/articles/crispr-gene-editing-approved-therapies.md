---
title: "From Sickle Cell Trials to Broader CRISPR Clinical Therapies"
description: "Base editing and prime editing techniques are moving beyond blood disorders toward liver, cardiovascular, and rare genetic targets."
category: "science"
pubDate: "2026-12-08"
author: "Varshith"
heroImage: "/images/articles/crispr-gene-editing-approved-therapies.jpg"
heroAlt: "Researcher working with genetic samples in a molecular biology laboratory"
heroCaption: "Next-generation base editors aim to correct single-letter mutations without cutting both DNA strands."
heroCredit: "Linda Bartlett (Photographer) / Wikimedia Commons (Public domain)"
youtubeId: "kslY8zZS4Xc"
youtubeTitle: "First CRISPR Gene-Editing Medicine Approved!"
layoutStyle: "feature"
videoPlacement: "mid"
readingTime: 10
featured: true
tags:
  - "CRISPR"
  - "Genetics"
  - "Biotech"
  - "Medicine"
---

In July 2019, at Sarah Cannon Research Institute in Nashville, Victoria Gray received an infusion of her own bone marrow stem cells after doctors had edited a single genetic switch inside them. Before the trial, Gray lived with severe sickle cell disease that sent her to emergency rooms for weeks at a time and required regular blood transfusions. Within months of the infusion, her body began producing fetal hemoglobin, a form of oxygen-carrying protein that healthy babies make before birth and then shut off. Her pain crises stopped.

Four years later, in November and December 2023, regulators in the United Kingdom and the United States approved that therapy, sold as Casgevy by Vertex Pharmaceuticals and CRISPR Therapeutics, for patients aged 12 and older with sickle cell disease or transfusion-dependent beta thalassemia. It was the first CRISPR-based medicine cleared for routine clinical care anywhere in the world.

The trial numbers held up under scrutiny. In Vertex's Phase 3 studies, more than 90 percent of treated sickle cell patients stayed free of severe vaso-occlusive pain crises for at least 12 consecutive months, and almost every beta thalassemia patient stopped needing red blood cell transfusions.

Getting the treatment to patients has moved much slower. Treating a single patient requires months of hospital coordination: stem cell collection via apheresis, shipping cells to a cleanroom manufacturing suite, editing and quality testing over several weeks, and four days of high-dose busulfan chemotherapy to wipe out the patient's unedited marrow before reinfusion. In the United States, Vertex set the list price at 2.2 million dollars per patient.

For geneticists and drug developers, Casgevy proved that CRISPR can work safely in humans, yet it also exposed the narrow reach of ex vivo cell therapy. You cannot remove a patient's liver, heart, lungs, or brain, edit the cells in a dish, and put them back. Expanding CRISPR medicine to common metabolic, cardiovascular, and neurological diseases depends on in vivo editing, where lipid nanoparticles or viral vectors carry the editing machinery straight into organs inside the bloodstream using newer tools that do not slice both strands of DNA.

## Moving past double-strand DNA breaks

First-generation CRISPR-Cas9 works like molecular scissors. Guided by a short RNA sequence, the Cas9 enzyme cuts across both strands of the DNA double helix at a chosen address. The cell's emergency repair crew, mainly a pathway called non-homologous end joining, then patches the break back together, usually introducing small random insertions or deletions that disable the target gene.

That mechanism is reliable when doctors want to knock out a genetic switch, as Casgevy does when it disrupts the BCL11A enhancer to turn fetal hemoglobin back on. It becomes far riskier when doctors want to repair a broken gene or edit cells inside a living organ. Double-strand breaks trigger the cell's p53 DNA-damage response, which can stall cell division or select for cells with defective tumor-suppressor pathways. Worse, cutting both strands at once can occasionally cause large chromosomal deletions, inversions, or translocations where broken ends of different chromosomes fuse together.

| Editing tool | DNA mechanism | Typical edit size | Primary clinical status |
| :--- | :--- | :--- | :--- |
| CRISPR-Cas9 | Double-strand cut | Gene knockout (indels) | Approved (Casgevy), Phase 3 trials |
| Base editors | Single-strand nick + deaminase | Single letter swap (A-G or C-T) | Phase 1/2/3 trials (liver, blood) |
| Prime editors | Nick + reverse transcriptase | Short insertions, all 12 base swaps | Early Phase 1/2 clinical trials |
| Epigenetic editors | No DNA cut (methylation change) | Silencing gene expression | Preclinical and early human trials |

Base editing, pioneered in David Liu's lab at Harvard and the Broad Institute in 2016, avoids cutting both strands. It pairs a disabled Cas9 protein that only nicks one DNA strand with a deaminase enzyme that chemically converts one DNA letter into another, turning a cytosine into a thymine or an adenine into a guanine. Because roughly half of known pathogenic human point mutations are single-letter swaps that base editors can reverse, the technique opened a large catalog of inherited diseases without triggering double-strand break alarms.

Prime editing, introduced by Liu's group in 2019, goes a step further. It fuses a Cas9 nickase to an engineered reverse transcriptase and uses a specialized prime editing guide RNA that carries both the target address and a short replacement genetic template. Rather than relying on the host cell's unpredictable repair machinery, prime editors write new DNA directly onto the nicked strand. They can install any of the 12 possible single-letter swaps as well as small insertions and deletions, including the three-base deletion behind most cases of cystic fibrosis or the point mutation behind alpha-1 antitrypsin deficiency.

> "Cutting both strands of DNA to fix a single spelling mistake is like using a wrecking ball to change a lightbulb," one clinical gene-editing investigator told a 2024 haematology symposium. "Base and prime editors let us edit the sequence while keeping the chromosome intact."

Even epigenetic editors are entering the clinic. Developed by companies such as Tune Therapeutics and Chroma Medicine, these systems fuse a completely catalytically dead Cas9 protein to enzymes that add or remove methyl groups on DNA or histones. They silence or activate genes without changing a single letter of the underlying genetic code, which appeals to regulators worried about permanent off-target mutations.

## Why the liver came first

If you inject lipid nanoparticles into a human vein, most of them end up in the liver. Unlike blood vessels in the brain or muscle, the capillaries inside the liver, called sinusoids, are lined with wide pores designed to filter fats and proteins from the bloodstream. Hepatocytes sit directly behind those gaps, making them the easiest internal cells in the body to reach without surgery.

Intellia Therapeutics built its clinical pipeline around that anatomy. In its trials for transthyretin amyloidosis (ATTR), a fatal condition where misfolded TTR protein builds up in peripheral nerves and heart tissue, patients received a single intravenous infusion of Cas9 mRNA and guide RNA packaged inside lipid nanoparticles. Across multiple dose cohorts, blood TTR protein levels dropped by roughly 90 percent within weeks, and follow-up studies showed those reductions held steady past two years without redosing. By 2024, Intellia had moved its ATTR-cardiomyopathy program into Phase 3 testing, aiming to prove that permanent gene knockout outperforms lifelong daily stabilizers or quarterly RNA-silencing injections.

Verve Therapeutics took a similar liver-targeted route for cardiovascular disease, testing a base editor designed to permanently turn off PCSK9, a gene that raises LDL cholesterol by degrading cholesterol receptors on liver cells. In early human data from its Heart-1 trial reported in late 2023 and 2024, patients with severe heterozygous familial hypercholesterolemia saw substantial drops in blood PCSK9 protein and LDL cholesterol after a single infusion. When one participant in a higher-dose cohort experienced a transient, asymptomatic elevation in liver enzymes alongside low platelets, Verve paused enrollment, traced the reaction to the specific lipid nanoparticle formulation rather than the base editor itself, and pivoted to its Heart-2 trial using an updated GalNAc-lipid delivery vehicle.

Beam Therapeutics and Prime Medicine followed closely behind in liver-directed editing. In 2024, Beam reported early clinical results for BEAM-302, an in vivo base editor for alpha-1 antitrypsin deficiency, showing it could correct the disease-causing mutation directly inside patient liver cells and restore functional protein in the blood. Prime Medicine received FDA clearance in 2024 to begin human trials of PM359 for chronic granulomatous disease, the first clinical test of prime editing in patients, while advancing liver programs for Wilson's disease.

## Timeline of major CRISPR clinical milestones

1. 2012: Jennifer Doudna and Emmanuelle Charpentier publish how programmable guide RNAs direct Cas9 to cut specific DNA sequences.
2. 2016: David Liu's lab publishes cytosine base editing, followed by adenine base editing in 2017, enabling single-letter edits without double-strand breaks.
3. 2019: Victoria Gray becomes the first sickle cell patient treated in the ex vivo CRISPR trial that later becomes Casgevy; prime editing is published later that year.
4. 2021: Intellia Therapeutics reports the first clinical proof of in vivo CRISPR editing in humans, cutting TTR protein in liver cells via lipid nanoparticles.
5. 2023: UK MHRA and US FDA approve Casgevy; Verve Therapeutics reports the first human in vivo base-editing data for PCSK9 cholesterol lowering.
6. 2024: First prime editing clinical trial cleared by the FDA; Beam reports in vivo base correction for alpha-1 antitrypsin deficiency; Vertex begins commercial Casgevy infusions.

## The delivery bottleneck outside the liver

Once researchers try to leave the liver, gene editing hits a physical wall. Skeletal muscle, heart tissue, lung airways, kidneys, and the central nervous system do not naturally absorb standard lipid nanoparticles from the bloodstream. Even when particles reach those organs, dense extracellular matrices and tight endothelial barriers keep most of them out.

Getting the editor into the target tissue is harder than writing the genetic fix.

To reach extrahepatic tissues, teams currently rely on two main strategies: engineering new lipid chemistries decorated with tissue-targeting antibodies or peptides, or packing editors inside adeno-associated viruses (AAVs). Viral vectors can cross into heart muscle, retinal cells, and motor neurons, which is why early ocular CRISPR trials for inherited blindness used subretinal AAV injections. Yet AAVs bring two stubborn clinical headaches. First, many adults carry pre-existing neutralizing antibodies against common AAV serotypes from natural childhood infections, disqualifying them from treatment. Second, high systemic AAV doses needed to reach skeletal muscle or the brain have triggered severe liver toxicity, immune reactions, and occasional fatalities in gene therapy trials.

Size creates a third constraint. Standard Streptococcus pyogenes Cas9 is roughly 1,368 amino acids long, and prime editors are larger still once fused to a reverse transcriptase. An AAV capsule holds only about 4.7 kilobases of DNA, leaving little room for a full prime editor plus its promoters and guide RNAs. Engineers have responded by splitting editors across two separate AAVs that reassemble inside the cell, or by mining microbial genomes for miniature RNA-guided enzymes such as Cas12f, CasMINI, and IscB variants that fit inside a single viral vector.

> "Delivery is 80 percent of the problem now," a biotech formulation director noted at the 2025 American Society of Gene and Cell Therapy meeting. "We have editors that can fix almost any mutation in a petri dish. Getting them into lung basal cells or cardiomyocytes without toxic doses is where programs live or die."

Other labs are bypassing both naked lipid nanoparticles and traditional viruses by building engineered virus-like particles (eVLPs). Developed by Liu's group and startups like Prime Medicine and Nvelop Therapeutics, eVLPs borrow the outer protein shell of a virus to enter specific cell types, but carry pre-assembled editing protein and RNA instead of viral DNA. Because the editor arrives ready to work and degrades within hours, it cuts down on off-target DNA edits and avoids lingering in the body for years as AAV DNA does.

## Cost, access, and fifteen-year surveillance

Even when the biology works, paying for genetic medicine strains hospital budgets and national health systems. Vertex priced Casgevy at 2.2 million dollars per patient in the United States, and rival bluebird bio priced its lentiviral sickle cell therapy Lyfgenia at 3.1 million dollars. Because each Casgevy dose requires weeks of bespoke cell manufacturing in centralized facilities in Edinburgh, New Jersey, or Tennessee, authorized treatment centers initially could only schedule a few patients per month.

Insurance coverage adds another hurdle. State Medicaid programs in the United States cover roughly half of all Americans living with sickle cell disease, and many state budgets cannot absorb dozens of multi-million-dollar one-time claims in a single fiscal year without federal risk-pooling or outcomes-based installment contracts. Globally, the gap is starker: over 75 percent of babies born with sickle cell disease live in sub-Saharan Africa and India, where busulfan myeloablation, sterile bone marrow transplant units, and multi-million-dollar price tags are completely out of reach.

In vivo therapies delivered as frozen vials from a standard hospital pharmacy could eventually change that math by an order of magnitude. One 50-liter batch of lipid nanoparticles carrying base-editor mRNA can treat hundreds or thousands of patients rather than one, eliminating apheresis, chemotherapy conditioning, and individualized cleanroom slots. The Gates Foundation and partners have already funded early research into single-shot in vivo gene therapies for sickle cell disease specifically aimed at low-resource clinics.

Until that transition matures, hospitals and regulators face a long-term monitoring burden. Because permanent DNA edits cannot be reversed once made, the FDA requires 15 years of post-treatment safety tracking for gene-editing recipients to watch for delayed malignancies or unexpected blood disorders. Clinics administering Casgevy today are building registries that will follow Victoria Gray and the first wave of commercial patients into the late 2030s, generating the long-term human safety record that every future in vivo CRISPR drug will be judged against.

Every permanent edit carries a fifteen-year clinical follow-up commitment.
