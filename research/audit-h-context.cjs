// S19: inspect H attribution and test the internal consistency of a historical coordinate recipe.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {digest}=require('./tester.cjs');
const root=path.resolve(__dirname,'..','.gsmg-private');
const bytes=fs.readFileSync(path.join(root,'sources','telegram-puzzle-2026-09-13.json'));
assert.equal(digest(bytes),'22a837cf4ebc05786a8ffb8220688e634f361764f9f214de5710b06c9af0d505');
const messages=JSON.parse(bytes).messages;
const flat=t=>typeof t==='string'?t:Array.isArray(t)?t.map(x=>typeof x==='string'?x:x.text||'').join(''):'';
const get=id=>{const m=messages.find(m=>m.id===id);assert.ok(m,`Missing record ${id}`);return m;};
const creator=m=>m.from_id==='user9815232';
const upstream=fs.readFileSync(path.join(root,'upstream-S16','stage-2.bin'));
assert.equal(digest(upstream),'e2f9dd65604a3231f8b3301724e8d713a88fffc4b6c7c4aeeb20f58a582b593a');
assert.ok(upstream.toString().includes('H -> (Answer to only this puzzle but nothing else) * -1'));
const creatorHits=messages.filter(m=>creator(m)&&/\b42\b|\bX2SH\b|answer to only|nothing else|hitchhiker/i.test(flat(m.text)));
assert.deepEqual(creatorHits.map(m=>m.id),[8385]);
assert.equal(flat(get(8385).text),'42');
assert.equal(get(8385).reply_to_message_id,undefined);
assert.match(flat(get(8383).text),/how much math/i);
for(const id of [9336,9337,9541,9542])assert.equal(creator(get(id)),false);
assert.match(flat(get(9542).text),/I think/);
const historicalTokens=flat(get(9337).text).split('read reversed -> ')[1].trim().split(/\s+/);
assert.deepEqual(historicalTokens,['X','2','32','42','4','Y','0','82','25','15']);
const template=['X','2','S','H','4','Y','0','Q','B','15'];
const compact=t=>t.join('');
const historical=compact(historicalTokens);
const models=[
 {label:'historical-coordinate-fit',S:32,H:42,Q:82,B:25},
 {label:'conditional-complex-B-positive-H',S:32,H:42,Q:82,B:-16},
 {label:'conditional-complex-B-negative-H',S:32,H:-42,Q:82,B:-16}
].map(model=>{
 const text=compact(template.map(t=>Object.hasOwn(model,t)?String(model[t]):t));
 const reversed=[...text].reverse().join('');
 return {...model,equalsHistoricalRecipe:text===historical,reverseContainsMinus:reversed.includes('-'),reverseSha256:digest(reversed)};
});
assert.deepEqual(models.map(x=>x.equalsHistoricalRecipe),[true,false,false]);
const describe=id=>{const m=get(id);return {id,attributedToCreator:creator(m),replyToMessageId:m.reply_to_message_id||null,textSha256:digest(flat(m.text)),utcFromUnix:new Date(Number(m.date_unixtime)*1000).toISOString()};};
console.log(JSON.stringify({id:'S19-2026-11-29',auditedAt:new Date().toISOString(),generatorSha256:digest(fs.readFileSync(__filename)),
 sources:{upstreamPlaintextSha256:digest(upstream),exportSha256:digest(bytes),url:'https://github.com/AppleLamps/GSMG-CLEAN/blob/main/telegram/ChatExport_2026-09-13_result.json',retrieved:'2026-11-28; locally inspected 2026-11-29'},
 search:{scope:'All messages attributed to user9815232 in the fingerprinted export',pattern:'\\b42\\b|\\bX2SH\\b|answer to only|nothing else|hitchhiker',matches:creatorHits.map(m=>m.id),limitation:'Keyword search cannot rule out indirect hints, deleted material, other accounts, edits or missing messages'},
 context:[8383,8385,8386,9336,9337,9541,9542].map(describe),
 attributionFinding:'The only matched creator-attributed 42 has no explicit reply link and follows a question about how much mathematics was used. It does not explicitly assign H. Later H sign explanations are solver interpretations.',
 coordinateConsistency:{historicalOperandAssignments:{S:32,H:42,Q:82,B:25},models,conclusion:'The reported coordinate recipe requires B=25. It does not reproduce the conditional B=-16 model, nor resolve H by independent evidence. No nearby-location verification was attempted.'},
 cryptography:{newCandidates:0,decryptions:0,KDF:'Not applicable: provenance and deterministic consistency checks',targetFingerprints:'Unchanged S16/S17'},
 next:'Return to verified DBBI/FAED structure. A numerical X2SH batch needs independent evidence for H, X/Y and a consistent B model; do not optimize operands to fit an address.',
 limitations:'Export attribution is not cryptographic creator authentication. This refutes only exact equivalence of the stated models, not every coordinate interpretation or later use. No solution or private key confirmed.'
},null,2));
