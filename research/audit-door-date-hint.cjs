// S48: test whether the attributed brace tuple is a new numeric door rule.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const source = fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(source), '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages = JSON.parse(source).messages;
const byId = new Map(messages.map(m => [m.id, m]));
const flat = t => typeof t === 'string' ? t : Array.isArray(t) ? t.map(x => typeof x === 'string' ? x : x.text || '').join('') : '';
const creator = 'user9815232';
const get = id => { const m = byId.get(id); assert.ok(m); return m; };
const tuple = get(6884), question = get(7528), response = get(7529);
assert.equal(tuple.from_id, creator);
assert.equal(response.from_id, creator);
assert.notEqual(question.from_id, creator);
assert.equal(question.reply_to_message_id, tuple.id);
assert.equal(response.reply_to_message_id, question.id);
assert.match(flat(question.text), /actual hint.*April 1st/i);
assert.match(flat(response.text), /what usually happens on the first of april/i);
const numbers = [...flat(tuple.text).matchAll(/\{\s*(\d+)\s*\}/g)].map(m => Number(m[1]));
assert.deepEqual(numbers, [1, 4, 21]);
const posted = new Date(Number(tuple.date_unixtime) * 1000);
assert.equal(posted.toISOString().slice(0, 10), '2021-04-01');
assert.deepEqual(numbers, [posted.getUTCDate(), posted.getUTCMonth() + 1, posted.getUTCFullYear() % 100]);
const current = get(8000);
assert.equal(current.from_id, creator);
assert.ok(!current.reply_to_message_id);
assert.match(flat(current.text), /prime numbers/);
assert.match(flat(current.text), /zeroed out/);
const doorMatches = messages.filter(m => m.from_id === creator && /door/i.test(flat(m.text)));
assert.deepEqual(doorMatches.map(m => m.id), [1710, 3923, 4590, 6884, 8000, 66903]);
assert.equal(get(66903).reply_to_message_id, 66901);
assert.match(flat(get(66901).text), /laptop/i);
const metadata = m => ({ id: m.id, attributedToCreator: m.from_id === creator,
  replyToMessageId: m.reply_to_message_id || null,
  utcFromUnix: new Date(Number(m.date_unixtime) * 1000).toISOString(),
  textSha256: digest(flat(m.text)), edited: m.edited || null });
console.log(JSON.stringify({ id: 'S48-2026-11-30', auditedAt: new Date().toISOString(),
  generatorSha256: digest(fs.readFileSync(__filename)), source: {
    url: 'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
    retrieved: '2026-11-28; cached export reused', sha256: digest(source) },
  hypothesis: 'The attributed door tuple {1},{4},{21} supplies a new numeric selection rule for the unresolved source streams.',
  checks: { numbers, matchesPostingDateDayMonthShortYear: true,
    explicitReplyChain: [7529, 7528, 6884], creatorAprilFirstResponsePresent: true,
    laterPrimeZeroingMessageHasNoExplicitReplyLink: true,
    recentHiddenDoorReplyIsToLaptopConversation: true },
  records: [6884, 6890, 6891, 6894, 6895, 7528, 7529, 7530, 7531, 8000, 66901, 66903].map(id => metadata(get(id))),
  keywordScope: { pattern: 'door (case-insensitive)', creatorMatches: doorMatches.map(metadata),
    limitation: 'Exact keyword search does not cover synonyms, missing records, edits or other accounts.' },
  finding: 'The tuple exactly matches its April 1, 2021 posting date; a later direct question about its validity receives an attributed April-first response. This strongly supports a joke reading rather than a usable numeric instruction. The December primes/zeroing hint does not explicitly identify this tuple, and the July 2026 hidden-door remark replies to a laptop/social conversation.',
  next: 'Do not create index/password variants from the brace tuple or treat the latest literal door mention as a new puzzle hint. The general additional-door lead and the independently attributed primes/zeroing statement remain unresolved.',
  cryptography: { passwords: 0, aesDecryptions: 0, KDF: 'Not applicable; bounded original-context verification',
    targets: loadTargets().map(t => ({ name: t.name, envelopeSha256: t.sha256 })) },
  limitations: 'Mirror account attribution is not cryptographic authorship. The rhetorical response strongly supports the date/joke interpretation without providing a formal retraction. No solution or deletion/index rule is established.'
}, null, 2));
