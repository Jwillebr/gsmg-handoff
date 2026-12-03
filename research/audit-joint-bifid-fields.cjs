// S67: one fixed joint-field recoding; unlike S24/S39, use both alternating channels.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const { inspectPlaintext } = require('./key-material.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const prior = read('research/bifid-prefix-S5.json'), key = prior.keySquare;
const decoded = fs.readFileSync('.gsmg-private/bifid-S5/decoded.txt', 'utf8');
assert.equal(digest(decoded), prior.decodedSha256);
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), prior.sourceUtf8Sha256);
const { faed } = extract(page.toString('utf8'));
assert.equal(digest(faed), prior.faedSha256);
const ascii = read('research/ascii127-context-S37.json');
function pack(evenIndex, oddIndex) {
  const r = Math.floor(evenIndex / 5), c = evenIndex % 5;
  assert.ok(r >= 0 && c >= 0 && r <= 1 && c <= 1 && oddIndex >= 0 && oddIndex < 25);
  return ((2 * r + c) << 5) | oddIndex;
}
assert.equal(pack(0, 0), 0); assert.equal(pack(1, 1), 33); assert.equal(pack(6, 24), 120);
const bytes = Buffer.from(Array.from({ length: 285 }, (_, i) =>
  pack(key.indexOf(decoded[2 * i]), key.indexOf(decoded[2 * i + 1]))));
const sourceIndices = [...faed.toUpperCase()].map(c => key.indexOf(c));
// Derive directly from paired original FAED halves, without using transformed letters.
const direct = Buffer.from(Array.from({ length: 285 }, (_, i) => {
  const a = sourceIndices[i], b = sourceIndices[285 + i];
  return ((2 * Math.floor(a / 5) + Math.floor(b / 5)) << 5) | (5 * (a % 5) + b % 5);
}));
assert.ok(bytes.equals(direct));
const firstHalf = [], secondHalf = [];
for (const byte of bytes) {
  const high = byte >> 5, low = byte & 31;
  firstHalf.push(key[5 * (high >> 1) + Math.floor(low / 5)]);
  secondHalf.push(key[5 * (high & 1) + low % 5]);
}
assert.equal(firstHalf.join('') + secondHalf.join(''), faed.toUpperCase());
const counts = { graphicAscii: 0, allowedTabLfCr: 0, otherBelow32: 0, del127: 0, above127: 0 };
for (const byte of bytes) {
  if (byte >= 32 && byte <= 126) counts.graphicAscii++;
  else if ([9, 10, 13].includes(byte)) counts.allowedTabLfCr++;
  else if (byte < 32) counts.otherBelow32++;
  else if (byte === 127) counts.del127++;
  else counts.above127++;
}
const directory = '.gsmg-private/joint-bifid-S67'; fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(`${directory}/payload.bin`, bytes);
console.log(JSON.stringify({ id: 'S67-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: {
    pageUrl: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    pageRetrieved: '2026-11-27; cached verified snapshot reused', pageSha256: digest(page), faedSha256: digest(faed),
    bifidArtifactSha256: digest(fs.readFileSync('research/bifid-prefix-S5.json')), bifidOutputSha256: digest(decoded),
    asciiContextArtifactSha256: digest(fs.readFileSync('research/ascii127-context-S37.json')),
    asciiDefinition: ascii.sources.rfcUrl, asciiReferenceRetrieved: ascii.sources.rfcRetrieved,
    asciiReferenceSha256: ascii.sources.rfcSnapshotSha256 },
  motivation: 'S5 has alternating four-state and 25-state channels; their minimal fixed-width fields are two and five bits. The attributed ASCII-127 context motivates one explicit seven-bit direct-text prediction, using both channels rather than S39 even-channel-only framing.',
  model: 'Each existing even/odd output pair becomes one value: even-square row/column bits form the high two bits in S24 order; the odd square position 0..24 forms the low five bits. Fixed key, full 570 symbols, 285 values; no swaps, offsets, inversions, prefix removal or alternate mappings.',
  controls: { handDerivedFieldFixtures: 3, independentlyDerivedFromOriginalHalvesMatches: true, fullInverseRestoresOriginalFaed: true },
  result: { bytes: bytes.length, payloadSha256: digest(bytes), counts,
    allowedAsciiFraction: (counts.graphicAscii + counts.allowedTabLfCr) / bytes.length,
    keyInspection: inspectPlaintext(bytes), maximumPossibleCode: 120,
    structurallyCannotProduceDel127: true, sevenBitUtf8IsAutomaticNotEvidenceOfText: true },
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; fixed direct-text representation hypothesis',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'The field order and direct-text use are hypotheses, not instructions stated by the creator. A reversible recoding adds no information and does not authenticate the Bifid reading. Controls cannot be dropped to improve text. Encrypted/intermediate binary data is not excluded; no password variant is generated and derived bytes remain private.'
}, null, 2));
