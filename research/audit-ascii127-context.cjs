// S37: authenticate the original ASCII-127 remark's context and separate it from later interpretations.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private','sources');
const bytes=fs.readFileSync(path.join(root,'telegram-puzzle-2026-09-13.json'));
assert.equal(digest(bytes),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages=JSON.parse(bytes).messages;
const flat=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const get=id=>{const m=messages.find(m=>m.id===id);assert.ok(m);return m;};
const remark=get(32613),question=get(32600),early=get(25419),reply=get(32615),creator='user9815232';
assert.equal(remark.from_id,creator);assert.equal(remark.reply_to_message_id,32600);
assert.equal(flat(remark.text),"I think I'll be going for ASCII 127 myself. But not overly dramatic.");
assert.equal(flat(question.text),'What character do I have to imagine myself as?');
assert.notEqual(early.from_id,creator);assert.notEqual(reply.from_id,creator);assert.equal(reply.reply_to_message_id,32613);
assert.ok(Number(early.date_unixtime)<Number(remark.date_unixtime));
assert.ok(flat(early.text).includes('your last command'));assert.ok(flat(early.text).includes('127'));
const matchingCreator=messages.filter(m=>m.from_id===creator&&/127|ASCII/i.test(flat(m.text)));
assert.deepEqual(matchingCreator.map(m=>m.id),[32613]);
const rfc=fs.readFileSync(path.join(root,'rfc20-ascii.txt'));
const row=rfc.toString('utf8').split(/\r?\n/).find(s=>/\|\s*15\s*\|/.test(s)&&s.includes('| DEL |'));
assert.ok(row);const fields=row.split('|').map(x=>x.trim()).filter(Boolean);
assert.deepEqual(fields.slice(0,5),['1','1','1','1','15']);
const columns=fields.slice(5),column=columns.indexOf('DEL');assert.equal(column,7);
const code=column*16+15;assert.equal(code,127);assert.match(rfc.toString('utf8'),/DEL\s+Delete/);
for(let n=2;n*n<=code;n++)assert.notEqual(code%n,0);
const metadata=m=>({id:m.id,attributedToCreator:m.from_id===creator,replyToMessageId:m.reply_to_message_id||null,utcFromUnix:new Date(Number(m.date_unixtime)*1000).toISOString(),textSha256:digest(flat(m.text)),edited:m.edited||null});
console.log(JSON.stringify({id:'S37-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{exportUrl:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',exportRetrieved:'2026-11-28',exportSha256:digest(bytes),rfcUrl:'https://www.rfc-editor.org/rfc/rfc20.html',rfcRetrieved:'2026-11-30 UTC',rfcSnapshotSha256:digest(rfc),discoverySource:'https://github.com/puzzlehunt/gsmgio-5btc-puzzle/issues/104'},
 context:[25419,32598,32600,32610,32613,32615].map(id=>metadata(get(id))),
 originalRemark:{record:32613,directReplyTo:32600,creatorAttributionPresent:true,questionContext:'Which character to imagine oneself as, in a puzzle discussion',explicitAsciiCode:127,explicitFirstHintPhrase:flat(remark.text).includes('first hint'),scope:'This is an actual attributed reply, not merely a later screenshot caption or solver quote'},
 externalCodeCheck:{rfcTableColumn:column,rfcTableRow:15,decimal:code,hex:code.toString(16),eightBitRepresentation:code.toString(2).padStart(8,'0'),name:'DEL / Delete',prime:true,note:'RFC 20 distinguishes DEL from control characters in its strict terminology; its code/name do not specify a puzzle data operation'},
 chronology:{solverFirstHintLastCommandDelProposalPredatesRemark:true,earlierProposalRecord:25419,earlierProposalUtc:metadata(early).utcFromUnix,remarkUtc:metadata(remark).utcFromUnix,laterInterpretiveReplyRecord:32615},
 finding:'ASCII 127 is genuinely present in the attributed creator account, and the DEL identity is independently verified. Its link to the later first-hint directive is an interpretation already proposed by a solver months earlier; the reply does not explicitly identify a target, index, deletion count or password.',
 searchScope:{pattern:'127|ASCII',creatorAccountMatches:matchingCreator.map(m=>m.id),limitation:'Keyword search does not exclude indirect references, other accounts, edits or missing records'},
 cryptography:{newPasswords:0,AESDecryptions:0,KDF:'Not applicable: original-source/context and character-table audit'},
 next:'If developing a DEL-based hypothesis, require a concrete data/operator rule or an independent decoding prediction. Do not treat literal 127/DEL or a first-answer label as an established password.',
 limitations:'Mirrored account attribution is not cryptographic authorship proof. Puzzle-related context is not equivalent to a confirmed instruction. No model is established for deleting position 127, all primes, or any ciphertext byte; no solution confirmed.'
},null,2));
