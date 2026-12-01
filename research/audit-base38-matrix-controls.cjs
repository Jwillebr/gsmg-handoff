// S56: fixed-recipe bit-order controls, not a search for another frame or password.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const prior = JSON.parse(fs.readFileSync('research/issue103-construction-S55.json', 'utf8').replace(/^\uFEFF/, ''));
const plain = fs.readFileSync('.gsmg-private/issue103-S55/cosmic.bin');
assert.equal(digest(plain), prior.decryption.sha256);
const side = 103, length = side * side;
const bits = Uint8Array.from([...plain].flatMap(n => Array.from({ length: 8 }, (_, i) => (n >> (7 - i)) & 1)).slice(0, length));
assert.equal(bits.length, length);
function sums(data, n) {
  const rows = new Uint16Array(n), cols = new Uint16Array(n);
  for (let i = 0; i < data.length; i++) { rows[Math.floor(i / n)] += data[i]; cols[i % n] += data[i]; }
  return { rows, cols };
}
assert.deepEqual(sums(Uint8Array.from([1, 1, 1, 0, 0, 0, 0, 0, 0]), 3),
  { rows: Uint16Array.from([3, 0, 0]), cols: Uint16Array.from([1, 1, 1]) });
function evaluate(data) {
  const { rows, cols } = sums(data, side);
  const ordinals = Array.from(rows, (n, i) => (n + cols[(i + 7) % side]) & 255);
  const valid = ordinals.every(n => n >= 80 && n <= 117);
  if (!valid) return { valid: false };
  let integer = 0n; for (const n of ordinals) integer = integer * 38n + BigInt(n - 80);
  let hex = integer.toString(16); if (hex.length % 2) hex = '0' + hex;
  const output = Buffer.from(hex, 'hex');
  return { valid: true, bytes: output.length, outputSha256: digest(output) };
}
assert.equal(evaluate(new Uint8Array(length)).valid, false);
assert.equal(evaluate(new Uint8Array(length).fill(1)).valid, false);
const observed = evaluate(bits);
assert.equal(observed.outputSha256, prior.construction.outputSha256);
const seed = 0x5335364d; let state = seed;
function uint32() { state ^= state << 13; state ^= state >>> 17; state ^= state << 5; return state >>> 0; }
function index(n) {
  const limit = Math.floor(0x100000000 / n) * n;
  let value; do { value = uint32(); } while (value >= limit);
  return value % n;
}
const iterations = 2000, decodedByteCounts = {};
let validBase38 = 0, validAnd68Bytes = 0;
for (let trial = 0; trial < iterations; trial++) {
  const shuffled = bits.slice();
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = index(i + 1); [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const r = evaluate(shuffled);
  if (r.valid) {
    validBase38++; decodedByteCounts[r.bytes] = (decodedByteCounts[r.bytes] || 0) + 1;
    if (r.bytes === 68) validAnd68Bytes++;
  }
}
console.log(JSON.stringify({ id: 'S56-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)),
  inputs: { priorArtifactSha256: digest(fs.readFileSync('research/issue103-construction-S55.json')),
    binaryPlaintextSha256: digest(plain), usedBits: length, oneBits: bits.reduce((a, b) => a + b, 0),
    hypothesisSource: prior.source.issueUrl, sourceRetrievedAt: prior.source.retrievedAt },
  hypothesis: 'All-valid base38 digits and a 68-byte result under the fixed 103x103/shift-seven recipe provide evidence of meaningful structure beyond generic bit data.',
  observed,
  control: { model: 'Fixed-seed Fisher-Yates bit-order shuffles preserving the exact 10609-bit one/zero counts; same matrix side, shift, ordinal offset, radix and framing on every control',
    seedHex: seed.toString(16), finalPrngStateHex: (state >>> 0).toString(16), iterations,
    validBase38, validAnd68Bytes, decodedByteCounts,
    validFraction: validBase38 / iterations, jointFraction: validAnd68Bytes / iterations },
  complete: true, cryptography: { aesDecryptions: 0, passwords: 0, KDF: 'Not applicable; cached binary and fixed structural controls only',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'This conditional bit-order null does not model every cipher, explain how the published recipe was selected, or yield a globally corrected significance test. It tests only valid digit range/length, not exact tail bytes or key semantics. No control output, key or password is published; no alternative frame is sought.'
}, null, 2));
