// S57: distinguish earliest visible hint from the later additional-door hint.
const fs = require('node:fs'), assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const { extract } = require('./audit-live-page.cjs');
const bytes = fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(bytes), '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages = JSON.parse(bytes).messages, records = new Map(messages.map(m => [m.id, m]));
const flat = t => typeof t === 'string' ? t : Array.isArray(t) ? t.map(x => typeof x === 'string' ? x : x.text || '').join('') : '';
const creator = 'user9815232';
const get = id => { const m = records.get(id); assert.ok(m); return m; };
const hints = messages.filter(m => m.from_id === creator && /hint/i.test(flat(m.text)))
  .sort((a, b) => Number(a.date_unixtime) - Number(b.date_unixtime));
assert.equal(hints.length, 42); assert.equal(hints[0].id, 867);
assert.match(flat(get(867).text), /bypass the mistake/);
assert.match(flat(get(867).text), /giveit = givetit/);
assert.match(flat(get(879).text), /yesterday's 'hint'/);
assert.match(flat(get(881).text), /start of 2020/);
assert.match(flat(get(898).text), /except the 't' to fix/);
assert.ok(!get(898).edited);
assert.match(flat(get(1703).text), /Hint to be expected within a few days/);
assert.match(flat(get(1710).text), /first puzzle piece/);
for (const id of [867, 879, 881, 898, 1703, 1710]) assert.equal(get(id).from_id, creator);
assert.ok(Number(get(867).date_unixtime) < Number(get(1710).date_unixtime));
const page = fs.readFileSync('.gsmg-private/sources/salphaseion-2026-11-27.html');
assert.equal(digest(page), 'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
assert.ok(extract(page.toString('utf8')).areas[0].includes('shabefourfirsthintisyourlastcommand'));
const meta = m => ({ id: m.id, utcFromUnix: new Date(Number(m.date_unixtime) * 1000).toISOString(),
  attributedToCreator: m.from_id === creator, replyToMessageId: m.reply_to_message_id || null,
  textSha256: digest(flat(m.text)), edited: m.edited || null });
console.log(JSON.stringify({ id: 'S57-2026-12-01', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), sources: {
    exportUrl: 'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
    exportRetrieved: '2026-11-28; verified cached export reused', exportSha256: digest(bytes),
    pageUrl: 'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',
    pageRetrieved: '2026-11-27; verified cached snapshot reused', pageSha256: digest(page) },
  hypothesis: 'The roses/additional-door message is the earliest creator-attributed hint visible in the export and therefore uniquely identifies the page first-hint referent.',
  keywordScope: { pattern: 'hint (case insensitive)', creatorMatches: hints.length, earliestMatch: meta(hints[0]) },
  context: [867, 879, 881, 898, 1703, 1710].map(id => meta(get(id))),
  checks: { earlierTypoBypassHintPresent: true, laterTCorrectionAcknowledgmentPresent: true,
    promised2020HintPresent: true, rosesCreationTimeAfter2019Context: true,
    unedited2019TCorrectionAcknowledgment: true,
    sixContextRecordsWithEditMetadata: [867, 879, 881, 898, 1703, 1710].filter(id => get(id).edited).length,
    explicitPageDirectivePresent: true, explicitLinkFromPageToOneRecordEstablished: false },
  finding: 'By record creation dates, the earliest current creator-account keyword match is a May 2019 typo-bypass announcement, before the January 2020 roses record. Five of six checked context records have later edit metadata, so their current wording cannot simply be dated to creation. The unedited May 2019 correction acknowledgment still supports earlier hint context. Neither chronological reading uniquely establishes the page referent.',
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; bounded source chronology and directive-context check',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  next: 'Retain the first-hint referent as unresolved; require an explicit contextual link or independent prediction before deriving an answer. Do not generate typo-letter, correction-string or alternate-hint password variants.',
  limitations: 'Keyword ordering uses creation timestamps and current edited text, not recovered original revisions. It covers this export/account only, not every source, implicit hint or prior missing record. Mirror attribution is not independent proof of authorship. The known correction does not authenticate unrelated Base64-edit claims.'
}, null, 2));
