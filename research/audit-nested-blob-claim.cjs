// S69: test only a literal nested-envelope reading of a specific public claim.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets, parseEnvelope } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const cache = fs.readFileSync('.gsmg-private/sources/github-issue-88-2026-12-03.json');
const source = JSON.parse(cache), body = source.issue.body;
const offset = Number(body.match(/cc\[(\d+):\]/)[1]);
const claim = body.match(/salt=([0-9a-f]{16}), CT=(\d+)B/i);
assert.ok(claim); const salt = Buffer.from(claim[1], 'hex'), ciphertextBytes = Number(claim[2]);
const prior = read('research/issue103-construction-S55.json');
const bytes = fs.readFileSync('.gsmg-private/issue103-S55/cosmic.bin');
assert.equal(digest(bytes), prior.decryption.sha256); assert.equal(bytes.length, 1327);
assert.ok(body.includes('4f7a1e4e'));
const marker = Buffer.from('Salted__', 'ascii');
function offsets(data, pattern) {
  const result = []; let start = 0;
  while (start <= data.length - pattern.length) {
    const index = data.indexOf(pattern, start); if (index < 0) break;
    result.push(index); start = index + 1;
  }
  return result;
}
const genuine = loadTargets().find(t => t.name === 'cosmic');
assert.equal(offsets(genuine.raw, marker)[0], 0);
assert.equal(offsets(genuine.raw, genuine.salt)[0], 8);
assert.equal(parseEnvelope(genuine.raw).sha256, genuine.sha256);
const markerOffsets = offsets(bytes, marker), saltOffsets = offsets(bytes, salt);
assert.equal(markerOffsets.length > 0, bytes.toString('hex').includes(marker.toString('hex')));
assert.equal(saltOffsets.length > 0, bytes.toString('hex').includes(salt.toString('hex')));
const envelopeBytes = 16 + ciphertextBytes, end = offset + envelopeBytes;
assert.ok(end <= bytes.length);
const proposed = bytes.subarray(offset, end);
let literalEnvelopeValid = false;
try { parseEnvelope(proposed); literalEnvelopeValid = true; } catch {}
const fixedHeaderMatches = proposed.subarray(0, 8).equals(marker);
const fixedSaltMatches = proposed.subarray(8, 16).equals(salt);
console.log(JSON.stringify({ id: 'S69-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), source: { issueUrl: source.issue.html_url,
    retrievedAt: source.retrievedAt, issueCacheSha256: digest(cache), bodySha256: digest(body) },
  input: { bytes: bytes.length, sha256: digest(bytes), priorArtifactSha256: digest(fs.readFileSync('research/issue103-construction-S55.json')) },
  hypothesis: 'The reproduced 4f7a1e4e Cosmic binary contains a literal OpenSSL Salted__ envelope at the issue-described cc offset, with the quoted salt and ciphertext length.',
  claimedFields: { offset, saltHex: salt.toString('hex'), ciphertextBytes, inferredEnvelopeBytes: envelopeBytes },
  checks: { literalSaltedMarkerOffsets: markerOffsets, literalQuotedSaltOffsets: saltOffsets,
    fixedHeaderMatches, fixedSaltMatches, proposedSpanFitsFile: true, proposedSpanEndExclusive: end,
    bytesLeftAfterSpan: bytes.length - end, proposedSpanSha256: digest(proposed), literalEnvelopeValid,
    genuineTargetHeaderAndSaltControlsPass: true, byteAndHexSearchAgreement: true },
  interpretation: 'Neither the literal Salted__ marker nor the quoted salt appears anywhere in this exact reproduced binary. The claimed-size span fits numerically but is not a literal OpenSSL envelope under this hypothesis. The issue calls the object a hidden blob without explicitly specifying such a header, and does not provide an unambiguous independently hashed cc file or extraction transform. Those distinctions matter before testing a purported nested object.',
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; exact marker/salt and framing check',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'This tests only a literal nested OpenSSL interpretation in the cached S55 binary. It does not prove absence of raw unsalted ciphertext, obfuscated data, a different cc artifact, or another extraction transform. No inferred header/salt was inserted and no nested password search was started.'
}, null, 2));
