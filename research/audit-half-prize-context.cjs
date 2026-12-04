// S80: distinguish a conditional second-door remark from a recorded solve event.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const {digest,loadTargets} = require('./tester.cjs');
const exportRaw = fs.readFileSync('.gsmg-private/sources/telegram-puzzle-2026-09-13.json');
assert.equal(digest(exportRaw),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages = JSON.parse(exportRaw).messages, creator = 'user9815232';
const text = m => typeof m.text === 'string' ? m.text : (m.text||[]).map(v=>typeof v==='string'?v:v.text||'').join('');
const get = id => { const m=messages.find(m=>m.id===id); assert.ok(m); return m; };
const claimRaw = fs.readFileSync('.gsmg-private/sources/github-issue-106-2026-12-04.json');
const claim = JSON.parse(claimRaw);
assert.ok(claim.issue.body.includes('after opening the "2nd door"'));
const door = get(3923), t = text(door);
assert.equal(door.from_id,creator);
assert.ok(t.includes('what bitcoin is worth the next halving'));
assert.ok(t.includes("who knows what you'll find after opening the 2nd door"));
assert.ok(t.includes('The price is in half'));
for(const id of [3902,3903,3905,5069,5365,8360,8364]) assert.equal(get(id).from_id,creator);
for(const id of [3903,5069,8364]) assert.equal(get(id).edited_unixtime,undefined);
assert.ok(door.edited_unixtime);
assert.equal(get(3902).reply_to_message_id,3901);
assert.equal(get(8361).reply_to_message_id,8360);
assert.equal(get(8364).reply_to_message_id,8361);
assert.ok(text(get(5069)).includes('every bitcoin halving event'));
assert.ok(text(get(8364)).includes('Every btc halving'));
assert.ok(text(get(3922)).includes('taking away part of the prize'));
const ids=[3901,3902,3903,3905,3922,3923,3924,5069,5362,5363,5364,5365,8360,8361,8364,8365];
console.log(JSON.stringify({id:'S80-2026-12-03',auditedAt:new Date().toISOString(),
  generatorSha256:digest(fs.readFileSync(__filename)),exportSha256:digest(exportRaw),claimCacheSha256:digest(claimRaw),
  sources:{claim:claim.issue.html_url,claimRetrievedAt:claim.retrievedAt,
    export:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',
    exportRetrieved:'2026-11-28; verified cache reused'},
  hypothesis:'The cited May 2020 half-prize remark records someone opening the second door, causing the prize to be split.',
  sourceChecks:{creatorAttributedAccount:creator,remarkId:3923,
    containsNextBitcoinHalvingContext:true,containsConditionalWhoKnowsFutureDoorWording:true,
    nearbyUneditedHalvingGreetingId:3903,uneditedExplicitRecurringPrizePolicyIds:[5069,8364],
    explicitReplyEdges:[[3902,3901],[8361,8360],[8364,8361]],
    remarkIsEdited:true},
  records:ids.map(id=>{const m=get(id);return {id,fromId:m.from_id,
    createdUtc:new Date(Number(m.date_unixtime)*1000).toISOString(),
    editedUtc:m.edited_unixtime?new Date(Number(m.edited_unixtime)*1000).toISOString():null,
    replyTo:m.reply_to_message_id??null,textSha256:digest(text(m))};}),
  result:'The remark is attributed to the creator account, but is conditional speculation about what might follow a future door, embedded in a prize-halving discussion. It does not report a completed door opening or prescribe splitting cryptographic key material. Separate unedited creator records explicitly tie prize reductions to Bitcoin halvings.',
  limitations:'The door can still have a separate intended role. Prize-policy context does not rule out wordplay or additional prizes. Later edits prevent dating the exact current door wording solely by creation time. No blockchain event, live balance, private-key split scheme or actual door solution is verified here.',
  cryptography:{passwords:0,aesDecryptions:0,KDF:'none; contextual provenance audit',
    targets:loadTargets().map(t=>({name:t.name,envelopeSha256:t.sha256}))},
  next:'Keep the second door unresolved. Do not use this remark as evidence that a solver passed it, or as a rule for two-component key reconstruction; require a reproducible gate or independently specified operation.'
},null,2));
