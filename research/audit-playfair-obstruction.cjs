// S65: key-independent necessary conditions for unchanged standard Playfair data.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(page.toString('utf8'));
const reference = fs.readFileSync('.gsmg-private/sources/ACA-Playfair.pdf');
assert.equal(reference.subarray(0, 5).toString(), '%PDF-');
function pair(text, square) {
  assert.equal(text.length, 2); assert.notEqual(text[0], text[1]);
  const positions = [...text].map(c => { const i = square.indexOf(c); assert.ok(i >= 0); return [Math.floor(i / 5), i % 5]; });
  const [[r, c], [s, d]] = positions;
  if (r === s) return square[r * 5 + (c + 1) % 5] + square[s * 5 + (d + 1) % 5];
  if (c === d) return square[((r + 1) % 5) * 5 + c] + square[((s + 1) % 5) * 5 + d];
  return square[r * 5 + d] + square[s * 5 + c];
}
const alphabet = 'ABCDEFGHIKLMNOPQRSTUVWXYZ';
for (const [p, c] of [['AB', 'BC'], ['AF', 'FL'], ['AG', 'BF'], ['EA', 'AB'], ['VA', 'AF']]) assert.equal(pair(p, alphabet), c);
const workedSquare = 'LOGARITHMBCDEFKNPQSUVWXYZ';
assert.equal(workedSquare.length, 25); assert.equal(new Set(workedSquare).size, 25);
const prepared = 'COMEQUICKLYWENEXEDHELP';
const worked = prepared.match(/.{2}/g).map(p => pair(p, workedSquare)).join('');
assert.equal(worked, 'DLHFSNCNCRZXCQQGFEEQON');
const outputs = new Set();
for (const a of alphabet) for (const b of alphabet) {
  if (a === b) continue;
  const out = pair(a + b, alphabet); assert.notEqual(out[0], out[1]); outputs.add(out);
}
assert.equal(outputs.size, 600);
const results = ['dbbi', 'faed'].map(name => {
  const text = found[name].toUpperCase(), pairs = text.match(/.{2}/g) || [];
  const doubles = pairs.flatMap((p, i) => p[0] === p[1] ? [{ pairIndexZeroBased: i, sourceOffsetZeroBased: 2 * i, symbol: p[0] }] : []);
  return { name, sourceSymbols: text.length, sourceSha256: digest(found[name]), completePairs: pairs.length,
    unpairedFinalSymbols: text.length % 2, identicalCipherPairs: doubles.length,
    firstIdenticalCipherPair: doubles[0] || null,
    allKeySquaresExcludedUnderModel: text.length % 2 !== 0 || doubles.length > 0 };
});
assert.ok(results.every(r => r.allKeySquaresExcludedUnderModel));
assert.equal(results.find(r => r.name === 'faed').firstIdenticalCipherPair.pairIndexZeroBased, 2);
console.log(JSON.stringify({ id: 'S65-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: {
    creatorPageUrl: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    creatorPageRetrieved: '2026-11-27; verified cached snapshot reused', creatorPageSha256: digest(page),
    definitionUrl: 'https://www.cryptogram.org/downloads/aca.info/ciphers/Playfair.pdf',
    definitionRetrieved: '2026-12-03 UTC', definitionPdfSha256: digest(reference) },
  motivation: 'The shared 5x5-square/key lead warrants checking the standard digraph square model before trying keys. No creator source explicitly names Playfair.',
  model: 'Standard single-square 5x5 Playfair, original full streams grouped into consecutive pairs from index zero; no insertion, deletion, reversal or relabeling of ciphertext.',
  proof: 'Same-row/column shifts preserve distinct coordinates; rectangle substitution also preserves distinctness. Thus a prepared unequal plaintext pair cannot encrypt to an identical-letter pair, for any relabeling of the 25 square positions.',
  implementationChecks: { handDerivedRuleAndWrapFixtures: 5, allElevenAcaWorkedPairsMatch: true,
    distinctCoordinatePairs: 600, distinctCipherPairs: outputs.size, identicalOutputPairs: 0 },
  results, cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; key-independent digraph obstruction',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Exclusion applies to standard single-square Playfair with unchanged framing. It does not cover arbitrary preprocessing, nonstandard double-letter handling, multi-square variants or other square ciphers. No key permutation or decryption output is searched/published.'
}, null, 2));
