// S53: independently check a public claim without accepting its chain interpretation.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { extract } = require('./audit-live-page.cjs');
const { digest, decrypt, assess, loadTargets } = require('./tester.cjs');
const { decodeWif, inspectPlaintext } = require('./key-material.cjs');
const cache = fs.readFileSync('.gsmg-private/sources/github-issue-108-2026-11-30.json');
const issue = JSON.parse(cache), body = issue.issue.body;
const source = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(source), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(source.toString('utf8')), b64 = found.small.raw.toString('base64');
const quoted = body.match(/Fixed blob:\s*([A-Za-z0-9+/=]+)/)[1];
const password = body.match(/Decryption: password ([^,\r\n]+), EVP/)[1];
assert.equal(quoted, b64);
assert.equal(found.small.sha256, loadTargets().find(t => t.name === 'salphaseion').sha256);
const positions = [{ index: 18, claimedBefore: 'R', claimedAfter: 'J' }, { index: 51, claimedBefore: 'k', claimedAfter: 's' }]
  .map(p => ({ ...p, cachedSource: b64[p.index], alreadyAfter: b64[p.index] === p.claimedAfter }));
assert.ok(positions.every(p => p.alreadyAfter));
const plain = decrypt(found.small, Buffer.from(password, 'utf8'), 'md5');
assert.ok(plain); assert.equal(plain.length, 79);
const independent = spawnSync('C:\\Program Files\\Git\\usr\\bin\\openssl.exe',
  ['enc', '-aes-256-cbc', '-d', '-md', 'md5', '-pass', 'env:GSMG_VERIFY_PASSWORD'],
  { input: found.small.raw, env: { ...process.env, GSMG_VERIFY_PASSWORD: password } });
assert.equal(independent.status, 0); assert.ok(independent.stdout.equals(plain));
const chunks = [plain.subarray(0, 32), plain.subarray(32, 64), plain.subarray(64)];
const labels = ['K_C1', 'K_C2', 'E_C'];
const fieldMatches = labels.map((label, i) => {
  const match = body.match(new RegExp(label + '\\s*=\\s*([0-9a-f]+)', 'i'));
  assert.ok(match);
  return { label, bytes: chunks[i].length, quotedHexLength: match[1].length, matches: chunks[i].toString('hex') === match[1] };
});
const wif = body.match(/\b5[1-9A-HJ-NP-Za-km-z]{50}\b/)[0];
const decoded = decodeWif(wif);
const chunkKeyChecks = chunks.slice(0, 2).map(chunk => inspectPlaintext(chunk));
const directory = '.gsmg-private/issue108-S53';
fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(`${directory}/plaintext.bin`, plain);
fs.writeFileSync(`${directory}/verification.json`, JSON.stringify({ password, plaintextBase64: plain.toString('base64'), fieldMatches, opensslByteMatch: true }, null, 2));
console.log(JSON.stringify({ id: 'S53-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: { issueUrl: issue.issue.html_url,
    retrievedAt: issue.retrievedAt, issueCacheSha256: digest(cache), issueBodySha256: digest(body),
    creatorPageUrl: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    creatorPageRetrieved: '2026-11-27; cached verified snapshot reused', creatorPageSha256: digest(source) },
  targetEnvelopeSha256: found.small.sha256, passwordSha256: digest(password),
  parameters: 'Exact public claim password, UTF-8; EVP_BytesToKey MD5, one iteration; AES-256-CBC; strict PKCS#7',
  sourceComparison: { quotedFixedBlobEqualsCachedSource: true, positions,
    scope: 'No edits were required for the cached source. This does not establish historical page bytes or prove no earlier version contained those characters.' },
  result: { paddingValid: true, plaintextBytes: plain.length, plaintextSha256: digest(plain),
    assessment: assess(plain), opensslByteMatch: true, fieldMatches,
    quotedWifChecksumValid: true, quotedWifSecretMatchesFirst32Bytes: decoded.secret.equals(chunks[0]),
    arbitrary32ByteChunkKeyChecks: chunkKeyChecks },
  counts: { exactPasswordNodeDecryptions: 1, independentOpenSSLDecryptions: 1 },
  interpretation: 'The stated MD5 decryption and binary length are reproducible on the unedited current snapshot. The quoted fixed blob already is that snapshot. A WIF encoding of a selected random 32-byte substring is not independent plaintext authentication; neither selected 32-byte chunk matches the prize address in compressed/uncompressed form. No downstream chain is verified here.',
  next: 'Do not call this a confirmed solved stage or infer that modifying ciphertext was necessary. Require an independently authenticated downstream object or prize-key correspondence, not self-derived hashes/encodings of the same binary result.',
  limitations: 'Source issue is a community claim. Valid padding and matching its own reported binary slices do not establish semantic structure or creator intent. All derived plaintext and key-like chunks remain private; no transactions or external messages.'
}, null, 2));
