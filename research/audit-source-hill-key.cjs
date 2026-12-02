// S64: test the source-derived 3x3 matrix hypothesis by its representable image.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const { dbbi, faed } = extract(page.toString('utf8'));
const seed = [...new Set(dbbi.toUpperCase())].join('');
assert.equal(seed, 'DBIFHCEGA'); assert.equal(faed.length % 3, 0);
const reference = fs.readFileSync('.gsmg-private/sources/Daigle-HillCipher.pdf');
assert.equal(reference.subarray(0, 5).toString(), '%PDF-');
const mod = (n, m) => (n % m + m) % m;
function multiply(matrix, vector, modulus) { return matrix.map(row => mod(row.reduce((n, x, i) => n + x * vector[i], 0), modulus)); }
function transpose(matrix) { return matrix[0].map((_, c) => matrix.map(row => row[c])); }
assert.deepEqual(multiply([[3, 1], [5, 2]], [8, 19], 26), [17, 0]);
assert.deepEqual(multiply([[1, 2, 3], [0, 1, 4], [0, 0, 1]], [0, 1, 2], 26), [8, 9, 2]);
const determinant = m => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1])
  - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
  + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
function gcd(a, b) { a = Math.abs(a); while (b) [a, b] = [b, a % b]; return a; }
const pack = v => v.join(',');
const results = [];
for (const origin of [0, 1]) {
  const nums = [...seed].map(c => c.charCodeAt(0) - 65 + origin);
  const key = [nums.slice(0, 3), nums.slice(3, 6), nums.slice(6)];
  for (const orientation of ['column', 'row']) {
    const matrix = orientation === 'column' ? key : transpose(key);
    const image = new Set(), parityImage = new Set();
    for (let a = 0; a < 26; a++) for (let b = 0; b < 26; b++) for (let c = 0; c < 26; c++) {
      image.add(pack(multiply(matrix, [a, b, c], 26)));
    }
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++) {
      parityImage.add(pack(multiply(matrix, [a, b, c], 2)));
    }
    const blocks = Array.from({ length: faed.length / 3 }, (_, i) =>
      [...faed.slice(3 * i, 3 * i + 3)].map(c => c.charCodeAt(0) - 97 + origin));
    const invalid = blocks.flatMap((block, i) => image.has(pack(block)) ? [] : [i]);
    const parityInvalid = blocks.flatMap((block, i) => parityImage.has(pack(block.map(n => n % 2))) ? [] : [i]);
    assert.deepEqual(invalid, parityInvalid);
    assert.ok(invalid.length); assert.equal(invalid[0], 0);
    const det = determinant(matrix); assert.equal(gcd(det, 26), 2);
    results.push({ letterOrigin: origin, vectorOrientation: orientation, matrix, determinant: det, determinantGcd26: gcd(det, 26),
      invertibleModulo26: false, distinctRepresentableCipherBlocks: image.size, allPossiblePlaintextBlocks: 26 ** 3,
      representableParityTriples: [...parityImage].sort(), sourceCipherBlocks: blocks.length,
      impossibleSourceBlocks: invalid.length, firstImpossibleBlockIndexZeroBased: invalid[0],
      fullImageAndParityObstructionsAgree: true });
  }
}
console.log(JSON.stringify({ id: 'S64-2026-12-02', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: {
    creatorPageUrl: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    creatorPageRetrieved: '2026-11-27; verified cache reused', creatorPageSha256: digest(page),
    lectureUrl: 'https://jaydaigle.net/assets/courses/2021-spring/4981/2020-01-28_6-hill-cipher.pdf',
    lectureRetrieved: '2026-12-02', lecturePdfSha256: digest(reference) },
  motivation: 'DBBI first occurrences yield nine labels, enough for a 3x3 matrix; FAED length 570 is divisible by three; matrixsumlist motivates testing a precise matrix operation. None establishes this as the intended cipher.',
  model: 'Row-major first-occurrence DBBI key, standard Hill multiplication modulo 26 on consecutive FAED triples. Check A=0 and the source alphabetical A=1 convention, each in row/column vector notation. No key permutations, affine shifts, block offsets or alternative moduli.',
  seed, dbbiSha256: digest(dbbi), faedSha256: digest(faed), results,
  counts: { fixedModels: results.length, fullPreimageEnumerationsPerModel: 26 ** 3, parityInputsPerModel: 8,
    passwordVariants: 0, keyPermutations: 0 },
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; linear-map image and invertibility audit',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'This excludes the specified source key as an encryption matrix for unmodified FAED triples, even if a noninvertible matrix were allowed. It does not exclude Hill with another independently justified key/modulus, a decryption-matrix hypothesis or other matrix ciphers. No plaintext candidate is selected or published.'
}, null, 2));
