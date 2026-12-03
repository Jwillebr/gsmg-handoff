// S66: verify a published ownership claim, including which public keys it concerns.
const fs = require('node:fs'), crypto = require('node:crypto'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { digest, loadTargets } = require('./tester.cjs');
const { addressForSecret, PUZZLE_ADDRESS } = require('./key-material.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const cache = fs.readFileSync('.gsmg-private/sources/github-issue-121-2026-12-03.json');
const source = JSON.parse(cache), body = source.issue.body;
const statement = body.match(/### Signed Statement\s*```text\s*([^\r\n]+)\s*```/)[1];
const signatures = [...body.matchAll(/#### Signature \d[^\n]*\n```text\s*([A-Za-z0-9+/=]+)\s*```/g)].map(m => Buffer.from(m[1], 'base64'));
assert.equal(signatures.length, 2);
const addressMatch = body.match(/\*\*Address\*\*\s*\|\s*`([^`]+)`\s*\|\s*`([^`]+)`/);
assert.ok(addressMatch); const addresses = addressMatch.slice(1);
const prior = read('research/issue103-construction-S55.json');
const binary = fs.readFileSync('.gsmg-private/issue103-S55/base38.bin');
assert.equal(digest(binary), prior.construction.outputSha256); assert.equal(binary.length, 68);
const refs = [0, 1, 2].map(i => {
  const bytes = fs.readFileSync(`.gsmg-private/sources/signature-reference-S66-${i}.json`), r = JSON.parse(bytes);
  return { url: r.url, retrievedAt: r.retrievedAt, contentSha256: digest(r.content), cacheSha256: digest(bytes), content: r.content };
});
assert.match(refs[0].content, /31-34: P2PKH compressed/);
assert.ok(refs[1].content.includes('Bitcoin Signed Message:\\n'));
assert.match(refs[2].content, /WriteCompactSize\(os, str.size\(\)\)/);
const sha = b => crypto.createHash('sha256').update(b).digest();
function messageHash(text) {
  const magic = Buffer.from('Bitcoin Signed Message:\n'), bytes = Buffer.from(text, 'utf8');
  assert.ok(magic.length < 253 && bytes.length < 253);
  return sha(sha(Buffer.concat([Buffer.from([magic.length]), magic, Buffer.from([bytes.length]), bytes])));
}
const hash = messageHash(statement), tamperedHash = messageHash(statement + '!');
const N = BigInt('0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141');
const mod = n => (n % N + N) % N;
function inverse(a) {
  let b = N, x = 1n, y = 0n;
  while (b) { const q = a / b; [a, b] = [b, a % b]; [x, y] = [y, x - q * y]; }
  assert.equal(a, 1n); return mod(x);
}
assert.equal(mod(7n * inverse(7n)), 1n);
const bigint = b => BigInt('0x' + b.toString('hex'));
function derInteger(b) {
  while (b.length > 1 && b[0] === 0) b = b.subarray(1);
  if (b[0] & 128) b = Buffer.concat([Buffer.from([0]), b]);
  return Buffer.concat([Buffer.from([2, b.length]), b]);
}
const directory = '.gsmg-private/issue121-S66'; fs.mkdirSync(directory, { recursive: true });
function verify(pub, sig, z, label) {
  const key = crypto.createPublicKey({ format: 'jwk', key: { kty: 'EC', crv: 'secp256k1',
    x: pub.subarray(1, 33).toString('base64url'), y: pub.subarray(33).toString('base64url') } });
  const integers = Buffer.concat([derInteger(sig.subarray(1, 33)), derInteger(sig.subarray(33))]);
  const der = Buffer.concat([Buffer.from([0x30, integers.length]), integers]);
  const prefix = `${directory}/${label}`;
  fs.writeFileSync(prefix + '.pem', key.export({ type: 'spki', format: 'pem' }));
  fs.writeFileSync(prefix + '.digest', z); fs.writeFileSync(prefix + '.der', der);
  const r = spawnSync('C:\\Program Files\\Git\\usr\\bin\\openssl.exe', ['pkeyutl', '-verify', '-pubin',
    '-inkey', prefix + '.pem', '-in', prefix + '.digest', '-sigfile', prefix + '.der', '-pkeyopt', 'digest:sha256'], { encoding: 'utf8' });
  if (r.status !== 0 && !r.stdout.includes('Signature Verification Failure')) throw Error(r.stderr);
  return r.status === 0;
}
const results = signatures.map((sig, i) => {
  assert.equal(sig.length, 65); assert.ok(sig[0] >= 31 && sig[0] <= 34);
  const secret = binary.subarray(i * 32, (i + 1) * 32), address = addressForSecret(secret, true);
  assert.equal(address, addresses[i]);
  const ec = crypto.createECDH('secp256k1'); ec.setPrivateKey(secret);
  const pub = ec.getPublicKey(null, 'uncompressed');
  const r = bigint(sig.subarray(1, 33)), s = bigint(sig.subarray(33));
  assert.ok(r > 0n && r < N && s > 0n && s < N);
  const valid = verify(pub, sig, hash, `signature-${i}`);
  const rejectsTamperedMessage = !verify(pub, sig, tamperedHash, `tampered-${i}`);
  // The component scalars are already publicly reproducible; check recId without custom point recovery.
  const nonce = mod((bigint(hash) + r * bigint(secret)) * inverse(s));
  const nonceEc = crypto.createECDH('secp256k1');
  nonceEc.setPrivateKey(Buffer.from(nonce.toString(16).padStart(64, '0'), 'hex'));
  const point = nonceEc.getPublicKey(null, 'uncompressed'), pointX = bigint(point.subarray(1, 33));
  const recId = (pointX >= N ? 2 : 0) + (point[64] & 1);
  const recoveryHeaderMatches = sig[0] === 31 + recId && pointX % N === r;
  assert.ok(valid && rejectsTamperedMessage && recoveryHeaderMatches);
  return { component: i + 1, claimedAddress: addresses[i], sourceDerivedAddressMatches: true,
    isPuzzlePrizeAddress: address === PUZZLE_ADDRESS, signatureBytes: sig.length, header: sig[0],
    signatureSha256: digest(sig), opensslExactMessageSignatureValid: valid,
    tamperedMessageRejected: rejectsTamperedMessage, compressedP2pkhRecoveryHeaderMatches: recoveryHeaderMatches };
});
console.log(JSON.stringify({ id: 'S66-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: { issueUrl: source.issue.html_url,
    retrievedAt: source.retrievedAt, issueCacheSha256: digest(cache), issueBodySha256: digest(body),
    specifications: refs.map(({ content, ...metadata }) => metadata),
    publicConstructionArtifactSha256: digest(fs.readFileSync('research/issue103-construction-S55.json')) },
  method: 'Bitcoin signed-message double-SHA256 of CompactSize-prefixed magic/message; verify compact r/s against the exact known source-derived secp256k1 public keys with prehashed OpenSSL, then validate the compressed P2PKH recovery header using the already-known scalar and native ECDH. Reject a changed message.',
  statementUtf8Sha256: digest(statement), statementBytes: Buffer.byteLength(statement), messageDigestSha256: digest(hash),
  results, finding: 'Both published signatures are valid for the two claimed component addresses, and both keys are exactly the publicly reproducible S55 binary chunks. Neither address is the puzzle prize address. This proves access to those component scalars, not knowledge of the prize key or a completed puzzle.',
  counts: { originalSignatures: 2, valid: results.filter(r => r.opensslExactMessageSignatureValid).length,
    tamperRejections: 2, recoveryHeadersMatched: 2, prizeAddressSignaturesEstablished: 0, opensslVerifications: 4 },
  cryptography: { passwords: 0, aesDecryptions: 0, newSignaturesMade: 0, transactions: 0,
    KDF: 'Not applicable; offline public-claim signature verification',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'No Bitcoin Core RPC was run. Verification uses known public keys plus a separate recovery-header check, not a general-purpose recoverable-signature library. No exclusive identity, creator endorsement, ownership of the prize address or historical balance is established. Scalars/nonces are neither output nor published; no payout or external message is performed.'
}, null, 2));
