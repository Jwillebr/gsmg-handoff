// S23/L9: test one explicitly identified historical-hint referent, without asserting it is intended.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const {extract}=require('./audit-live-page.cjs');
const root=path.resolve(__dirname,'..'),priv=path.join(root,'.gsmg-private');
const bytes=fs.readFileSync(path.join(priv,'sources','telegram-puzzle-2026-09-13.json'));
assert.equal(digest(bytes),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages=JSON.parse(bytes).messages;
const flat=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const get=id=>{const m=messages.find(m=>m.id===id);assert.ok(m);return m;};
const hint=get(1710),text=flat(hint.text);
assert.equal(hint.from_id,'user9815232');assert.ok(text.includes('Go back to the first puzzle piece'));
assert.equal(get(4101).reply_to_message_id,1710);
assert.equal(get(4102).from_id,hint.from_id);assert.equal(flat(get(4102).text),'answer is there');
assert.equal(get(4105).from_id,hint.from_id);assert.equal(flat(get(4105).text),'First or zero');
const html=fs.readFileSync(path.join(priv,'sources','salphaseion-2026-11-27.html'));
assert.equal(digest(html),'a83d3de7810f26b19b4965339b76d403e44f6b6877e5d7de2555480ca1779d77');
assert.ok(extract(html.toString()).areas[0].includes('shabefourfirsthintisyourlastcommand'));
const metadata=m=>({id:m.id,attributedToCreator:m.from_id===hint.from_id,replyToMessageId:m.reply_to_message_id||null,textSha256:digest(flat(m.text)),utcFromUnix:new Date(Number(m.date_unixtime)*1000).toISOString()});
const materials=[{name:'exact-export-utf8',value:text},{name:'lowercase-ascii-letters-only',value:text.toLowerCase().replace(/[^a-z]/g,'')}];
const oldFiles=['research/candidates-L1.txt','research/candidates-L2.txt','research/candidates-L3.txt','research/candidates-L4.txt','.gsmg-private/bifid-L5/candidates.txt','.gsmg-private/vic-L6/candidates.txt','.gsmg-private/zeroed-L7/candidates.txt','.gsmg-private/beaufort-L8/candidates.txt'];
const prior=new Set(oldFiles.flatMap(f=>fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').split(/\r?\n/).filter(Boolean)));
const proposed=materials.map(m=>digest(m.value)),candidates=[...new Set(proposed)].filter(x=>!prior.has(x));
assert.equal(candidates.length,2);
const output=candidates.sort().join('\n')+'\n',dir=path.join(priv,'first-piece-L9');fs.mkdirSync(dir,{recursive:true});fs.writeFileSync(path.join(dir,'candidates.txt'),output);
console.log(JSON.stringify({id:'S23-L9-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{exportUrl:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',exportRetrieved:'2026-11-28',exportSha256:digest(bytes),pageUrl:'https://gsmg.io/89727c598b9cd1cf8873f27cb7057f050645ddb6a7a157a110239ac0152f6a32',pageRetrieved:'2026-11-27',pageSha256:digest(html),inspected:'2026-11-29'},
 context:[1710,4101,4102,4104,4105].map(id=>metadata(get(id))),
 finding:'A solver explicitly replies to #1710 while asking if first means the initial rabbit piece. Adjacent creator-attributed answers say answer is there and First or zero, with no explicit reply links. This supports the first-piece context, not an explicit assignment of the later first-hint directive.',
 hypothesis:'As one bounded alternative to hashing interpretive labels, test whether the S22 SHA256 first-hint directive uses the full original #1710 return-to-first-piece hint as its operand.',
 variants:materials.map(m=>({name:m.name,utf8Bytes:Buffer.byteLength(m.value),materialSha256:digest(m.value)})),
 passwordConstruction:'Exactly one SHA256 over either the original export UTF8 text or its lowercase ASCII letters only; use ASCII hex digest as password. No raw, double-hash, line-subset or cross-answer variants.',
 candidates:candidates.length,duplicateProposalsSkipped:proposed.length-candidates.length,priorCandidateFiles:oldFiles,candidateLocation:'.gsmg-private/first-piece-L9/candidates.txt',candidateSha256:digest(output),
 limitations:'#1710 is not established as the intended first hint; earlier creator hints also exist. Timeline and adjacency do not prove a referent. Export attribution is not cryptographic creator authentication. Negative AES results reject only these two exact password models.'
},null,2));
