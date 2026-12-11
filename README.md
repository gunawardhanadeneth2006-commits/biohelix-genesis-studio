🧬 BioHelix Genesis Studio (v4.5 • HD 3D EDGE)

100% Zero-Knowledge, Client-Side Enterprise Bioinformatics, Genomic Alignment & Proteomics Engine

[![DOI](https://img.shields.io/badge/DOI-10.5281%2Fzenodo.25052386-007ec6?style=for-the-badge)](https://doi.org/10.5281/zenodo.25052386)
[![Scientific CI](https://github.com/gunawardhanadeneth2006-commits/biohelix-genesis-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/gunawardhanadeneth2006-commits/biohelix-genesis-studio/actions/workflows/ci.yml)
[![Featured on Product Hunt](https://img.shields.io/badge/Product%20Hunt-Featured%20Launch-ff6154?style=for-the-badge&logo=producthunt&logoColor=white)](https://www.producthunt.com/posts/biohelix-genesis-studio)


BioHelix Genesis Studio is a high-precision, browser-native bioinformatics platform engineered to execute pairwise sequence alignment, in-silico Central Dogma translation, point mutation classification, k-mer vector analytics, and encrypted lab documentation entirely within local browser RAM—with zero server uploads or external API dependencies.

🌐 Live Portfolio & Ecosystem: deneth-portfolio.vercel.app
📍 Architected in: Galle, Sri Lanka

🎯 Why BioHelix Genesis Studio?

In modern clinical genomics and pathogen surveillance, uploading proprietary or patient-derived FASTA sequences to third-party cloud servers introduces severe privacy, IP, and regulatory risks. BioHelix Genesis Studio eliminates this vulnerability by bringing enterprise-grade computational biology directly to the client edge.
• Zero Backend Data Transmission: Sensitive viral, bacterial, or human genomic sequences never leave the user's device.
• Instant Clinical & Research Presets: Built-in verified datasets for SARS-CoV-2 Spike (D614G / N501Y), ESBL E. coli blaCTX-M-15, and Human HBB Sickle Cell (Glu6Val).
• Bilingual Interactive Walkthrough: Integrated AI audio-visual tutorial studio supporting both English and Sinhala (සිංහල).

🔬 Core Biomatics Algorithms & Capabilities


1. Pairwise Sequence Alignment & Visual Diff Engine

• Global & Local Alignment: Implements dynamic programming matrices for Needleman-Wunsch (Global) and Smith-Waterman (Local) alignment with customizable Match (+), Mismatch (-), and Gap Penalty (-) parameters.
• Biochemical Similarity Scoring: Evaluates purine-to-purine (A ↔ G) and pyrimidine-to-pyrimidine (C ↔ T) transitions separately from transversions.
• Base-by-Base Nucleotide Diff Viewer: Color-coded sequence comparison (| Match, * Substitution, - Indel/Gap) wrapped at 50 nucleotides per block with a Highlight Mismatches Only filter.

2. In-Silico Central Dogma & Proteomics Pipeline (02A & 02B)

• Automated Transcription & Translation: Converts DNA (5' → 3') into transcribed mRNA (T → U) and translates codons into 3-letter and 1-letter polypeptide chains using the 64-codon Standard Genetic Code (Frame +1).
• Automated Point Mutation Classifier: Detects SNPs and Indels, classifying every variant into Silent (Synonymous), Missense, Nonsense (Premature Stop), or Frameshift.
• Biochemical Property Shift Analyzer: Evaluates changes in amino acid polarity, charge (Acidic, Basic, Polar, Nonpolar), and tertiary protein folding stability.

3. Genomic Vector & Mathematical Analytics (03A, 03B, 03C)

• K-mer Vectorization & Divergence: Tokenizes sequences into \(k=3\) (codons), \(k=4\) (tetranucleotides), and \(k=6\) (hexamers) to compute Cosine Vector Similarity and Euclidean (\(L_{2}\)) Distance:
\(\text{Cosine\ Similarity}=\frac{\mathbf{A}\cdot \mathbf{B}}{\|{}\mathbf{A}\|{}\|{}\mathbf{B}\|{}}\)
• Sliding-Window GC% & GC-Skew Plotter: Real-time interactive canvas visualization of local GC content and strand asymmetry across configurable window sizes (10 bp to 40 bp):
\(\text{GC-Skew}=\frac{G-C}{G+C}\)
• Thermodynamics & Information Theory: Computes oligonucleotide Melting Temperature (\(T_{m}\)) and Shannon Genomic Entropy (\(H\)) in bits (\(\max = 2.000\text{ bits}\)):
\(H=-\sum _{i\in \{A,T,C,G\}}p_{i}\log _{2}(p_{i})\)
• Open Reading Frame (ORF) & Motif Scanner: Scans forward frames (+1, +2, +3) for ATG → TAA/TAG/TGA coding regions and regulatory motifs (TATA, GCCACC, CGCG, AATAAA).

4. Zero-Knowledge Encrypted Lab Notebook Vault

• Client-Side Cryptography: Powered by the native Web Crypto API.
• Military-Grade Protection: Uses PBKDF2 (100,000 iterations, SHA-256) key derivation paired with AES-256-GCM authenticated encryption to store confidential experimental notes and alignment snapshots locally. Passphrases exist strictly in volatile RAM and are never persisted.

🛠️ Tech Stack & Architecture

• Core Engine: Pure Vanilla JavaScript (ES6+), Dynamic Programming Alignment Matrices, Web Audio & Speech Synthesis APIs
• Visualization: HTML5 2D/3D Canvas Rendering (HD 3D Double Helix & Interactive GC-Skew Charts)
• Security: Web Crypto API (SubtleCrypto — AES-GCM, PBKDF2)
• UI/UX: Responsive Dark-Mode Scientific Interface with Bilingual Support (English / සිංහල)

🚀 Quick Start & Local Deployment

No build tools, package managers, or backend servers are required.
1. Clone the repository:bash
git clone https://github.com/agdenethmihiran/biohelix-genesis-studio.git
cd biohelix-genesis-studio
Use code with caution.
2. Launch in browser:
Open index.html directly in any modern browser (Chrome, Edge, Firefox, Safari) or deploy statically via Vercel, Netlify, or GitHub Pages.

🧪 Sample Verification Dataset (Human HBB Exon 1)

Test the alignment and mutation classifier using the following sequences:
Reference / Wild-Type FASTA:
fasta
>HBB_WildType_Reference
ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTGGGCAGGTAA
Use code with caution.
Query / Mutant FASTA:
fasta
>HBB_Mutant_Query
ATGGTGCATCTGACTCCTGTGGAGAAGTCTGCCGTTACTGCCCTGTGGGGCAAGGTGAACGTGGATGAAGTTGGTGGTGAGGCCCTAGGCAGGTAA
Use code with caution.
Expected Output: Alignment Score: 186 | Identity: 97.92% | Missense Mutation: Glu7Val (E7V) | Silent Mutation: Leu29Leu (L29L)

👨‍💻 Author & Governance

A.G. Deneth Mihiranga
AI/ML Engineer, Biomatics Specialist & Front-End Web Developer
• 🌐 Portfolio: deneth-portfolio.vercel.app
• 📍 Location: Galle, Sri Lanka

📄 License

This project is open-source and available under the MIT License. Designed for academic research, bioinformatics education, and secure genomic analysis.
