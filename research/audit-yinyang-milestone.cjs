// S49: verify whether recognizing the cover already establishes the yin-yang milestone.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const bytes = fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(bytes), '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages = JSON.parse(bytes).messages;
const records = new Map(messages.map(m => [m.id, m]));
const flat = t => typeof t === 'string' ? t : Array.isArray(t) ? t.map(x => typeof x === 'string' ? x : x.text || '').join('') : '';
const creator = 'user9815232';
const get = id => { const m = records.get(id); assert.ok(m); return m; };
for (const id of [8311, 9599, 9607, 32579, 39224]) assert.equal(get(id).from_id, creator);
assert.equal(get(8311).reply_to_message_id, 8310);
assert.match(flat(get(9599).text), /ying yang.*same day/s);
assert.equal(get(9607).reply_to_message_id, 9605);
assert.notEqual(get(9605).from_id, creator);
assert.match(flat(get(9605).text), /another URL.*big brute force/s);
assert.equal(flat(get(9607).text), 'No need. You have all the info.');
assert.match(flat(get(32579).text), /microstep further.*same day/s);
assert.match(flat(get(39224).text), /found yingyang\? I don't think so.*2 hours max/s);
assert.ok(Number(get(8311).date_unixtime) < Number(get(9599).date_unixtime));
assert.ok(Number(get(9599).date_unixtime) < Number(get(39224).date_unixtime));
const keywordMatches = messages.filter(m => m.from_id === creator && /\by[ie]n[g]?\s*yang\b/i.test(flat(m.text)));
assert.deepEqual(keywordMatches.map(m => m.id), [9599, 39224]);
const metadata = m => ({ id: m.id, attributedToCreator: m.from_id === creator,
  replyToMessageId: m.reply_to_message_id || null,
  utcFromUnix: new Date(Number(m.date_unixtime) * 1000).toISOString(), textSha256: digest(flat(m.text)), edited: m.edited || null });
console.log(JSON.stringify({ id: 'S49-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), source: {
    url: 'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
    retrieved: '2026-11-28; verified cached export reused', sha256: digest(bytes) },
  hypothesis: 'The already recognized and acknowledged Cosmic Duality cover establishes that the later yin-yang milestone has been reached.',
  records: [8310, 8311, 9599, 9605, 9607, 32579, 39224].map(id => metadata(get(id))),
  chronology: { acknowledgedCoverUtc: metadata(get(8311)).utcFromUnix,
    firstYinyangSameDayClaimUtc: metadata(get(9599)).utcFromUnix,
    laterYinyangNotKnownReachedClaimUtc: metadata(get(39224)).utcFromUnix,
    acknowledgmentPredatesLaterNotReachedClaim: true },
  search: { pattern: '\\by[ie]n[g]?\\s*yang\\b (case insensitive)', creatorMatches: keywordMatches.map(m => m.id),
    limitation: 'Only explicit English spelling variants; no synonym, attachment, missing-record or other-account coverage.' },
  findings: [
    'The later account-attributed statement still describes yin-yang as apparently unreached despite the earlier public cover acknowledgment. Cover recognition alone therefore does not establish the claimed milestone.',
    'Same-day and two-hour statements are attributed expectations, not measured solution times, cipher specifications or validation of a candidate.',
    'The all-info reply is explicitly linked to a question combining another-URL inquiry with a proposed broad brute force. It discourages assuming missing information, but does not unambiguously prove that no further URL exists.'
  ],
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; bounded source-context hypothesis check',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  next: 'Require a reproducible transformation or authenticated gate for yin-yang; do not mark cover recognition as a solved layer, infer a numeric operand from timing estimates, or start unbounded URL guessing.',
  limitations: 'Mirrored account attribution is not cryptographic authorship. The author may lack knowledge of private solver progress. These remarks cannot prove a unique intended method or guarantee that every source remains available now.'
}, null, 2));
