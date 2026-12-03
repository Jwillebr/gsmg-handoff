// S70: exact joint audit under one conditional null; do not multiply unrelated nulls.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const parser = read('research/prime-parser-S2.json'), alignment = read('research/marker-alignment-S3.json');
const sums = read('research/prime-sum-collision-S59.json');
const seed = parser.solutions.find(s => s.cells === 84), old = sums.results.find(s => s.parsedCells === 84);
assert.ok(seed && old); assert.equal(seed.beMarkers, 7); assert.equal(seed.markers.length, 23);
assert.equal(alignment.markerWord.length, 24); assert.equal(alignment.observed.matches, 22);
const weights = seed.markers.map(m => m.position), primeSum = weights.reduce((a, b) => a + b, 0);
const model = alignment.numericModels.find(m => m.cells === 84);
assert.equal(model.ordinarySum, old.ordinarySum); assert.equal(primeSum, old.unsignedPrimeSum);
const mask = word => word.reduce((m, c, i) => m | (c === 'Y' ? 1 << i : 0), 0);
const popcount = n => { let count = 0; for (; n; n &= n - 1) count++; return count; };
const withinOne = n => n === 0 || (n & (n - 1)) === 0;
assert.ok(withinOne(0)); assert.ok(withinOne(0b101 ^ 0b111)); assert.ok(!withinOne(0b000 ^ 0b101));
const patterns = new Set();
for (let omit = 0; omit < 24; omit++) for (const reverse of [false, true]) for (const swap of [false, true]) {
  const word = [...alignment.markerWord].filter((_, i) => i !== omit);
  if (reverse) word.reverse();
  patterns.add(mask(swap ? word.map(c => c === 'Y' ? 'B' : 'Y') : word));
}
const patternList = [...patterns], near = new Set();
for (const m of patterns) {
  if (popcount(m) === 7) near.add(m);
  for (let bit = 0; bit < 23; bit++) { const x = m ^ (1 << bit); if (popcount(x) === 7) near.add(x); }
}
const observed = seed.markers.reduce((m, marker, i) => m | (marker.token === 'be' ? 1 << i : 0), 0);
let total = 0, aligned = 0, sumMatches = 0, joint = 0, observedIsJoint = false;
function visit(start, left, m, positiveSum) {
  if (!left) {
    total++;
    const a = patternList.some(p => withinOne(m ^ p));
    assert.equal(a, near.has(m));
    const s = model.ordinarySum + 2 * positiveSum - primeSum === alignment.gridOneBits;
    if (a) aligned++; if (s) sumMatches++;
    if (a && s) { joint++; if (m === observed) observedIsJoint = true; }
    return;
  }
  for (let i = start; i <= weights.length - left; i++) visit(i + 1, left - 1, m | (1 << i), positiveSum + weights[i]);
}
visit(0, 7, 0, 0);
assert.equal(total, old.totalSignAssignments); assert.equal(sumMatches, old.assignmentsMatchingGridTotal);
assert.equal(aligned, near.size); assert.ok(observedIsJoint);
const jointFraction = joint / total, product = (aligned / total) * (sumMatches / total);
console.log(JSON.stringify({ id: 'S70-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), inputs: {
    parserArtifactSha256: digest(fs.readFileSync('research/prime-parser-S2.json')),
    alignmentArtifactSha256: digest(fs.readFileSync('research/marker-alignment-S3.json')),
    sumArtifactSha256: digest(fs.readFileSync('research/prime-sum-collision-S59.json')),
    dbbiSha256: parser.dbbiSha256, gridImageSha256: alignment.gridImageSha256 },
  hypothesis: 'The approximate marker alignment and total-101 observations may be counted as independent evidence or may uniquely constrain the observed assignment within one fixed null.',
  null: 'Conditional on the 84-cell parse, fixed ordinary values/prime positions and seven positive markers, enumerate all 23-choose-7 assignments. Hold the original grid fixed.',
  alignmentEvent: { threshold: 22, comparedMarkers: 23, nominalChoices: 96, uniqueTargetMasks: patterns.size,
    family: 'Exactly S3: omit one of 24 grid markers; either direction; either color assignment; retain best alignment score' },
  counts: { total, alignmentAtLeastObserved: aligned, sumEquals101: sumMatches, joint,
    alignmentOnly: aligned - joint, sumOnly: sumMatches - joint, neither: total - aligned - sumMatches + joint },
  probabilitiesConditionalOnThisNull: { alignment: aligned / total, sum: sumMatches / total, joint: jointFraction,
    productOfMarginals: product, jointToMarginalProductRatio: jointFraction / product,
    sumGivenAlignment: joint / aligned, exactlyIndependentUnderThisFiniteNull: joint * total === aligned * sumMatches },
  checks: { completeEnumerationMatchesS59PopulationAndSumCounts: true,
    directScoreAndHammingNeighborhoodAgreeForEveryAssignment: true, observedAssignmentSatisfiesJoint: observedIsJoint,
    observedIsSoleJointAssignment: observedIsJoint && joint === 1 },
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; exact joint conditional-count audit',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'The two original audits used different nulls; this is a new common conditional population, not permission to multiply their reported frequencies. Mapping, statistics, target, parse and family were selected after exploration. Even a unique joint assignment is not a globally corrected significance result, encoding explanation or solved stage. No alternative assignment, source repair or password is generated.'
}, null, 2));
