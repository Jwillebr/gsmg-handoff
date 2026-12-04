// S78: check the source attribution of a concrete table-dismissal claim in #106.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const { digest, loadTargets } = require('./tester.cjs');
const exportPath = '.gsmg-private/sources/telegram-puzzle-2026-09-13.json';
const claimPath = '.gsmg-private/sources/github-issue-106-2026-12-04.json';
const raw = fs.readFileSync(exportPath), claimRaw = fs.readFileSync(claimPath);
assert.equal(digest(raw), '22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages = JSON.parse(raw).messages;
const cache = JSON.parse(claimRaw), creator = 'user9815232';
const text = m => typeof m.text === 'string' ? m.text : (m.text || []).map(t => typeof t === 'string' ? t : t.text || '').join('');
const compact = s => s.toLowerCase().replace(/[^a-z0-9#]/g, '');
const phrases = ['##wasntused', '2ndwayfromstartwasntfoundedshared'];
const matches = phrases.map(p => messages.filter(m => compact(text(m)).includes(p)));
assert.deepEqual(matches.map(ms => ms.map(m => m.id)), [[5789], [5789]]);
const summary = messages.find(m => m.id === 5789);
assert.equal(summary.from_id, 'user750026879');
assert.notEqual(summary.from_id, creator);
assert.ok(text(summary).startsWith('summary:'));
assert.equal(messages.find(m => m.id === 8000).from_id, creator);
const body = cache.issue.body;
assert.equal(cache.issue.number, 106);
assert.ok(body.includes('Author-confirmed red herrings'));
assert.ok(body.includes('wasn\'t used.') && body.includes('2nd way wasnt founded (shared).'));
const replies = messages.filter(m => m.reply_to_message_id === summary.id);
const creatorMatches = matches.map(ms => ms.filter(m => m.from_id === creator).length);
console.log(JSON.stringify({
  id:'S78-2026-12-03',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),exportSha256:digest(raw),claimCacheSha256:digest(claimRaw),
  sources:{claim:cache.issue.html_url,claimRetrievedAt:cache.retrievedAt,
    export:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
    exportRetrieved:'2026-11-28; verified cache reused'},
  hypothesis:'The two February 2021 statements labeled author-confirmed in issue #106 are direct creator-account statements in the available export.',
  method:'Full-export phrase match after removing punctuation/whitespace and lowercasing, preserving #; inspect matching record, sender ids, edits and explicit reply links. No inferred adjacency endorsement.',
  messagesScanned:messages.length,creatorAttributedAccount:creator,
  phraseMatches:[{meaning:'hash-delimited object was not used',ids:matches[0].map(m=>m.id),creatorAccountMatches:creatorMatches[0]},
    {meaning:'second way from start not found/shared',ids:matches[1].map(m=>m.id),creatorAccountMatches:creatorMatches[1]}],
  matchingRecord:{id:summary.id,fromId:summary.from_id,startsWithSummaryLabel:true,
    createdUtc:new Date(Number(summary.date_unixtime)*1000).toISOString(),
    editedUtc:new Date(Number(summary.edited_unixtime)*1000).toISOString(),
    explicitReplyTarget:summary.reply_to_message_id ?? null,textSha256:digest(text(summary))},
  explicitReplies:replies.map(m=>({id:m.id,fromId:m.from_id,isCreatorAttributedAccount:m.from_id===creator})),
  result:'The text matches a solver summary, not the creator-attributed account. No creator-account match or explicit creator reply to that summary appears in this export. It cannot by itself establish that the table is a creator-confirmed red herring.',
  limits:'Account attribution is not cryptographic identity proof. Missing/deleted messages, off-platform statements and the unavailable claimed screenshot corpus are not ruled out. A solver summary can be accurate, but is not a direct creator instruction; this audit does not prove the table relevant or irrelevant.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'not applicable; provenance check only',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  next:'Keep X/H/Y and the table role unresolved under S16-S19. Require an actual attributed primary record/image before removing the table or applying its numbers; do not repeat the unsupported solver-summary attribution as creator confirmation.'
},null,2));
