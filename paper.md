---
title: 'BioHelix Genesis Studio: A Zero-Knowledge, Client-Side Web Workstation for Pairwise Genomic Alignment, In-Silico Proteomics, and Cryptographic Lab Custody'
tags:
  - JavaScript
  - bioinformatics
  - genomics
  - proteomics
  - zero-knowledge
  - cryptography
  - browser-computing
authors:
  - name: A.G. Deneth Mihiranga
    orcid: 0009-0000-5356-0835
    affiliation: 1
affiliations:
 - name: Independent AI/ML & Biomatics Researcher, Galle, Sri Lanka
   index: 1
date: 11 December 2026
bibliography: paper.bib
---

# Summary

**BioHelix Genesis Studio (v4.5)** is an open-source, zero-backend computational biology workstation engineered to execute pairwise DNA sequence alignment, ribosomal protein translation, point mutation classification, k-mer vector analytics, and symmetric lab note encryption strictly inside local browser volatile memory (RAM). Built with zero external runtime dependencies using pure ES6+ JavaScript, HTML5 Canvas, and native W3C Web APIs, the software eliminates server-side data exposure while providing researchers and students with instant, offline-capable bioinformatics tools.

# Statement of Need

Routine molecular biology workflows—such as aligning PCR amplicons against reference genomes, translating open reading frames (ORFs), or screening clinical pathogens for single nucleotide polymorphisms (SNPs)—commonly rely on centralized web servers (e.g., cloud-hosted BLAST or EMBOSS portals). However, transmitting unpublished clinical sequences, patient-derived FASTA files, or proprietary antimicrobial resistance (AMR) contigs over HTTP introduces significant data privacy, intellectual property, and regulatory compliance risks. Furthermore, researchers in low-bandwidth environments frequently face latency bottlenecks when uploading multi-kilobase sequences to remote compute clusters.

Existing browser-based utilities typically offload heavy dynamic programming matrices to backend APIs or lack integrated downstream proteomics and cryptographic custody. **BioHelix Genesis Studio** addresses this gap by executing the complete computational pipeline locally on the client CPU with **0 bytes transmitted over the network**, ensuring strict cryptographic custody over sensitive genomic data.

# System Architecture & Core Modules

BioHelix Genesis Studio is architected as a modular, single-page client-side engine comprising five integrated subsystems:

1. **Pairwise Sequence Alignment & Nucleotide Diff Engine:** Implements both the **Needleman-Wunsch** global alignment algorithm [@Needleman1970] and the **Smith-Waterman** local alignment algorithm [@Smith1981] using dynamic programming matrices with configurable Match ($+2$), Mismatch ($-1$), and Linear Gap ($-2$) scoring. Beyond raw sequence identity, the engine computes biochemical similarity by distinguishing purine-to-purine ($\text{A} \leftrightarrow \text{G}$) and pyrimidine-to-pyrimidine ($\text{C} \leftrightarrow \text{T}$) transitions from structural transversions, rendering results in a 50-bp block nucleotide diff viewer.
2. **In-Silico Central Dogma & Variant Forensics:** Performs automated $5' \rightarrow 3'$ transcription ($\text{T} \rightarrow \text{U}$) and ribosomal translation across the 64-codon Standard Genetic Code (Frame $+1$). Detected SNPs and insertions/deletions (Indels) are automatically classified into *Silent*, *Missense*, *Nonsense*, or *Frameshift* variants alongside amino acid side-chain polarity and charge shift assessments.
3. **Genomic Vector Math & Information Theory:** Tokenizes DNA sequences into overlapping $k$-mers ($k \in \{3, 4, 6\}$) to compute **Cosine Vector Similarity** and **Euclidean ($L_2$) Distance** for alignment-free comparison. It additionally computes sliding-window GC content and GC-Skew ($\frac{G-C}{G+C}$) rendered via HTML5 Canvas, oligonucleotide melting temperature ($T_m$), Shannon Genomic Entropy (in bits), ORFs, and canonical promoter motifs (`TATAAT`, `TTGACA`).
4. **Zero-Knowledge Encrypted Lab Vault:** Integrates the native W3C Web Crypto API (`SubtleCrypto`), deriving 256-bit keys via **PBKDF2** ($100,000$ iterations, SHA-256) paired with authenticated **AES-256-GCM** encryption so researchers can secure experimental notes locally. Passphrases exist strictly in volatile memory.
5. **Zero-Bandwidth Interactive Tutorial:** Replaces heavy video tutorials with a programmatic HTML5 Canvas animation player synchronized with the W3C Web Speech API (`speechSynthesis`).

# Performance Benchmarks

To evaluate client-side execution efficiency, BioHelix Genesis Studio (v4.5) was benchmarked across standard clinical datasets (validated in-app via built-in presets for *Human HBB* Sickle Cell $\text{Glu7Val}$, *SARS-CoV-2* Spike RBD, and *Escherichia coli* $\text{bla}_{\text{CTX-M-15}}$) on a standard consumer browser environment (Chrome 131, Intel Core i5, 8 GB RAM):

| Benchmark Dataset | Sequence Length (bp) | Alignment Algorithm | Execution Time (ms) | Network Payload |
| :--- | :---: | :--- | :---: | :---: |
| *Human HBB* Exon 1 (Wild vs. Sickle) | 120 bp | Needleman-Wunsch | $< 2\text{ ms}$ | $0\text{ Bytes}$ |
| *SARS-CoV-2* Spike RBD Segment | 450 bp | Smith-Waterman | $6\text{ ms}$ | $0\text{ Bytes}$ |
| *E. coli* $\text{bla}_{\text{CTX-M-15}}$ Gene | 876 bp | Needleman-Wunsch | $18\text{ ms}$ | $0\text{ Bytes}$ |
| Synthetic Contig Stress Test | 2,500 bp | Needleman-Wunsch | $115\text{ ms}$ | $0\text{ Bytes}$ |

## Multi-Isolate Clinical Validation (N = 100 SARS-CoV-2 Spike RBD Cohort)

To validate variant classification accuracy and vector consistency at cohort scale, BioHelix Genesis Studio's pairwise alignment and Central Dogma proteomics pipeline was evaluated across a synthetic benchmark cohort of $N = 100$ *SARS-CoV-2* Spike Receptor-Binding Domain (RBD) isolates ($450\text{ bp}$ each) containing controlled single-nucleotide polymorphisms (SNPs) relative to the Wuhan-Hu-1 reference frame:

| Cohort Metric / Variant Class | Isolate Count ($N=100$) | Mean Sequence Identity | Mean 4-mer Cosine Similarity | Classification Concordance |
| :--- | :---: | :---: | :---: | :---: |
| **Wild-Type Reference Matches** | $10$ | $100.00\%$ | $1.0000$ | $100.0\%$ |
| **Silent (Synonymous) SNPs** | $81$ | $99.56\%$ | $0.9936$ | $100.0\%$ |
| **Missense (Non-Synonymous) SNPs** | $8$ | $99.44\%$ | $0.9921$ | $100.0\%$ |
| **Nonsense (Premature Stop) SNPs** | $1$ | $99.56\%$ | $0.9934$ | $100.0\%$ |
| **Cohort Total / Overall Mean** | **$100$** | **$99.59\%$** | **$0.9941$** | **$100.0\%$** |

Across all $100$ isolates, automated $5' \rightarrow 3'$ transcription and 64-codon ribosomal translation achieved $100\%$ concordance with standard reference translation tables while maintaining zero network payload ($0\text{ Bytes}$ transmitted).


# Availability

* **Live Web Application:** https://biohelix-genesis-studio-yn3o.vercel.app
* **Source Code Repository:** https://github.com/gunawardhanadeneth2006-commits/biohelix-genesis-studio
* **CERN Zenodo Archival DOI:** https://doi.org/10.5281/zenodo.25052386


# References
