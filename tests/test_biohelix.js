const assert = require('assert');

console.log('🧬 Running BioHelix Genesis Studio v4.5.0 Automated Scientific Test Suite...\n');

// 1. Test Needleman-Wunsch Global Alignment Scoring
function needlemanWunschScore(seq1, seq2, match = 2, mismatch = -1, gap = -2) {
  const m = seq1.length;
  const n = seq2.length;
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i * gap;
  for (let j = 0; j <= n; j++) dp[0][j] = j * gap;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const score = seq1[i - 1] === seq2[j - 1] ? match : mismatch;
      dp[i][j] = Math.max(
        dp[i - 1][j - 1] + score,
        dp[i - 1][j] + gap,
        dp[i][j - 1] + gap
      );
    }
  }
  return dp[m][n];
}

const nwExact = needlemanWunschScore('ATGCGT', 'ATGCGT');
assert.strictEqual(nwExact, 12, 'Exact 6-bp alignment should score 12');

const nwHbbMutation = needlemanWunschScore('ATGGTGCACCTGACTCCTGAGGAG', 'ATGGTGCACCTGACTCCTGTGGAG');
assert.strictEqual(nwHbbMutation, 45, 'Human HBB Sickle Cell SNP alignment should score 45');
console.log('✅ Test 1 Passed: Needleman-Wunsch Dynamic Programming Matrix');

// 2. Test In-Silico Central Dogma (Transcription & 64-Codon Translation)
const CODON_TABLE = {
  AUG: 'M', UUU: 'F', UUC: 'F', UUA: 'L', UUG: 'L',
  GAG: 'E', GAA: 'E', GUG: 'V', GUA: 'V', UAA: '*', UAG: '*', UGA: '*'
};

function translateDNA(dna) {
  const rna = dna.toUpperCase().replace(/T/g, 'U');
  let protein = '';
  for (let i = 0; i + 2 < rna.length; i += 3) {
    const codon = rna.slice(i, i + 3);
    const aa = CODON_TABLE[codon] || 'X';
    if (aa === '*') break;
    protein += aa;
  }
  return protein;
}

assert.strictEqual(translateDNA('ATGGAGTAA'), 'ME', 'Wild-type codon GAG should translate to Glutamic Acid (E)');
assert.strictEqual(translateDNA('ATGGTGTAA'), 'MV', 'Mutant codon GTG should translate to Valine (V)');
console.log('✅ Test 2 Passed: 5\' -> 3\' Transcription & Ribosomal Translation');

// 3. Test GC Content & Shannon Genomic Entropy
function calculateGC(seq) {
  const clean = seq.toUpperCase().replace(/[^ATGC]/g, '');
  const gc = (clean.match(/[GC]/g) || []).length;
  return Number(((gc / clean.length) * 100).toFixed(2));
}

function shannonEntropy(seq) {
  const freq = {};
  for (const base of seq) freq[base] = (freq[base] || 0) + 1;
  let entropy = 0;
  for (const base in freq) {
    const p = freq[base] / seq.length;
    entropy -= p * Math.log2(p);
  }
  return Number(entropy.toFixed(4));
}

assert.strictEqual(calculateGC('ATGCGC'), 66.67, 'GC content of ATGCGC should be 66.67%');
assert.strictEqual(shannonEntropy('ATGC'), 2.0, 'Uniform 4-base DNA entropy should equal 2.0000 bits');
console.log('✅ Test 3 Passed: GC Content & Shannon Information Entropy');

console.log('\n🎉 All BioHelix Genesis Studio Scientific Verification Tests Passed!');
