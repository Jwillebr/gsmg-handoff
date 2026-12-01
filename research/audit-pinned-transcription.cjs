// S58: compare an exact pinned community transcription, with explicit dating limits.
const fs = require('node:fs'), assert = require('node:assert/strict'), crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { digest, loadTargets } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const repo = 'C:/Users/Jake.Willebrandt/AppData/Local/Temp/gsmg-public-puzzlehunt';
const commit = 'fb92dd15487c6e2d275adb8c923698b7166c328e';
function git(args) {
  const r = spawnSync('git', ['-C', repo, ...args]); assert.equal(r.status, 0); return r.stdout;
}
assert.equal(git(['rev-parse', 'HEAD']).toString().trim(), commit);
const object = git(['show', `${commit}:README.md`]);
const working = fs.readFileSync(`${repo}/README.md`);
assert.equal(digest(working), 'ce43cd6d13c3dbb828d7c5a677ada23a925b851e33184ca9c5580863a124f875');
const normalize = b => b.toString('utf8').replace(/\r\n/g, '\n');
assert.equal(normalize(object), normalize(working));
const blobSha = crypto.createHash('sha1').update(Buffer.from(`blob ${object.length}\0`)).update(object).digest('hex');
assert.equal(blobSha, git(['rev-parse', `${commit}:README.md`]).toString().trim());
const dates = git(['show', '-s', '--format=%aI%n%cI', commit]).toString().trim().split(/\r?\n/);
const text = normalize(object), section = text.split('## Salphaseion')[1].split('The two "abba"')[0];
const transcription = section.split('\n').filter(s => s.startsWith('> '))
  .map(s => s.slice(2).replace(/\*\*/g, '').replace(/\s/g, '')).join('');
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
const found = extract(page.toString('utf8'));
assert.equal(transcription, found.areas[0]); assert.equal(transcription.length, 1075);
const exported = fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(exported), '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const record = JSON.parse(exported).messages.find(m => m.id === 1710);
const flat = t => typeof t === 'string' ? t : t.map(x => typeof x === 'string' ? x : x.text || '').join('');
const quotedHint = text.match(/Roses are White[\s\S]*?Hush hush\./)[0];
assert.equal(quotedHint, flat(record.text));
const b64 = found.small.raw.toString('base64');
assert.equal(b64[18], 'J'); assert.equal(b64[51], 's');
console.log(JSON.stringify({ id: 'S58-2026-12-01', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), source: {
    url: `https://github.com/puzzlehunt/gsmgio-5btc-puzzle/blob/${commit}/README.md`,
    retrieval: 'Existing pinned local clone reused; no network request', commit, declaredAuthorDate: dates[0], declaredCommitterDate: dates[1],
    readmeGitBlobSha1: blobSha, gitObjectContentSha256: digest(object), workingCopySha256: digest(working),
    workingCopyDifference: 'Only CRLF versus LF line endings; normalized contents exactly equal',
    creatorPageSha256: digest(page), creatorPageRetrieved: '2026-11-27', exportSha256: digest(exported), exportRetrieved: '2026-11-28' },
  hypothesis: 'A pinned community transcription with a declared 2021 commit date already contains the current source characters and roses wording, providing separate documentary context for later edit/typo claims.',
  comparison: { quoteExtraction: 'First Salphaseion blockquote; remove Markdown bold markers, quote prefixes and whitespace only',
    compactCharacters: transcription.length, compactSha256: digest(transcription), exactFirstTextareaMatch: true,
    dbbiSha256: digest(found.dbbi), faedSha256: digest(found.faed), joinedSmallEnvelopeSha256: found.small.sha256,
    smallBase64Positions: [{ zeroBased: 18, character: b64[18] }, { zeroBased: 51, character: b64[51] }],
    rosesRecordId: 1710, rosesCurrentTextMatchesQuote: true, rosesTextSha256: digest(quotedHint),
    rosesExportEditMetadata: record.edited || null },
  finding: 'The complete 1075-character first textarea and current roses hint match the pinned community text exactly. The quoted small envelope already has J and s at the two disputed positions. This is additional documentary corroboration, not proof that every historical creator-hosted response was identical or that the first-hint referent is resolved.',
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; pinned-object and exact-transcription audit',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Git object hashes authenticate content identity, not wall-clock publication time. Declared commit dates are not independently timestamped and the README is a community transcription. Exact roses wording does not identify the page directive referent; joining the Base64 fragments remains an interpretation.'
}, null, 2));
