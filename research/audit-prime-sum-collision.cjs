// S59: exact conditional null for the DBBI signed-sum/grid-popcount equality.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const parser = read('research/prime-parser-S2.json'), alignment = read('research/marker-alignment-S3.json');
const grid = read('research/original-grid-2026-11-27.json');
const gridOnes = [...grid.rows.join('')].filter(c => c === '1' || c === 'B').length;
assert.equal(gridOnes, 101); assert.equal(gridOnes, alignment.gridOneBits);
function distribution(weights, selected) {
  const dp = Array.from({ length: selected + 1 }, () => new Map()); dp[0].set(0, 1);
  for (const p of weights) for (let k = selected - 1; k >= 0; k--) {
    for (const [sum, count] of dp[k]) dp[k + 1].set(sum + p, (dp[k + 1].get(sum + p) || 0) + count);
  }
  return dp[selected];
}
assert.deepEqual([...distribution([2, 3, 5], 2)].sort((a, b) => a[0] - b[0]), [[5, 1], [7, 1], [8, 1]]);
function choose(n, k) { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - i + 1) / i; return Math.round(c); }
const results = parser.solutions.map(seed => {
  const model = alignment.numericModels.find(m => m.cells === seed.cells);
  assert.ok(model); assert.equal(seed.markers.length, 23);
  const positions = seed.markers.map(m => m.position), positive = seed.beMarkers;
  const primeSum = positions.reduce((a, b) => a + b, 0);
  const ordinary = seed.tokens.reduce((sum, token, i) => sum + (positions.includes(i + 1) ? 0 : token.charCodeAt(0) - 96), 0);
  assert.equal(ordinary, model.ordinarySum);
  const observedPositiveSum = seed.markers.filter(m => m.token === 'be').reduce((n, m) => n + m.position, 0);
  assert.equal(ordinary + 2 * observedPositiveSum - primeSum, model.total);
  const dp = distribution(positions, positive), total = [...dp.values()].reduce((a, b) => a + b, 0);
  assert.equal(total, choose(positions.length, positive));
  // Exhaustive combinations independently check every DP coefficient.
  const enumerated = new Map();
  function visit(index, left, sum) {
    if (!left) { enumerated.set(sum, (enumerated.get(sum) || 0) + 1); return; }
    for (let i = index; i <= positions.length - left; i++) visit(i + 1, left - 1, sum + positions[i]);
  }
  visit(0, positive, 0);
  assert.deepEqual([...dp].sort((a, b) => a[0] - b[0]), [...enumerated].sort((a, b) => a[0] - b[0]));
  const requiredPositiveSum = (gridOnes - ordinary + primeSum) / 2;
  const matches = Number.isInteger(requiredPositiveSum) ? (dp.get(requiredPositiveSum) || 0) : 0;
  return { parsedCells: seed.cells, ordinarySum: ordinary, markerPositions: positions,
    positiveMarkers: positive, negativeMarkers: positions.length - positive, unsignedPrimeSum: primeSum,
    observedSignedTotal: model.total, targetGridOneBits: gridOnes, requiredPositiveSum,
    totalSignAssignments: total, assignmentsMatchingGridTotal: matches, exactMatchFraction: matches / total,
    possibleTotalParity: (ordinary + primeSum) % 2, targetParity: gridOnes % 2,
    dynamicProgramMatchesExhaustiveEnumeration: true };
});
console.log(JSON.stringify({ id: 'S59-2026-12-01', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), inputs: {
    parserArtifactSha256: digest(fs.readFileSync('research/prime-parser-S2.json')),
    alignmentArtifactSha256: digest(fs.readFileSync('research/marker-alignment-S3.json')),
    gridArtifactSha256: digest(fs.readFileSync('research/original-grid-2026-11-27.json')),
    dbbiSha256: parser.dbbiSha256, gridImageSha256: grid.imageSha256 },
  hypothesis: 'The 84-cell signed DBBI total equaling the original grid one-bit count identifies a unique or exceptionally constrained prime-marker assignment.',
  null: 'For each fixed complete parse, keep every ordinary token/value and prime position fixed; assign its observed number of positive be signs to every possible subset of the 23 prime positions, all assignments equally weighted.',
  formula: 'total = ordinarySum + 2*sum(positivePrimePositions) - sum(allPrimePositions)',
  results, cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; exact finite combinatorial audit',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'The equality, numeric interpretation and target were noticed after exploration; these conditional frequencies are not a globally corrected significance test. Sign assignments do not randomize token lengths, parser existence or marker-order similarity. This audit does not negate the original equality or prove intended/unintended encoding; no alternative sign assignment is used to generate a password.'
}, null, 2));
