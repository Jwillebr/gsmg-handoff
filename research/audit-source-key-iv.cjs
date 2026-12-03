// S73: one size-based interpretation of the two source Base64 fragments.
const fs = require('node:fs'), crypto = require('node:crypto'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { digest, parseEnvelope, loadTargets, assess } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const { inspectPlaintext } = require('./key-material.cjs');
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(page.toString('utf8'));
const parts = found.areas[0].match(/(U2FsdGVk[A-Za-z0-9+/=]{56})([ab]{40})([A-Za-z0-9+/=]{64})shabefanstoo$/);
assert.ok(parts);
const target = parseEnvelope(Buffer.from(parts[1], 'base64')), material = Buffer.from(parts[3], 'base64');
assert.equal(target.raw.length, 48); assert.equal(target.ciphertext.length, 32); assert.equal(material.length, 48);
assert.ok(target.raw.equals(found.small.raw.subarray(0, 48)));
const key = material.subarray(0, 32), iv = material.subarray(32);
function direct(ciphertext, key, iv) {
  const d = crypto.createDecipheriv('aes-256-cbc', key, iv);
  try { return Buffer.concat([d.update(ciphertext), d.final()]); } catch { return null; }
}
const openssl = 'C:\\Program Files\\Git\\usr\\bin\\openssl.exe';
// An independently encrypted aligned fixture checks direct material and strict full-block padding.
const fixtureKey = Buffer.from(Array.from({ length: 32 }, (_, i) => i)), fixtureIv = Buffer.from(Array.from({ length: 16 }, (_, i) => i));
const fixtureText = Buffer.from('0123456789abcdef');
const enc = spawnSync(openssl, ['enc', '-aes-256-cbc', '-e', '-nosalt', '-K', fixtureKey.toString('hex'), '-iv', fixtureIv.toString('hex')], { input: fixtureText });
assert.equal(enc.status, 0); assert.equal(enc.stdout.length, 32);
assert.ok(direct(enc.stdout, fixtureKey, fixtureIv).equals(fixtureText));
const damaged = Buffer.from(enc.stdout); damaged[15] ^= 1; // Final padding byte becomes 0x11.
assert.equal(direct(damaged, fixtureKey, fixtureIv), null);
const plain = direct(target.ciphertext, key, iv);
const cli = spawnSync(openssl, ['enc', '-aes-256-cbc', '-d', '-nosalt', '-K', key.toString('hex'), '-iv', iv.toString('hex')], { input: target.ciphertext });
if (plain === null) { assert.notEqual(cli.status, 0); assert.ok(cli.stderr.toString().includes('bad decrypt')); }
else { assert.equal(cli.status, 0); assert.ok(cli.stdout.equals(plain)); }
const directory = '.gsmg-private/source-key-iv-S73'; fs.mkdirSync(directory, { recursive: true });
let candidate = null;
if (plain !== null) {
  fs.writeFileSync(`${directory}/plaintext.bin`, plain);
  candidate = { plaintextBytes: plain.length, plaintextSha256: digest(plain), assessment: assess(plain), keyInspection: inspectPlaintext(plain) };
}
console.log(JSON.stringify({ id: 'S73-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), source: {
    pageUrl: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    retrieved: '2026-11-27; verified cached source reused', sha256: digest(page) },
  motivation: 'The binary enter delimiter separates two 64-character Base64 fragments. The first is a complete short salted envelope; the second has exactly 48 raw bytes, the combined length of a 32-byte AES256 key and 16-byte IV. This size fit motivates one conditional interpretation, not creator authentication.',
  model: 'First fragment is the 48-byte short envelope; second fragment is direct key||IV, first 32 then last 16 bytes. AES-256-CBC and strict PKCS7 on the short 32-byte ciphertext. No KDF, hash, key/IV reversal or extra decryption layout.',
  input: { shortEnvelopeSha256: target.sha256, shortCiphertextBytes: target.ciphertext.length,
    secondFragmentBytes: material.length, secondFragmentSha256: digest(material), headerSaltUsedForDerivation: false },
  controls: { independentOpenSslEncryptionFixturePassed: true, deliberatelyInvalidFullBlockPaddingRejected: true },
  result: { paddingValid: plain !== null, opensslAgrees: true, candidate },
  counts: { sourceNodeDecryptions: 1, sourceOpenSslDecryptions: 1, fixtureOpenSslEncryptions: 1, fixtureNodeDecryptions: 2,
    sourceLayoutsOrVariants: 1 },
  cryptography: { passwords: 0, KDF: 'None; exact source material split as key||IV',
    originalTargets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'The header salt is unused in this hypothesis. No source explicitly identifies the second fragment as key material. Failure excludes this precise direct layout, not every interpretation of the fragments. All possible plaintext remains private; no source bytes changed or raw key/IV values published.'
}, null, 2));
