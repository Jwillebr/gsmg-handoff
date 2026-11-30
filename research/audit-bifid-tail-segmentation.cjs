// S47: jointly test S4's observed tail boundary and S5's fixed Bifid header.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { extract } = require('./audit-live-page.cjs');
const { digest, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const source = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
const { faed } = extract(source.toString('utf8'));
const baseline = read('research/bifid-prefix-S5.json');
const tail = read('research/faed-tail-S4.json');
assert.equal(digest(source), baseline.sourceUtf8Sha256);
assert.equal(digest(faed), baseline.faedSha256);
assert.equal(digest(faed), tail.faedSha256);
const key = baseline.keySquare;
function coords(text, square) {
  return [...text.toUpperCase()].map(c => {
    const i = square.indexOf(c); assert.ok(i >= 0);
    return [Math.floor(i / 5), i % 5];
  });
}
function decipher(text, square) {
  const c = coords(text, square).flat(), n = text.length;
  return Array.from({ length: n }, (_, i) => square[c[i] * 5 + c[n + i]]).join('');
}
function encipher(text, square) {
  const pairs = coords(text, square), c = [...pairs.map(p => p[0]), ...pairs.map(p => p[1])];
  return Array.from({ length: text.length }, (_, i) => square[c[2 * i] * 5 + c[2 * i + 1]]).join('');
}
const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
assert.equal(decipher('BA', alphabet), 'AF');
assert.equal(encipher('AF', alphabet), 'BA');
const split = tail.observed.startIndexZeroBased;
assert.equal(split, 538);
assert.equal(digest(faed.slice(split)), tail.observed.suffixSha256);
const models = [{ name: 'S5-control-whole-570', chunks: [faed] },
  { name: 'S4-boundary-independent-538-and-32', chunks: [faed.slice(0, split), faed.slice(split)] }];
const directory = '.gsmg-private/bifid-tail-S47';
fs.mkdirSync(directory, { recursive: true });
const results = models.map(model => {
  const parts = model.chunks.map(c => decipher(c, key));
  parts.forEach((p, i) => assert.equal(encipher(p, key), model.chunks[i].toUpperCase()));
  const decoded = parts.join('');
  fs.writeFileSync(`${directory}/${model.name}.txt`, decoded);
  let commonPrefix = 0;
  while (commonPrefix < 7 && decoded[commonPrefix] === baseline.reproducedPrefix[commonPrefix]) commonPrefix++;
  return { name: model.name, periods: model.chunks.map(c => c.length),
    decodedSha256: digest(decoded), firstSevenSha256: digest(decoded.slice(0, 7)),
    preservesBtcseedHeader: decoded.startsWith('BTCSEED'), matchingLeadingHeaderLetters: commonPrefix,
    inverseReencodesToSource: true };
});
assert.equal(results[0].decodedSha256, baseline.decodedSha256);
assert.equal(results[0].preservesBtcseedHeader, true);
console.log(JSON.stringify({ id: 'S47-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sourceSha256: digest(source), faedSha256: digest(faed),
  source: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
  retrieved: '2026-11-27; cached verified source reused',
  baselineArtifactSha256: digest(fs.readFileSync('research/bifid-prefix-S5.json')),
  boundaryArtifactSha256: digest(fs.readFileSync('research/faed-tail-S4.json')),
  keySquare: key,
  prediction: 'If the statistical 538/32 boundary separates independently Bifid-encoded fields under the established square while retaining the proposed BTCSEED header, that header should survive the two-field decoding.',
  scope: 'Exactly two fixed segmentations: previous whole-message control and the independently observed S4 boundary. No period, key, offset or alphabet search.',
  results, cryptography: { newPasswords: 0, aesDecryptions: 0, KDF: 'Not applicable; classical transform and round-trip checks only',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Neither statistical boundary nor BTCSEED is a verified solved layer. Losing a header rejects their specific joint interpretation, not Bifid generally or every role of the tail. Round trips check transform consistency, not semantic truth. Derived outputs remain private.'
}, null, 2));
