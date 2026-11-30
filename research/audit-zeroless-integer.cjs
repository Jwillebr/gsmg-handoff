// S50: one fixed whole-stream number model for the nine nonzero source labels.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { extract } = require('./audit-live-page.cjs');
const { digest, loadTargets } = require('./tester.cjs');
const { inspectPlaintext } = require('./key-material.cjs');
const source = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(source), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(source.toString('utf8'));
for (const name of ['dbbi', 'faed']) assert.equal([...new Set(found[name])].sort().join(''), 'abcdefghi');
assert.ok(found.areas[0].includes('o'));
function decode(text) {
  assert.match(text, /^[a-i]+$/);
  let value = 0n;
  for (const c of text) value = 9n * value + BigInt(c.charCodeAt(0) - 96);
  return value;
}
function encode(value) {
  assert.ok(value > 0n);
  let text = '';
  while (value > 0n) {
    value--;
    text = String.fromCharCode(97 + Number(value % 9n)) + text;
    value /= 9n;
  }
  return text;
}
for (const [text, number] of [['a', 1n], ['i', 9n], ['aa', 10n], ['ai', 18n], ['ia', 82n], ['ii', 90n], ['aaa', 91n]]) {
  assert.equal(decode(text), number);
  assert.equal(encode(number), text);
}
const directory = '.gsmg-private/zeroless-S50';
fs.mkdirSync(directory, { recursive: true });
const results = ['dbbi', 'faed'].map(name => {
  const input = found[name], integer = decode(input);
  assert.equal(encode(integer), input);
  let hex = integer.toString(16);
  if (hex.length % 2) hex = '0' + hex;
  const bytes = Buffer.from(hex, 'hex');
  fs.writeFileSync(`${directory}/${name}.bin`, bytes);
  let validUtf8 = true;
  try { new TextDecoder('utf-8', { fatal: true }).decode(bytes); } catch { validUtf8 = false; }
  const ascii = [...bytes].filter(n => n === 9 || n === 10 || n === 13 || (n >= 32 && n <= 126)).length;
  return { name, sourceLength: input.length, sourceSha256: digest(input),
    losslessRoundTrip: true, decodedBytes: bytes.length, decodedSha256: digest(bytes),
    validUtf8, allowedAsciiBytes: ascii, allowedAsciiFraction: ascii / bytes.length,
    keyInspection: inspectPlaintext(bytes) };
});
console.log(JSON.stringify({ id: 'S50-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sourceSha256: digest(source),
  source: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
  retrieved: '2026-11-27; verified cached snapshot reused',
  motivation: 'Both unresolved streams use all nine a-i labels but no o/zero, whereas the adjacent already-decoded decimal word fields use o. Test a whole-number representation with nine nonzero digit values directly, without borrowing the Bifid square or adding a zero label.',
  model: 'a-i have digit values 1-9; start N=0 and update N=9*N+digit. Encode the final integer as minimal unsigned big-endian bytes. Keep full streams, natural source order, fixed alphabet; no chunks, reversals, offsets or alternative radices.',
  distinction: 'S38 uses Bifid-square positions 0-8 as ordinary radix-nine digits; S20 packs trit coordinates in fixed blocks. This model uses the source alphabetical values 1-9 and a whole-number recurrence instead.',
  fixtures: 7, results,
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; direct encoding hypothesis, no password variants generated',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  next: 'If direct output lacks text/key structure, record the negative result without generating arbitrary hashed/binary password representations or varying alphabets/radices.',
  limitations: 'Absence of zero motivates this one model but does not authenticate it. Invalid text does not exclude an intermediate binary layer. Round-trip consistency is not a solved stage; private output files are not published.'
}, null, 2));
