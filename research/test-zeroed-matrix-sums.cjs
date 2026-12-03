// S71/L17: compose the prime-zeroing hypothesis with literal matrix sum lists.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { digest, loadTargets, parseEnvelope, decrypt, assess } = require('./tester.cjs');
const { inspectPlaintext } = require('./key-material.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const parses = read('research/prime-parser-S2.json'), alignment = read('research/marker-alignment-S3.json');
const exported = fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(exported), '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const hint = JSON.parse(exported).messages.find(m => m.id === 8000);
assert.equal(hint.from_id, 'user9815232');
const hintText = typeof hint.text === 'string' ? hint.text : hint.text.map(x => typeof x === 'string' ? x : x.text || '').join('');
assert.match(hintText, /prime numbers/); assert.match(hintText, /zeroed out/);
const directory = '.gsmg-private/zero-matrix-L17'; fs.mkdirSync(directory, { recursive: true });
const vectors = [], candidates = new Set(); let rectangles = 0;
for (const seed of parses.solutions) {
  const markers = new Set(seed.markers.map(m => m.position));
  const values = seed.tokens.map((t, i) => markers.has(i + 1) ? 0 : t.charCodeAt(0) - 96);
  assert.equal(values.filter((_, i) => markers.has(i + 1)).length, 23);
  assert.equal(values.reduce((a, b) => a + b, 0), alignment.numericModels.find(m => m.cells === seed.cells).ordinarySum);
  for (let width = 1; width <= values.length; width++) {
    if (values.length % width) continue; rectangles++;
    const height = values.length / width;
    const rows = Array.from({ length: height }, (_, r) => values.slice(r * width, (r + 1) * width).reduce((a, b) => a + b, 0));
    const cols = Array.from({ length: width }, (_, c) => Array.from({ length: height }, (_, r) => values[r * width + c]).reduce((a, b) => a + b, 0));
    for (const [axis, sums] of [['rows', rows], ['columns', cols]]) {
      const printable = sums.every(n => n >= 32 && n <= 126);
      const text = printable ? String.fromCharCode(...sums) : null;
      const accepted = printable && /[A-Za-z0-9]{4}/.test(text);
      vectors.push({ cells: seed.cells, width, height, axis, sums, printable, accepted, text });
      if (accepted) { candidates.add(text); candidates.add(digest(text)); }
    }
  }
}
fs.writeFileSync(`${directory}/vectors.json`, JSON.stringify(vectors, null, 2));
const priorPaths = [1, 2, 3, 4].map(n => `research/candidates-L${n}.txt`).concat([
  'bifid-L5', 'vic-L6', 'zeroed-L7', 'beaufort-L8', 'first-piece-L9', 'prime-grid-L10',
  'stripped-L11', 'faed-rectangle-L12', 'faed-zero-L13', 'bifid-radix9-L14'
].map(p => `.gsmg-private/${p}/candidates.txt`));
const previous = new Set();
priorPaths.forEach((p, i) => {
  const b = fs.readFileSync(p), old = read(`research/checkpoint-L${i + 1}.json`);
  assert.ok(old.complete); assert.equal(digest(b), old.manifest.inputSha256);
  b.toString('utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean).forEach(c => previous.add(c));
});
for (const n of [15, 16]) assert.ok(read(`research/checkpoint-L${n}.json`).complete);
const l16 = fs.readFileSync('.gsmg-private/terminal-L16/candidates.txt');
assert.equal(digest(l16), read('research/checkpoint-L16.json').manifest.inputSha256);
l16.toString('utf8').split(/\r?\n/).filter(Boolean).forEach(c => previous.add(c));
const proposed = candidates.size; previous.forEach(c => candidates.delete(c));
const passwords = [...candidates].sort(), input = passwords.join('\n') + '\n';
fs.writeFileSync(`${directory}/candidates.txt`, input);
const targets = loadTargets(), full = targets.find(t => t.name === 'salphaseion');
targets.push({ name: 'salphaseion-prefix', ...parseEnvelope(full.raw.subarray(0, 48)) });
const manifest = { id: 'L17-zeroed-matrix-sums', generatorSha256: digest(fs.readFileSync(__filename)),
  coreTesterSha256: digest(fs.readFileSync('research/tester.cjs')), parserArtifactSha256: digest(fs.readFileSync('research/prime-parser-S2.json')),
  alignmentArtifactSha256: digest(fs.readFileSync('research/marker-alignment-S3.json')), hintRecord: 8000, hintTextSha256: digest(hintText),
  model: 'Zero the 23 parsed prime-marker cells; preserve ordinary a-i=1-9. All exact row-major factor rectangles; row/column sum vectors; direct ASCII only, requiring all printable and four consecutive alphanumeric characters. Exact resulting text and its one SHA256 hexadecimal form only.',
  rectangles, sumVectors: vectors.length, printableVectors: vectors.filter(v => v.printable).length,
  acceptedVectors: vectors.filter(v => v.accepted).map(({ sums, text, ...v }) => ({ ...v, textSha256: digest(text) })),
  priorDistinctCandidates: previous.size, proposedPasswords: proposed, duplicatesRemoved: proposed - passwords.length,
  uniqueCandidates: passwords.length, inputSha256: digest(input), digests: ['sha256', 'md5'],
  targets: targets.map(t => ({ name: t.name, envelopeSha256: t.sha256 })) };
const manifestHash = digest(JSON.stringify(manifest)), checkpoint = 'research/checkpoint-L17.json';
let state = { manifest, manifestHash, next: 0, decryptions: 0, validPadding: 0, reviewCandidates: 0,
  independentlyVerified: 0, structuredKeyCandidates: 0, puzzleMatches: 0, complete: false };
if (fs.existsSync(checkpoint)) { state = read(checkpoint); assert.equal(state.manifestHash, manifestHash); }
for (let i = state.next; i < passwords.length; i++) {
  for (const target of targets) for (const md of manifest.digests) {
    const password = passwords[i], plain = decrypt(target, Buffer.from(password, 'utf8'), md);
    state.decryptions++; if (plain === null) continue;
    const assessment = assess(plain), keys = inspectPlaintext(plain);
    const r = spawnSync('C:\\Program Files\\Git\\usr\\bin\\openssl.exe', ['enc', '-aes-256-cbc', '-d', '-md', md, '-pass', 'env:GSMG_VERIFY_PASSWORD'],
      { input: target.raw, env: { ...process.env, GSMG_VERIFY_PASSWORD: password } });
    assert.equal(r.status, 0); assert.ok(r.stdout.equals(plain));
    fs.writeFileSync(`${directory}/${i}-${target.name}-${md}.json`, JSON.stringify({ password, plaintextBase64: plain.toString('base64'), assessment, keys }, null, 2));
    state.validPadding++; state.independentlyVerified++; if (assessment.review) state.reviewCandidates++;
    state.structuredKeyCandidates += keys.structuredKeyCandidates; state.puzzleMatches += keys.puzzleMatches;
  }
  state.next = i + 1;
  fs.writeFileSync(checkpoint + '.tmp', JSON.stringify(state, null, 2) + '\n'); fs.renameSync(checkpoint + '.tmp', checkpoint);
}
state.complete = true; state.updatedAt = new Date().toISOString();
fs.writeFileSync(checkpoint, JSON.stringify(state, null, 2) + '\n');
console.log(JSON.stringify(state, null, 2));
