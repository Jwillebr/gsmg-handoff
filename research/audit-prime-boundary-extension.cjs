// S46: test continuing the established prime grammar across the next field.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { extract } = require('./audit-live-page.cjs');
const { digest, loadTargets } = require('./tester.cjs');
const read = path => JSON.parse(fs.readFileSync(path, 'utf8').replace(/^\uFEFF/, ''));
const source = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const found = extract(source.toString('utf8'));
const prior = read('research/prime-parser-S2.json');
const alignment = read('research/marker-alignment-S3.json');
assert.equal(digest(source), prior.sourceUtf8Sha256);
assert.equal(digest(found.dbbi), prior.dbbiSha256);
assert.equal(found.dbbi.length, 91);
const continuation = found.areas[0].slice(91, 195);
assert.match(continuation, /^[ab]{104}$/);
const decoded = Buffer.from(continuation.match(/.{8}/g).map(s => parseInt(s.replace(/a/g, '0').replace(/b/g, '1'), 2))).toString('ascii');
assert.equal(decoded, 'matrixsumlist');
assert.equal(alignment.markers.length, 24);
assert.equal(alignment.markers[23].kind, 'Y');
function prime(n) {
  if (n < 2) return false;
  for (let d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}
assert.equal(Array.from({ length: 89 }, (_, i) => i + 1).filter(prime).length, 24);
// The appended word contains no e; every appended token must consume one letter.
// No be token can cross the boundary because the appended word starts with a.
assert.equal(continuation[0], 'a');
const results = prior.solutions.map(seed => {
  assert.equal(seed.tokens.join(''), found.dbbi);
  assert.equal(seed.cells, seed.tokens.length);
  seed.tokens.forEach((token, i) => assert.ok(prime(i + 1) ? /^(b|be)$/.test(token) : /^[a-i]$/.test(token)));
  let twentyFourthMarker = null, firstFailure = null;
  for (let i = 0; i < continuation.length; i++) {
    const cell = seed.cells + i + 1, token = continuation[i];
    if (prime(cell) && token !== 'b') {
      firstFailure = { cell, appendedSymbolOneBased: i + 1, compactSourceOffsetZeroBased: 91 + i, token, required: 'b or be' };
      break;
    }
    if (cell === 89) twentyFourthMarker = { cell, appendedSymbolOneBased: i + 1, token, kind: 'B', expectedGridKind: 'Y', matches: false };
  }
  assert.ok(twentyFourthMarker);
  assert.equal(firstFailure.cell, 97);
  return { seedCells: seed.cells, twentyFourthMarker, firstFailure,
    validNonemptyAppendLengths: Array.from({ length: firstFailure.appendedSymbolOneBased - 1 }, (_, i) => i + 1),
    whole104SymbolContinuationParses: false };
});
assert.deepEqual(results.map(r => r.firstFailure.appendedSymbolOneBased), [13, 14]);
console.log(JSON.stringify({ id: 'S46-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sourceSha256: digest(source),
  source: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
  retrieved: '2026-11-27; cached source reused without refetch',
  seedArtifactSha256: digest(fs.readFileSync('research/prime-parser-S2.json')),
  alignmentArtifactSha256: digest(fs.readFileSync('research/marker-alignment-S3.json')),
  dbbiSha256: digest(found.dbbi), continuation: { compactOffsetZeroBased: 91, length: 104, sha256: digest(continuation), decoded },
  hypothesis: 'Continue both lossless DBBI prime-slot parses directly into the adjacent binary word; predict the missing 24th marker as yellow be at prime cell 89.',
  mapping: 'S3 fixed b=blue, be=yellow; one-based prime logical cells, unchanged source order; no substitutions/deletions/restarts',
  results, counts: { seedParses: 2, continuationSymbolsPerSeed: 104, aesPasswords: 0, aesDecryptions: 0 },
  targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })),
  kdf: 'Not applicable: structural experiment only; no ciphertext decryption',
  limitations: 'The grammar permits some extension past symbol 91, so it does not independently fix that boundary. Direct continuation supplies blue rather than yellow and fails before consuming the binary word; mixed encodings, other source objects and other operators remain unresolved.'
}, null, 2));
