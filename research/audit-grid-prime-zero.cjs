// S74: one direct additional-route prediction from the original grid, without route guessing.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const grid = read('research/original-grid-2026-11-27.json');
const image = fs.readFileSync('.gsmg-private/sources/grid-live-2026-11-27.png');
assert.equal(digest(image), grid.imageSha256);
const exported = fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(exported), '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages = new Map(JSON.parse(exported).messages.map(m => [m.id, m]));
const flat = t => typeof t === 'string' ? t : t.map(x => typeof x === 'string' ? x : x.text || '').join('');
for (const id of [1710, 8000]) assert.equal(messages.get(id).from_id, 'user9815232');
assert.match(flat(messages.get(1710).text), /first puzzle piece/);
assert.match(flat(messages.get(8000).text), /prime numbers/); assert.match(flat(messages.get(8000).text), /zeroed out/);
const directions = [[1, 0], [0, 1], [-1, 0], [0, -1]], seen = new Set(), bits = [];
let r = 0, c = 0, d = 0;
for (let i = 0; i < 196; i++) {
  bits.push(['B', '1'].includes(grid.rows[r][c]) ? 1 : 0); seen.add(`${r},${c}`);
  let nr = r + directions[d][0], nc = c + directions[d][1];
  if (nr < 0 || nr >= 14 || nc < 0 || nc >= 14 || seen.has(`${nr},${nc}`)) {
    d = (d + 1) % 4; nr = r + directions[d][0]; nc = c + directions[d][1];
  }
  r = nr; c = nc;
}
const bytes = b => Buffer.from(Array.from({ length: Math.floor(b.length / 8) }, (_, i) => parseInt(b.slice(8 * i, 8 * i + 8).join(''), 2)));
const baseline = bytes(bits);
assert.ok([...baseline].every(n => n < 128));
assert.equal(baseline.toString('ascii'), 'gsmg.io/theseedisplanted'); assert.equal(bits.slice(192).join(''), '0000');
const prime = n => { if (n < 2) return false; for (let p = 2; p * p <= n; p++) if (n % p === 0) return false; return true; };
const sieve = Array(197).fill(true); sieve[0] = sieve[1] = false;
for (let p = 2; p * p <= 196; p++) if (sieve[p]) for (let n = p * p; n <= 196; n += p) sieve[n] = false;
for (let n = 0; n <= 196; n++) assert.equal(prime(n), sieve[n]);
const positions = Array.from({ length: 196 }, (_, i) => i + 1).filter(prime);
assert.equal(positions.length, 44); assert.equal(positions.at(-1), 193);
const modified = bits.map((b, i) => prime(i + 1) ? 0 : b), output = bytes(modified);
const changedBits = bits.filter((b, i) => b !== modified[i]).length;
assert.ok([...output].every(n => n <= 127)); // Clearing source ASCII bits cannot create a high bit.
const routeShape = b => /^gsmg\.io\/[A-Za-z0-9/_-]+$/.test(b.toString('ascii'));
assert.ok(routeShape(baseline));
const firstByteNonWhitespaceControl = output[0] < 32 && ![9, 10, 13].includes(output[0]);
assert.ok(firstByteNonWhitespaceControl); assert.ok(!routeShape(output));
const directory = '.gsmg-private/grid-prime-zero-S74'; fs.mkdirSync(directory, { recursive: true });
fs.writeFileSync(`${directory}/decoded.bin`, output);
console.log(JSON.stringify({ id: 'S74-2026-12-03', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: { gridUrl: grid.source, gridRetrieved: grid.fetchedDate,
    gridImageSha256: digest(image), gridArtifactSha256: digest(fs.readFileSync('research/original-grid-2026-11-27.json')),
    hintExportUrl: 'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
    exportRetrieved: '2026-11-28; verified cache reused', exportSha256: digest(exported),
    hintRecords: [1710, 8000].map(id => ({ id, textSha256: digest(flat(messages.get(id).text)) })) },
  hypothesis: 'Combine the attributed return-to-first-piece and prime/zeroing leads: zero one-based prime cell positions in the already established URL spiral, then read another direct route.',
  model: 'Original 14x14 grid, original down-first inward spiral and bit mapping. Clear the bits at prime logical indices; keep every bit position, direction, origin, byte framing and all other values. No deletion, offset or URL repair.',
  controls: { originalUrlExactlyReproduced: true, trialDivisionAndSieveAgree: true },
  result: { totalBits: bits.length, primePositions: positions.length, originallyOneBits: bits.reduce((a, b) => a + b, 0),
    bitsActuallyChanged: changedBits, decodedBytes: output.length, decodedSha256: digest(output), residualBits: modified.slice(192).join(''),
    originalZeroResidualPreservedByClearing: true,
    firstByteNonWhitespaceControl, directOriginalHostRouteShape: routeShape(output),
    asciiValidityForcedByBitClearingNotEvidenceOfText: true },
  cryptography: { passwords: 0, aesDecryptions: 0, urlRequests: 0, KDF: 'Not applicable; one direct grid-route prediction',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'The two hints do not explicitly specify this joint operator, bit-index object or order. Failure excludes only that precise direct-route reading. Other preprocessing would need independent evidence; no route substitutions, requests or hashed password variants were attempted, and derived bytes remain private.'
}, null, 2));
