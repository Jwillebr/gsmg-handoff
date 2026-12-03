// S76: dependency audit of the existing whole-period Bifid model, not a new key search.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { extract } = require('./audit-live-page.cjs');
const { digest, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const { faed } = extract(page.toString('utf8'));
const baseline = read('research/bifid-prefix-S5.json');
const tail = read('research/faed-tail-S4.json');
assert.equal(digest(page), baseline.sourceUtf8Sha256);
assert.equal(digest(faed), baseline.faedSha256);
assert.equal(digest(faed), tail.faedSha256);
const square = baseline.keySquare, n = faed.length, split = tail.observed.startIndexZeroBased;
assert.equal(n, 570); assert.equal(split, 538);
function decode(text, key = square) {
  const coords = [...text.toUpperCase()].flatMap(c => {
    const p = key.indexOf(c); assert.ok(p >= 0);
    return [Math.floor(p / 5), p % 5];
  });
  return Array.from({ length: text.length }, (_, i) => key[5 * coords[i] + coords[text.length + i]]).join('');
}
assert.equal(decode('BA', 'ABCDEFGHIKLMNOPQRSTUVWXYZ'), 'AF');
const decoded = decode(faed);
assert.equal(digest(decoded), baseline.decodedSha256);
// Output i takes coordinate i and coordinate n+i from the flattened source.
const dependencies = Array.from({ length: n }, (_, i) => [Math.floor(i / 2), Math.floor((n + i) / 2)]);
const headerInputs = [...new Set(dependencies.slice(0, 7).flat())].sort((a,b) => a-b);
const affected = dependencies.flatMap((d,i) => d.some(j => j >= split) ? [i] : []);
assert.deepEqual(headerInputs, [0,1,2,3,285,286,287,288]);
assert.deepEqual(affected, Array.from({ length: 64 }, (_, i) => 506 + i));
assert.ok(dependencies.every(d => d[0] < split)); // tail affects only output column coordinates
const changedUnion = new Set();
let substitutions = 0, omittedLetterInsertions = 0;
for (let j = split; j < n; j++) {
  for (const replacement of 'abcdefghi') {
    if (replacement === faed[j]) continue;
    const candidate = decode(faed.slice(0,j) + replacement + faed.slice(j+1));
    const changed = [...candidate].flatMap((c,i) => c !== decoded[i] ? [i] : []);
    assert.ok(changed.length >= 1 && changed.length <= 2);
    assert.ok(changed.every(i => dependencies[i].includes(j) && i >= 506));
    assert.equal(candidate.slice(0,7), decoded.slice(0,7));
    changed.forEach(i => changedUnion.add(i));
    substitutions++;
    if ('eg'.includes(replacement)) omittedLetterInsertions++;
  }
}
assert.deepEqual([...changedUnion].sort((a,b) => a-b), affected);
assert.equal(substitutions, 256); assert.equal(omittedLetterInsertions, 64);
const omittedCoordinatePairs = [...'EG'].map(c => {
  const p = square.indexOf(c); return { sourceLetter: c.toLowerCase(), row: Math.floor(p/5), column: p%5 };
});
console.log(JSON.stringify({
  id: 'S76-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sourceSha256: digest(page), faedSha256: digest(faed),
  source: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
  retrieved: '2026-11-27; verified cache reused without requests',
  baselineArtifactSha256: digest(fs.readFileSync('research/bifid-prefix-S5.json')),
  tailArtifactSha256: digest(fs.readFileSync('research/faed-tail-S4.json')),
  hypothesis: 'The observed e/g-free tail might be algebraically forced by the noticed BTCSEED prefix under the existing S5 whole-period transform.',
  model: { square, period: n, sourceTailStartZeroBased: split, sourceTailLength: n-split,
    dependencyFormula: 'output i uses source floor(i/2) row-or-column and source floor((570+i)/2) row-or-column; parity selects the coordinate',
    headerSourceIndicesZeroBased: headerInputs,
    tailAffectedOutputRangeZeroBasedInclusive: [506,569], tailAffectedOutputCount: affected.length,
    tailChangesOnlyOutputColumnCoordinates: true, omittedCoordinatePairs,
    missingPairsApplyTo: 'consecutive output column-coordinate pairs (506,507), (508,509), ..., (568,569)' },
  checks: { handDerivedFixture: true, baselineDecodedHashMatches: true,
    exhaustiveSingleTailSymbolSubstitutions: substitutions,
    headerPreservedInEverySubstitution: true,
    eOrGInsertionsBreakingTailRestrictionWhilePreservingHeader: omittedLetterInsertions,
    unionOfEmpiricalChangedOutputIndicesMatchesAnalyticDependencies: true },
  result: 'The prefix does not force the e/g-free tail. The tail restriction localizes to 32 consecutive column-coordinate pairs in the last 64 decoded symbols, not a separately decoded 32-symbol plaintext field.',
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'none; dependency tracing and classical-transform perturbations only',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Disjoint deterministic dependencies do not establish statistical independence under the count-preserving S4 null, global significance, intended Bifid, or plaintext. No changed source, alternative key/period or candidate output is saved or used as a password. Existing private plaintext is not published.'
}, null, 2));
