// S55: audit the exact public construction, not a new XOR/password search.
const fs = require('node:fs'), crypto = require('node:crypto'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { digest, loadTargets, derive, decrypt, assess } = require('./tester.cjs');
const { inspectPlaintext } = require('./key-material.cjs');
const cache = fs.readFileSync('.gsmg-private/sources/github-issue-103-2026-12-01.json');
const source = JSON.parse(cache);
const tokens = ['matrixsumlist', 'enter', 'lastwordsbeforearchichoice', 'thispassword', 'matrixsumlist', 'yourlastcommand', 'secondanswer'];
function xorDigests(words) {
  const result = Buffer.alloc(32);
  for (const word of words) {
    const h = crypto.createHash('sha256').update(word).digest();
    for (let i = 0; i < 32; i++) result[i] ^= h[i];
  }
  return result;
}
assert.ok(xorDigests(['fixture', 'fixture']).equals(Buffer.alloc(32)));
const password = xorDigests(tokens);
assert.ok(password.equals(xorDigests(tokens.filter(t => t !== 'matrixsumlist'))));
assert.ok(password.toString('hex').startsWith('a795de11'));
assert.ok(password.toString('hex').endsWith('50735'));
const target = loadTargets().find(t => t.name === 'cosmic');
const plain = decrypt(target, password, 'md5');
assert.ok(plain); assert.equal(plain.length, 1327);
assert.equal(digest(plain), '4f7a1e4efe4bf6c5581e32505c019657cb7b030e90232d33f011aca6a5e9c081');
// Derive with separate OpenSSL digest invocations, including binary password bytes.
const openssl = 'C:\\Program Files\\Git\\usr\\bin\\openssl.exe';
let previous = Buffer.alloc(0), material = Buffer.alloc(0), digestCalls = 0;
while (material.length < 48) {
  const result = spawnSync(openssl, ['dgst', '-md5', '-binary'], { input: Buffer.concat([previous, password, target.salt]) });
  assert.equal(result.status, 0); assert.equal(result.stdout.length, 16);
  previous = result.stdout; material = Buffer.concat([material, previous]); digestCalls++;
}
const node = derive(password, target.salt, 'md5');
assert.ok(material.subarray(0, 32).equals(node.key)); assert.ok(material.subarray(32, 48).equals(node.iv));
const reproduced = spawnSync(openssl, ['enc', '-aes-256-cbc', '-d', '-nosalt',
  '-K', material.subarray(0, 32).toString('hex'), '-iv', material.subarray(32, 48).toString('hex')], { input: target.ciphertext });
assert.equal(reproduced.status, 0); assert.ok(reproduced.stdout.equals(plain));
const bits = [...plain].map(n => n.toString(2).padStart(8, '0')).join('');
const side = 103, used = bits.slice(0, side * side), discarded = bits.slice(side * side);
const rows = [], cols = [];
for (let i = 0; i < side; i++) {
  rows.push([...used.slice(i * side, (i + 1) * side)].reduce((n, b) => n + Number(b), 0));
  let sum = 0; for (let j = 0; j < side; j++) sum += Number(used[j * side + i]); cols.push(sum);
}
const ordinals = rows.map((n, i) => (n + cols[(i + 7) % side]) & 255);
const digits = ordinals.map(n => n - 80);
assert.ok(digits.every(n => n >= 0 && n < 38));
let integer = 0n; for (const n of digits) integer = 38n * integer + BigInt(n);
let hex = integer.toString(16); if (hex.length % 2) hex = '0' + hex;
const result = Buffer.from(hex, 'hex');
assert.equal(result.length, 68); assert.equal(result.subarray(-4).toString('hex'), 'fc0c1b02');
const chunks = [result.subarray(0, 32), result.subarray(32, 64)];
const keys = chunks.map(chunk => inspectPlaintext(chunk));
const directory = '.gsmg-private/issue103-S55'; fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(`${directory}/cosmic.bin`, plain); fs.writeFileSync(`${directory}/base38.bin`, result);
console.log(JSON.stringify({ id: 'S55-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), source: { issueUrl: source.issue.html_url,
    retrievedAt: source.retrievedAt, cacheSha256: digest(cache), bodySha256: digest(source.issue.body) },
  parameters: 'Exactly the issue seven-token XOR of SHA256 digests, duplicate matrixsumlist cancels; raw 32-byte password; EVP_BytesToKey MD5, one iteration; AES-256-CBC; strict PKCS#7',
  passwordFingerprint: digest(password), targetEnvelopeSha256: target.sha256,
  decryption: { bytes: plain.length, sha256: digest(plain), assessment: assess(plain),
    opensslKdfMatches: true, opensslPlaintextMatches: true },
  construction: { inputBits: bits.length, rowMajorSide: side, usedBits: used.length,
    discardedBits: discarded.length, discardedBitsAllZero: /^0*$/.test(discarded),
    discardedBitsSha256: digest(discarded), columnSumShift: 7, ordinalMinimum: Math.min(...ordinals), ordinalMaximum: Math.max(...ordinals),
    base38AllDigitsValid: true, base38MaximumBitsFor103Digits: (38n ** 103n - 1n).toString(2).length,
    base38MaximumBytesFor103Digits: Math.ceil((38n ** 103n - 1n).toString(2).length / 8),
    minimalBigEndianBytes: result.length, outputSha256: digest(result),
    finalSignedBytes: [...result.subarray(-4)].map(n => n > 127 ? n - 256 : n), arbitrary32ByteChunkKeyChecks: keys },
  counts: { exactPasswordNodeDecryptions: 1, independentOpenSSLDigestCalls: digestCalls, independentOpenSSLAesDecryptions: 1,
    passwordVariantsSearched: 0, matrixDimensionsOrShiftsSearched: 0 },
  interpretation: 'The binary fingerprint, matrix/base38 construction and four signed numbers reproduce exactly. Seven nonzero-containing bits are discarded; they are not demonstrated zero padding. Output numbers are arithmetic results, not independent solutions of the upstream riddles; neither selected 32-byte chunk matches the prize address. This does not authenticate the claimed table resolution or a solved layer.',
  next: 'Do not repeat this exact recipe or treat its tail as independently justified X/H/Y/Q values. Any continuation needs a constraint not inferred from these same derived bytes.',
  limitations: 'The recipe uses interpretive token labels and postulated framing. A padding hit, valid base38 digits, self-reported fingerprint and checksum-valid key encodings do not by themselves prove creator intent. All binary plaintext/key-like chunks remain private; no transactions or messages.'
}, null, 2));
