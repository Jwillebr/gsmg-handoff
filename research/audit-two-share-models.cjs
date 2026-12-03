// S68: two explicit conditional reconstructions of the published component bytes.
const fs = require('node:fs'), crypto = require('node:crypto'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { digest, loadTargets } = require('./tester.cjs');
const { addressForSecret, PUZZLE_ADDRESS } = require('./key-material.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const construction = read('research/issue103-construction-S55.json');
const proof = read('research/issue121-signatures-S66.json');
const bytes = fs.readFileSync('.gsmg-private/issue103-S55/base38.bin');
assert.equal(digest(bytes), construction.construction.outputSha256); assert.equal(bytes.length, 68);
const a = bytes.subarray(0, 32), b = bytes.subarray(32, 64);
for (let i = 0; i < 2; i++) {
  assert.ok(proof.results[i].opensslExactMessageSignatureValid);
  assert.equal(addressForSecret(i ? b : a, true), proof.results[i].claimedAddress);
}
const N = BigInt('0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141');
const scalar = b => BigInt('0x' + b.toString('hex'));
const encode = n => Buffer.from(n.toString(16).padStart(64, '0'), 'hex');
const xor = (a, b) => Buffer.from(a.map((v, i) => v ^ b[i]));
const sum = (a, b) => encode((scalar(a) + scalar(b)) % N);
assert.ok(xor(encode(1n), encode(3n)).equals(encode(2n)));
assert.ok(sum(encode(1n), encode(3n)).equals(encode(4n)));
assert.ok(sum(encode(N - 1n), encode(2n)).equals(encode(1n)));
const candidates = [{ name: 'xor-of-two-32-byte-components', secret: xor(a, b) },
  { name: 'scalar-sum-mod-secp256k1-order', secret: sum(a, b) }];
const directory = '.gsmg-private/share-models-S68'; fs.mkdirSync(directory, { recursive: true });
const results = candidates.map(({ name, secret }) => {
  assert.ok(scalar(secret) > 0n && scalar(secret) < N);
  const ec = crypto.createECDH('secp256k1'); ec.setPrivateKey(secret);
  const nativePub = ec.getPublicKey(null, 'uncompressed');
  // SEC1 private-key container is local only; OpenSSL derives a public key, never signs.
  const der = Buffer.concat([Buffer.from('302e0201010420', 'hex'), secret, Buffer.from('a00706052b8104000a', 'hex')]);
  const file = `${directory}/${name}.der`; fs.writeFileSync(file, der);
  const external = spawnSync('C:\\Program Files\\Git\\usr\\bin\\openssl.exe',
    ['pkey', '-inform', 'DER', '-in', file, '-pubout', '-outform', 'DER']);
  assert.equal(external.status, 0);
  const jwk = crypto.createPublicKey({ key: external.stdout, format: 'der', type: 'spki' }).export({ format: 'jwk' });
  const cliPub = Buffer.concat([Buffer.from([4]), Buffer.from(jwk.x, 'base64url'), Buffer.from(jwk.y, 'base64url')]);
  assert.ok(cliPub.equals(nativePub));
  const matches = [false, true].map(compressed => ({ compressed, matchesPrize: addressForSecret(secret, compressed) === PUZZLE_ADDRESS }));
  return { name, candidateFingerprint: digest(secret), validScalar: true, separateOpenSslPublicKeyMatches: true,
    publicKeySha256: digest(nativePub), addressChecks: matches };
});
console.log(JSON.stringify({ id: 'S68-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), inputs: {
    sourceBinarySha256: digest(bytes), constructionArtifactSha256: digest(fs.readFileSync('research/issue103-construction-S55.json')),
    ownershipArtifactSha256: digest(fs.readFileSync('research/issue121-signatures-S66.json')),
    sourceIssue: construction.source.issueUrl, ownershipClaim: proof.sources.issueUrl },
  hypothesis: 'Conditionally treat the two public component scalars as XOR shares or additive scalar shares of the prize key; test each exact reconstruction against the known target.',
  scope: 'Exactly two defined operations, original 32-byte components, big-endian scalar interpretation, both public-key compression forms. No hash, concatenation, offset, permutation, repeated combination or new ciphertext decryption.',
  arithmeticFixtures: 3, results, counts: { reconstructedScalars: 2, addressChecks: 4,
    prizeMatches: results.flatMap(r => r.addressChecks).filter(r => r.matchesPrize).length,
    separateOpenSslPublicDerivations: 2 },
  cryptography: { passwords: 0, aesDecryptions: 0, signaturesMade: 0, transactions: 0,
    KDF: 'Not applicable; fixed scalar-reconstruction hypotheses',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'No creator instruction establishes these bytes as secret shares, and the original component derivation remains unverified semantically. A negative result excludes only these two exact operations, not every combination or other source object. CLI/native public derivations are separate interfaces that may share OpenSSL code. No scalar, private-key container or derived address is published; all key material remains ignored locally.'
}, null, 2));
