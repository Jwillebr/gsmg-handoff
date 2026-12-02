// S63/L16: one conditional, literal last-line interpretation; no hint-alias sweep.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { digest, loadTargets, parseEnvelope, decrypt, assess } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const { inspectPlaintext } = require('./key-material.cjs');
const read = p => JSON.parse(fs.readFileSync(p, 'utf8').replace(/^\uFEFF/, ''));
const exported = fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(exported), '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const hint = JSON.parse(exported).messages.find(m => m.id === 1710);
assert.equal(hint.from_id, 'user9815232');
const hintText = typeof hint.text === 'string' ? hint.text : hint.text.map(x => typeof x === 'string' ? x : x.text || '').join('');
const pinned = read('research/pinned-transcription-S58.json');
assert.equal(digest(hintText), pinned.comparison.rosesTextSha256);
const lastLine = hintText.split(/\r?\n/).filter(s => s.trim()).at(-1);
const materials = [lastLine, lastLine.toLowerCase().replace(/[^a-z]/g, '')];
const proposed = [...new Set(materials.map(digest))];
const priorPaths = [1, 2, 3, 4].map(n => `research/candidates-L${n}.txt`).concat([
  'bifid-L5', 'vic-L6', 'zeroed-L7', 'beaufort-L8', 'first-piece-L9', 'prime-grid-L10',
  'stripped-L11', 'faed-rectangle-L12', 'faed-zero-L13', 'bifid-radix9-L14'
].map(p => `.gsmg-private/${p}/candidates.txt`));
const prior = new Set();
priorPaths.forEach((p, i) => {
  const bytes = fs.readFileSync(p), old = read(`research/checkpoint-L${i + 1}.json`);
  assert.ok(old.complete); assert.equal(digest(bytes), old.manifest.inputSha256);
  bytes.toString('utf8').replace(/^\uFEFF/, '').split(/\r?\n/).filter(Boolean).forEach(c => prior.add(c));
});
assert.ok(read('research/checkpoint-L15.json').complete);
const candidates = proposed.filter(c => !prior.has(c)).sort();
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(page.toString('utf8'));
assert.ok(found.areas[0].includes('shabefourfirsthintisyourlastcommand'));
const targets = loadTargets().concat({ name: 'salphaseion-prefix', ...parseEnvelope(found.small.raw.subarray(0, 48)) });
const directory = '.gsmg-private/terminal-L16'; fs.mkdirSync(directory, { recursive: true });
const input = candidates.join('\n') + '\n'; fs.writeFileSync(`${directory}/candidates.txt`, input);
const manifest = { id: 'L16-terminal-hint-command', generatorSha256: digest(fs.readFileSync(__filename)),
  coreTesterSha256: digest(fs.readFileSync('research/tester.cjs')), sourcePageSha256: digest(page),
  exportSha256: digest(exported), hintRecord: 1710, hintTextSha256: digest(hintText),
  lastLineSha256: digest(lastLine), normalizedLastLineSha256: digest(materials[1]),
  interpretation: 'Conditionally assume roses is the referenced first hint and its terminal line is last command; SHA256 of exact last line or lowercase letters-only form, hexadecimal UTF8 password. Referent/operator are not independently established.',
  priorDistinctCandidatesChecked: prior.size, proposedPasswords: proposed.length, duplicatePasswordsRemoved: proposed.length - candidates.length,
  uniqueCandidates: candidates.length, inputSha256: digest(input), digests: ['sha256', 'md5'],
  targets: targets.map(t => ({ name: t.name, envelopeSha256: t.sha256 })) };
const manifestHash = digest(JSON.stringify(manifest)), checkpoint = 'research/checkpoint-L16.json';
let state = { manifest, manifestHash, next: 0, decryptions: 0, validPadding: 0, reviewCandidates: 0,
  independentlyVerified: 0, structuredKeyCandidates: 0, puzzleMatches: 0, complete: false };
if (fs.existsSync(checkpoint)) { state = read(checkpoint); assert.equal(state.manifestHash, manifestHash); }
for (let i = state.next; i < candidates.length; i++) {
  for (const target of targets) for (const md of manifest.digests) {
    const password = candidates[i], plain = decrypt(target, Buffer.from(password, 'utf8'), md);
    state.decryptions++; if (plain === null) continue;
    const assessment = assess(plain), keys = inspectPlaintext(plain);
    const r = spawnSync('C:\\Program Files\\Git\\usr\\bin\\openssl.exe',
      ['enc', '-aes-256-cbc', '-d', '-md', md, '-pass', 'env:GSMG_VERIFY_PASSWORD'],
      { input: target.raw, env: { ...process.env, GSMG_VERIFY_PASSWORD: password } });
    assert.equal(r.status, 0); assert.ok(r.stdout.equals(plain));
    fs.writeFileSync(`${directory}/${i}-${target.name}-${md}.json`, JSON.stringify({ password, plaintextBase64: plain.toString('base64'), assessment, keys }, null, 2));
    state.validPadding++; state.independentlyVerified++;
    if (assessment.review) state.reviewCandidates++;
    state.structuredKeyCandidates += keys.structuredKeyCandidates; state.puzzleMatches += keys.puzzleMatches;
  }
  state.next = i + 1;
  fs.writeFileSync(checkpoint + '.tmp', JSON.stringify(state, null, 2) + '\n'); fs.renameSync(checkpoint + '.tmp', checkpoint);
}
state.complete = true; state.updatedAt = new Date().toISOString();
fs.writeFileSync(checkpoint, JSON.stringify(state, null, 2) + '\n');
console.log(JSON.stringify(state, null, 2));
