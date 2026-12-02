// S61: direct nibble packing of the source's fixed alphabetical digit values.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { extract } = require('./audit-live-page.cjs');
const { digest, loadTargets } = require('./tester.cjs');
const { inspectPlaintext } = require('./key-material.cjs');
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(page.toString('utf8'));
function digits(text) { assert.match(text, /^[a-i]+$/); return [...text].map(c => c.charCodeAt(0) - 96).join(''); }
function pack(text) { const hex = digits(text); assert.equal(hex.length % 2, 0); return Buffer.from(hex, 'hex'); }
function unpack(bytes) {
  const hex = bytes.toString('hex'); assert.match(hex, /^[1-9]+$/);
  return [...hex].map(n => String.fromCharCode(96 + Number(n))).join('');
}
assert.equal(pack('dadb').toString('ascii'), 'AB');
assert.equal(unpack(Buffer.from('AB', 'ascii')), 'dadb');
const directory = '.gsmg-private/nibble-S61'; fs.mkdirSync(directory, { recursive: true });
const results = ['dbbi', 'faed'].map(name => {
  const input = found[name];
  if (input.length % 2) return { name, sourceSymbols: input.length, sourceSha256: digest(input),
    completeWholeFieldByteFraming: false, unmatchedNibbles: 1, decoded: false,
    reason: 'Odd whole-field nibble count; no padding or truncation allowed' };
  const bytes = pack(input); assert.equal(unpack(bytes), input);
  fs.writeFileSync(`${directory}/${name}.bin`, bytes);
  let validUtf8 = true;
  try { new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { validUtf8 = false; }
  const allowedAscii = [...bytes].filter(n => n === 9 || n === 10 || n === 13 || (n >= 32 && n <= 126)).length;
  return { name, sourceSymbols: input.length, sourceSha256: digest(input), completeWholeFieldByteFraming: true,
    decoded: true, decodedBytes: bytes.length, decodedSha256: digest(bytes), inverseMatchesExactSource: true,
    validUtf8, allowedAsciiBytes: allowedAscii, allowedAsciiFraction: allowedAscii / bytes.length,
    keyInspection: inspectPlaintext(bytes) };
});
console.log(JSON.stringify({ id: 'S61-2026-12-02', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), source: {
    url: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    retrieved: '2026-11-27; verified cached snapshot reused', sha256: digest(page) },
  motivation: 'The source digit mapping and nearby hex-related numeric clues motivate checking direct byte framing before introducing another cipher. This differs from converting a whole decimal/base-nine integer or packing ternary coordinates.',
  model: 'Keep a-i=1-9 in source order. Treat each resulting digit as one literal hexadecimal nibble and each consecutive pair as a byte. Complete fields only; no offsets, padding, truncation, reversal, relabeling or candidate hashing.',
  positiveFixture: 'dadb -> hexadecimal 4142 -> ASCII AB, with exact inverse',
  results, cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; direct fixed-format encoding test',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Digit/hex conventions motivate a test, not creator authentication of this interpretation. Odd framing rejects only an unmodified whole-field byte model. Invalid UTF8/no recognized key does not exclude an intermediate binary layer. The original decimal-to-hex word decoding is a different operation. Derived bytes remain private.'
}, null, 2));
