// S54: reproduce the published pipeline and count keys preserving its noticed headers.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const cache = fs.readFileSync('.gsmg-private/sources/github-issue-115-2026-11-30.json');
const source = JSON.parse(cache), proposal = source.comments.find(c => c.id === 6085276517);
assert.ok(proposal);
const blocks = [...proposal.body.matchAll(/```text\s*([\s\S]*?)```/g)].map(m => m[1].trim());
const quotedInput = blocks[0].replace(/\s/g, '');
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const { faed } = extract(page.toString('utf8'));
assert.equal(quotedInput, faed.toUpperCase());
const key = 'THEPROBLEMIS'; assert.equal(key.length, 12);
const digits = [...quotedInput.slice(3)].map(c => c.charCodeAt(0) - 64);
assert.equal(digits.length, 567);
const cipher = Array.from({ length: 63 }, (_, i) => digits.slice(i * 9, i * 9 + 9).reduce((a, b) => a + b, 0) % 26);
const letters = values => values.map(v => String.fromCharCode(65 + v)).join('');
const values = text => [...text].map(c => c.charCodeAt(0) - 65);
const vig = (k, period = k.length) => cipher.map((c, i) => (c - k[i % period] + 26) % 26);
const correct = vig(values(key)), literal11 = vig(values(key), 11);
assert.equal(letters(cipher), blocks.find(s => /^[A-Z]{63}$/.test(s) && s.startsWith('RPRR')));
assert.equal(letters(correct), blocks.find(s => /^[A-Z]{63}$/.test(s) && s.startsWith('YIN')));
assert.notEqual(letters(correct), letters(literal11));
function spiral(height, width) {
  const result = [], seen = new Set(), directions = [[1, 0], [0, 1], [-1, 0], [0, -1]];
  let r = 0, c = 0, d = 0;
  for (let i = 0; i < height * width; i++) {
    result.push(r * width + c); seen.add(r * width + c);
    let nr = r + directions[d][0], nc = c + directions[d][1];
    if (nr < 0 || nr >= height || nc < 0 || nc >= width || seen.has(nr * width + nc)) {
      d = (d + 1) % 4; nr = r + directions[d][0]; nc = c + directions[d][1];
    }
    r = nr; c = nc;
  }
  return result;
}
assert.deepEqual(spiral(2, 3), [0, 3, 4, 5, 2, 1]);
const order = spiral(6, 5);
const xor = p => Array.from({ length: 30 }, (_, j) => p[3 + 2 * j] ^ p[4 + 2 * j]);
const base32 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const transformed = order.map(i => xor(correct)[i]);
const publishedSpiral = blocks.find(s => /^[A-Z2-7]{30}$/.test(s) && s.startsWith('BYTENPHASE'));
assert.equal(transformed.map(v => base32[v]).join(''), publishedSpiral);
// The selected prefix imposes pairwise constraints on six disjoint key pairs.
const fixed = values('YIN').map((v, i) => (cipher[i] - v + 26) % 26);
assert.deepEqual(fixed, values('THE'));
const groups = new Map();
values('BYTENPHASE').forEach((expected, t) => {
  const j = order[t], a = (3 + 2 * j) % 12, b = (4 + 2 * j) % 12;
  const label = `${a},${b}`;
  if (!groups.has(label)) groups.set(label, { a, b, constraints: [] });
  groups.get(label).constraints.push({ x: cipher[3 + 2 * j], y: cipher[4 + 2 * j], expected });
});
const pairs = [...groups.values()];
assert.equal(pairs.length, 6);
assert.equal(new Set(pairs.flatMap(p => [p.a, p.b])).size, 12);
for (const p of pairs) {
  p.allowed = [];
  for (let a = 0; a < 26; a++) for (let b = 0; b < 26; b++) {
    if (p.a < 3 && a !== fixed[p.a] || p.b < 3 && b !== fixed[p.b]) continue;
    if (p.constraints.every(q => ((q.x - a + 26) % 26 ^ (q.y - b + 26) % 26) === q.expected)) p.allowed.push([a, b]);
  }
}
let compatibleKeys = 0, includesProposedKey = false;
const remainderHashes = new Set(), trial = Array(12).fill(0);
function visit(index) {
  if (index === pairs.length) {
    const p = vig(trial), x = xor(p), result = order.map(i => x[i]);
    assert.equal(letters(p).slice(0, 3), 'YIN');
    assert.equal(result.slice(0, 10).map(v => base32[v]).join(''), 'BYTENPHASE');
    compatibleKeys++; if (letters(trial) === key) includesProposedKey = true;
    remainderHashes.add(digest(Buffer.from(result.slice(10)))); return;
  }
  const pair = pairs[index];
  for (const [a, b] of pair.allowed) { trial[pair.a] = a; trial[pair.b] = b; visit(index + 1); }
}
visit(0);
assert.equal(compatibleKeys, pairs.reduce((n, p) => n * p.allowed.length, 1));
assert.ok(includesProposedKey);
const directory = '.gsmg-private/bytenphase-S54'; fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(`${directory}/vig.txt`, letters(correct));
fs.writeFileSync(`${directory}/xor-values.bin`, Buffer.from(transformed));
console.log(JSON.stringify({ id: 'S54-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), source: { issueUrl: source.issue.html_url,
    proposalCommentUrl: proposal.html_url, retrievedAt: source.retrievedAt, cacheSha256: digest(cache),
    creatorPageSha256: digest(page), creatorPageRetrieved: '2026-11-27; cached verified snapshot reused', faedSha256: digest(faed) },
  pipeline: 'Drop FAE; sum consecutive nine-symbol groups with A=1..I=9; modulo 26, A=0; Vigenere subtraction THEPROBLEMIS; drop YIN; XOR consecutive pairs as 0..25; six-row/five-column down-first inward spiral; display exact 0..31 values in Base32 alphabet',
  reproduction: { exactInputMatches: true, summedLetters: cipher.length, quotedSumMatches: true,
    keyLength: 12, publishedModulo11FormulaMatches: false, publishedVigenereOutputRequiresPeriod12: true,
    vigenereOutputSha256: digest(letters(correct)), literalPeriod11OutputSha256: digest(letters(literal11)),
    spiralValues: 30, noticedPrefix: 'BYTENPHASE', quotedSpiralMatches: true,
    remainingValues: 20, remainingBits: 100, completeValuesSha256: digest(Buffer.from(transformed)) },
  headerConstraintAudit: { fixedFirstThreeKeyLetters: 'THE',
    pairs: pairs.map(p => ({ keyPositionsZeroBased: [p.a, p.b], constraints: p.constraints.length, allowedAssignments: p.allowed.length })),
    compatibleTwelveLetterKeys: compatibleKeys, includesProposedKey, distinctRemainderVectors: remainderHashes.size,
    scope: 'All 26-letter assignments to the six disjoint key pairs satisfying exactly YIN and the ten spiral-prefix values; no English-key prior or alternative pipeline choices included' },
  cryptography: { aesDecryptions: 0, passwordsGenerated: 0, KDF: 'Not applicable; exact classical-pipeline and finite constraint audit',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Arithmetic and short word-like prefixes do not establish intended decoding. Removal, grouping, key choice, XOR and dimensions require independent justification. Compatible-key counts are not significance probabilities. Derived outputs remain private; no candidate sweep or verified solution.'
}, null, 2));
