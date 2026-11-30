// S52/L15: new 48-byte target assembly, reusing exact completed L1-L14 inputs.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { digest, parseEnvelope, decrypt, assess, loadTargets } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const { inspectPlaintext } = require('./key-material.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const inputPaths = [1, 2, 3, 4].map(n => `research/candidates-L${n}.txt`).concat([
  'bifid-L5', 'vic-L6', 'zeroed-L7', 'beaufort-L8', 'first-piece-L9', 'prime-grid-L10',
  'stripped-L11', 'faed-rectangle-L12', 'faed-zero-L13', 'bifid-radix9-L14'
].map(p => `.gsmg-private/${p}/candidates.txt`));
let candidates = [];
const inputs = inputPaths.map((file, i) => {
  const bytes = fs.readFileSync(file), state = read(`research/checkpoint-L${i + 1}.json`);
  assert.ok(state.complete); assert.equal(digest(bytes), state.manifest.inputSha256);
  const lines = [...new Set(bytes.toString('utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean))];
  assert.equal(lines.length, state.manifest.uniqueCandidates);
  candidates.push(...lines);
  return { batch: `L${i + 1}`, inputSha256: digest(bytes), uniqueCandidates: lines.length, oldManifestHash: state.manifestHash };
});
candidates = [...new Set(candidates)];
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(page.toString('utf8'));
const fragments = found.areas[0].match(/(U2FsdGVk[A-Za-z0-9+/=]{56})([ab]{40})([A-Za-z0-9+/=]{64})shabefanstoo$/);
assert.ok(fragments);
const target = parseEnvelope(Buffer.from(fragments[1], 'base64'));
assert.equal(target.raw.length, 48); assert.equal(target.ciphertext.length, 32);
assert.ok(target.raw.equals(found.small.raw.subarray(0, 48)));
assert.equal(found.small.sha256, loadTargets().find(t => t.name === 'salphaseion').sha256);
const manifest = { id: 'L15-short-salphaseion', generatorSha256: digest(fs.readFileSync(__filename)),
  coreTesterSha256: digest(fs.readFileSync('research/tester.cjs')), sourceSha256: digest(page),
  inputs, uniqueCandidates: candidates.length, exactCandidateLinesSha256: digest(candidates.join('\n') + '\n'),
  target: { name: 'salphaseion-prefix', envelopeBytes: 48, ciphertextBytes: 32, envelopeSha256: target.sha256,
    original96ByteEnvelopeSha256: found.small.sha256, saltHex: target.salt.toString('hex') },
  algorithm: 'AES-256-CBC; EVP_BytesToKey, one iteration; exact UTF-8 password lines; strict PKCS#7',
  digests: ['sha256', 'md5'] };
const manifestHash = digest(JSON.stringify(manifest)), checkpoint = 'research/checkpoint-L15.json';
let state = { manifest, manifestHash, next: 0, decryptions: 0, validPadding: 0, reviewCandidates: 0,
  independentlyVerified: 0, structuredKeyCandidates: 0, puzzleMatches: 0, complete: false };
if (fs.existsSync(checkpoint)) { state = read(checkpoint); assert.equal(state.manifestHash, manifestHash); }
const directory = `.gsmg-private/short-L15/${manifestHash}`;
fs.mkdirSync(directory, { recursive: true });
function save() { fs.writeFileSync(checkpoint + '.tmp', JSON.stringify(state, null, 2) + '\n'); fs.renameSync(checkpoint + '.tmp', checkpoint); }
const max = Number(process.argv[2] || 1000); assert.ok(Number.isSafeInteger(max) && max > 0);
const begin = state.next, end = Math.min(candidates.length, begin + max);
for (let i = begin; i < end; i++) {
  for (const md of manifest.digests) {
    const password = candidates[i], plain = decrypt(target, Buffer.from(password, 'utf8'), md);
    state.decryptions++;
    if (plain === null) continue;
    const assessment = assess(plain), keys = inspectPlaintext(plain);
    const independent = spawnSync('C:\\Program Files\\Git\\usr\\bin\\openssl.exe',
      ['enc', '-aes-256-cbc', '-d', '-md', md, '-pass', 'env:GSMG_VERIFY_PASSWORD'],
      { input: target.raw, env: { ...process.env, GSMG_VERIFY_PASSWORD: password } });
    assert.equal(independent.status, 0); assert.ok(independent.stdout.equals(plain));
    fs.writeFileSync(path.join(directory, `${i}-${md}.json`), JSON.stringify({ index: i, md, password,
      plaintextBase64: plain.toString('base64'), assessment, keyInspection: keys, opensslByteMatch: true }, null, 2));
    state.validPadding++; state.independentlyVerified++;
    if (assessment.review) state.reviewCandidates++;
    state.structuredKeyCandidates += keys.structuredKeyCandidates; state.puzzleMatches += keys.puzzleMatches;
  }
  state.next = i + 1;
  if (state.next % 100 === 0) save();
}
state.complete = state.next === candidates.length; state.updatedAt = new Date().toISOString();
state.lastBatch = { begin, end }; save();
console.log(JSON.stringify(state, null, 2));
