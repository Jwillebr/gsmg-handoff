// S60: necessary-condition test for a specific additive matrix-number model.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { extract } = require('./audit-live-page.cjs');
const { digest, loadTargets } = require('./tester.cjs');
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(page.toString('utf8'));
const reference = fs.readFileSync('.gsmg-private/sources/ACA-NihilistSubstitution.pdf');
assert.ok(reference.subarray(0, 5).equals(Buffer.from('%PDF-')));
const coordinates = Array.from({ length: 25 }, (_, i) => 10 * (1 + Math.floor(i / 5)) + 1 + i % 5);
const allowed = new Set(coordinates.flatMap(a => coordinates.map(b => (a + b) % 100)));
assert.equal(coordinates.length, 25); assert.equal(allowed.size, 81);
assert.ok([...allowed].every(n => n % 10 !== 1));
const square = 'SIMPLEABCDFGHKNOQRTUVWXYZ';
assert.equal(square.length, 25); assert.equal(new Set(square).size, 25);
function encode(text, key) {
  const coordinate = c => { const i = square.indexOf(c); assert.ok(i >= 0); return coordinates[i]; };
  return [...text].map((c, i) => ((coordinate(c) + coordinate(key[i % key.length])) % 100).toString().padStart(2, '0')).join('');
}
const worked = encode('THEEARLYBIRD', 'EASY');
assert.equal(worked, '655532754365260844345479');
assert.ok(worked.match(/.{2}/g).every(p => allowed.has(Number(p))));
const results = ['dbbi', 'faed'].map(name => {
  const digits = [...found[name]].map(c => c.charCodeAt(0) - 96).join('');
  const pairs = digits.match(/.{2}/g) || [];
  const violations = pairs.flatMap((p, i) => allowed.has(Number(p)) ? [] : [{ pairIndexZeroBased: i, digitOffsetZeroBased: 2 * i, value: Number(p) }]);
  return { name, sourceSymbols: found[name].length, sourceSha256: digest(found[name]),
    digitMapping: 'Literal alphabetical a-i=1-9, preserving original order', completePairs: pairs.length,
    unpairedFinalDigits: digits.length % 2, forbiddenPairCount: violations.length,
    firstForbiddenPair: violations[0] || null, allKeySquaresAndPeriodsExcludedUnderModel: digits.length % 2 !== 0 || violations.length > 0 };
});
assert.ok(results.every(r => r.allKeySquaresAndPeriodsExcludedUnderModel));
assert.equal(results.find(r => r.name === 'faed').firstForbiddenPair.value, 61);
console.log(JSON.stringify({ id: 'S60-2026-12-02', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: {
    creatorPageUrl: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    creatorPageRetrieved: '2026-11-27; verified cache reused', creatorPageSha256: digest(page),
    definitionUrl: 'https://www.cryptogram.org/downloads/aca.info/ciphers/NihilistSubstitution.pdf',
    definitionRetrieved: '2026-12-02', definitionPdfSha256: digest(reference) },
  motivation: 'The literal matrixsumlist clue and existing numerical-letter fields motivate checking a specific square-coordinate addition model before any key search; they do not identify this cipher as intended.',
  model: 'ACA Nihilist substitution: one-based 5x5 row/column coordinates for both plaintext and repeating-key letters; add the two decimal coordinate numbers; write the sum modulo 100 as exactly two digits. No preprocessing or label permutation.',
  obstruction: 'Column digits are each 1..5, so their sum is 2..10 and the ciphertext ones digit cannot be 1. Key-square contents and key period cannot remove this necessary condition.',
  coordinateValues: coordinates, allowedCipherValues: [...allowed].sort((a, b) => a - b),
  positiveFixture: { referencePlaintext: 'THEEARLYBIRD', referenceKey: 'EASY', matchesAllTwelvePublishedPairs: true },
  results, counts: { sourceStreams: 2, squareOrPeriodKeysSearched: 0 },
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; necessary-condition cipher-family audit',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Exclusion applies only to the stated standard two-digit wrapped model and literal source digit mapping. It does not exclude arbitrary transpositions, offsets, inserted zeros, relabelings or other additive ciphers, none of which were tested or justified. No source modification or solution claim.'
}, null, 2));
