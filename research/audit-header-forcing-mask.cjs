// S72: reproduce the published XOR extraction and separate format from authentication.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, parseEnvelope, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const cache = fs.readFileSync('.gsmg-private/sources/github-issue-108-2026-11-30.json');
const source = JSON.parse(cache), previousClaim = read('research/issue108-decryption-S53.json');
assert.equal(digest(cache), previousClaim.sources.issueCacheSha256);
const rule = source.issue.body.match(/cc\[(\d+):\]\[:(\d+)\]\s*XOR\s*([0-9a-f]{16})/i);
assert.ok(rule);
const offset = Number(rule[1]), length = Number(rule[2]), mask = Buffer.from(rule[3], 'hex');
const binary = fs.readFileSync('.gsmg-private/issue103-S55/cosmic.bin');
const prior = read('research/issue103-construction-S55.json');
assert.equal(digest(binary), prior.decryption.sha256);
assert.ok(offset + length <= binary.length);
const span = binary.subarray(offset, offset + length);
const literal = read('research/nested-blob-claim-S69.json');
assert.equal(digest(span), literal.checks.proposedSpanSha256);
const marker = Buffer.from('Salted__', 'ascii');
const xor = (bytes, key) => Buffer.from(bytes.map((v, i) => v ^ key[i % key.length]));
function headerMask(bytes) { assert.ok(bytes.length >= 8); return xor(bytes.subarray(0, 8), marker); }
assert.ok(mask.equals(headerMask(span)));
const transformed = xor(span, mask), envelope = parseEnvelope(transformed);
assert.ok(xor(transformed, mask).equals(span));
assert.equal(envelope.salt.toString('hex'), literal.claimedFields.saltHex);
assert.equal(envelope.ciphertext.length, literal.claimedFields.ciphertextBytes);
// For arbitrary block-aligned bytes, that mask construction always produces the same header.
let arbitraryFixtureEnvelopes = 0;
for (const fill of [0, 255]) {
  const arbitrary = Buffer.alloc(32, fill), constructed = xor(arbitrary, headerMask(arbitrary));
  assert.ok(constructed.subarray(0, 8).equals(marker));
  assert.equal(parseEnvelope(constructed).ciphertext.length, 16);
  arbitraryFixtureEnvelopes++;
}
const directory = '.gsmg-private/header-mask-S72'; fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(`${directory}/constructed-envelope.bin`, transformed);
console.log(JSON.stringify({ id: 'S72-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: {
    issueUrl: source.issue.html_url, retrievedAt: source.retrievedAt, cacheSha256: digest(cache),
    bodySha256: digest(source.issue.body), priorLiteralCheckArtifactSha256: digest(fs.readFileSync('research/nested-blob-claim-S69.json')) },
  input: { bytes: binary.length, binarySha256: digest(binary), offset, spanBytes: length, spanSha256: digest(span) },
  rule: 'Exactly the published slice; repeat the published eight-byte XOR mask cyclically. No mask, offset or length variants searched.',
  checks: { maskEqualsUniqueFirstEightBytesXorSaltedMarker: true, maskSha256: digest(mask),
    literalInputHasMarkerAtOffset: span.subarray(0, 8).equals(marker), transformedEnvelopeParses: true,
    transformedEnvelopeSha256: envelope.sha256, saltMatchesQuotedCommunityValue: true,
    saltHex: envelope.salt.toString('hex'), ciphertextBytes: envelope.ciphertext.length,
    inverseRestoresExactSpan: true, arbitraryFixtureEnvelopes },
  finding: 'The published transform constructs a valid 1168-byte envelope with the quoted salt, explaining why S69 found no literal header/salt. Its mask is exactly the unique value mapping the first eight source bytes to Salted__. That format match can be constructed for any block-aligned span; neither it nor a salt reported from the same construction independently authenticates a nested layer.',
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; exact XOR extraction and format audit',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'The arithmetic does not reveal how the mask was originally chosen or prove the transform unintended. Known-header masking could be part of a real scheme, but needs independent constraints or authenticated downstream output. The constructed object is not promoted to a canonical target; no password batch, source modification or solution claim.'
}, null, 2));
